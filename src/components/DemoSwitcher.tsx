import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FaCheck,
  FaLayerGroup,
  FaLink,
  FaRedo,
  FaTimes,
} from 'react-icons/fa';
import { DEMO_TEMPLATES, TEMPLATE_MAP } from '../config/templates';
import { THEMES } from '../config/themes';
import { STUDIO_BRAND } from '../config/studio';
import { useLocale } from '../context/useLocale';
import { localizeInvitationConfig } from '../config/locales/invitationTranslations';
import { UI_COPY, pickText } from '../config/locales/uiCopy';
import type { EventCategory, InvitationConfig, TemplateId } from '../types/invitation';

type SwitcherFilter = 'all' | EventCategory;

interface DemoSwitcherProps {
  activeTemplate: TemplateId;
  onSelectTemplate: (template: TemplateId) => void;
  onReplayOpening: () => void;
  hasOpening: boolean;
}

const VALID_CATEGORIES = new Set<EventCategory>([
  'wedding',
  'bridal-shower',
  'graduation',
  'birthday',
  'baby-shower',
  'confession',
  'proposal',
  'corporate',
]);

// #region Helpers
function getTemplateCategory(config?: InvitationConfig): EventCategory {
  if (config?.category && VALID_CATEGORIES.has(config.category)) {
    return config.category;
  }
  return 'wedding';
}

function getInitialCategory(activeTemplate: TemplateId): SwitcherFilter {
  const param = new URLSearchParams(window.location.search).get('category');
  if (param && VALID_CATEGORIES.has(param as EventCategory)) {
    return param as EventCategory;
  }
  return getTemplateCategory(TEMPLATE_MAP[activeTemplate]);
}
// #endregion

// #region Focused Subcomponents
function CategoryPillBar({
  activeCategory,
  counts,
  labels,
  onSelect,
}: {
  activeCategory: SwitcherFilter;
  counts: Record<SwitcherFilter, number>;
  labels: Record<SwitcherFilter, string>;
  onSelect: (next: SwitcherFilter) => void;
}) {
  const order: SwitcherFilter[] = [
    'all',
    'wedding',
    'bridal-shower',
    'graduation',
    'birthday',
    'baby-shower',
    'confession',
    'proposal',
    'corporate',
  ];

  return (
    <div
      className="flex flex-wrap gap-1.5 mb-3"
      role="tablist"
      aria-label="Template categories"
    >
      {order.map((id) => {
        const isActive = activeCategory === id;
        const cls = isActive
          ? 'bg-taupe text-accent-contrast border-taupe font-semibold'
          : 'bg-input-bg text-sand/85 border-taupe/25 hover:border-taupe/55 hover:text-cream';
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(id)}
            className={`rounded-full border px-2.5 py-1 font-sans text-[9.5px] tracking-[0.06em] transition-colors cursor-pointer ${cls}`}
          >
            {labels[id]} <span className="opacity-75">({counts[id]})</span>
          </button>
        );
      })}
    </div>
  );
}

function TemplateCardItem({
  template,
  isSelected,
  onPick,
}: {
  template: InvitationConfig;
  isSelected: boolean;
  onPick: () => void;
}) {
  const swatches = THEMES[template.defaultTheme]?.swatches ?? [];
  const cardClass = isSelected
    ? 'border-taupe bg-taupe/15 text-cream shadow-sm'
    : 'border-taupe/15 hover:border-taupe/45 hover:bg-input-bg text-sand/90';

  return (
    <button
      type="button"
      onClick={onPick}
      className={`w-full rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer border ${cardClass}`}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center -space-x-1 shrink-0" aria-hidden="true">
            {swatches.map((hex) => (
              <span
                key={hex}
                className="h-3 w-3 rounded-full border border-black/20 shadow-xs"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
          <span className="font-sans text-xs font-semibold truncate">
            {template.templateName}
          </span>
        </div>
        <span className="shrink-0 font-sans text-[9px] tracking-[0.12em] uppercase px-2 py-0.5 rounded-full bg-taupe/20 text-taupe">
          {template.packageLabel}
        </span>
      </div>
      <p className="font-sans text-[10px] text-mocha leading-snug">
        {template.templateSummary}
      </p>
    </button>
  );
}
// #endregion

// #region Multi-Category Template Showcase Switcher (All 8 Categories / 53 Templates)
export default function DemoSwitcher({
  activeTemplate,
  onSelectTemplate,
  onReplayOpening,
  hasOpening,
}: DemoSwitcherProps) {
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState<SwitcherFilter>(() =>
    getInitialCategory(activeTemplate)
  );

  const localizedTemplates = useMemo(
    () => DEMO_TEMPLATES.map((tpl) => localizeInvitationConfig(tpl, locale)),
    [locale]
  );

  const counts = useMemo(() => {
    const map: Record<SwitcherFilter, number> = {
      all: localizedTemplates.length,
      wedding: 0,
      'bridal-shower': 0,
      graduation: 0,
      birthday: 0,
      'baby-shower': 0,
      confession: 0,
      proposal: 0,
      corporate: 0,
    };
    for (const tpl of localizedTemplates) {
      map[getTemplateCategory(tpl)] += 1;
    }
    return map;
  }, [localizedTemplates]);

  const labels: Record<SwitcherFilter, string> = {
    all: pickText(UI_COPY.demoSwitcher.allTab, locale),
    wedding: pickText(UI_COPY.demoSwitcher.weddingsTab, locale),
    'bridal-shower': pickText(UI_COPY.demoSwitcher.bridalShowerTab, locale),
    graduation: pickText(UI_COPY.demoSwitcher.graduationsTab, locale),
    birthday: pickText(UI_COPY.demoSwitcher.birthdaysTab, locale),
    'baby-shower': pickText(UI_COPY.demoSwitcher.babyTab, locale),
    confession: pickText(UI_COPY.demoSwitcher.confessionsTab, locale),
    proposal: pickText(UI_COPY.demoSwitcher.proposalsTab, locale),
    corporate: pickText(UI_COPY.demoSwitcher.corporateTab, locale),
  };

  const visibleTemplates = useMemo(() => {
    if (activeCategory === 'all') return localizedTemplates;
    return localizedTemplates.filter((t) => getTemplateCategory(t) === activeCategory);
  }, [activeCategory, localizedTemplates]);

  const handleToggleOpen = () => {
    setIsOpen((prev) => {
      if (!prev) {
        setActiveCategory(getTemplateCategory(TEMPLATE_MAP[activeTemplate]));
      }
      return !prev;
    });
  };

  const handleCopyLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('client');
    url.searchParams.set('template', activeTemplate);
    url.searchParams.set('category', getTemplateCategory(TEMPLATE_MAP[activeTemplate]));
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked in insecure contexts
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-[110] flex flex-col items-start gap-2.5">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="w-[min(23rem,calc(100vw-2.5rem))] rounded-2xl border border-taupe/40 bg-espresso/95 p-4 text-cream shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-3 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={STUDIO_BRAND.logo}
                  alt={STUDIO_BRAND.nameEn}
                  className="h-6 w-6 rounded-full object-cover ring-1 ring-taupe/45 shrink-0"
                />
                <span className="font-sans text-[10px] tracking-[0.18em] uppercase text-sand/85 font-semibold truncate">
                  {pickText(UI_COPY.demoSwitcher.heading, locale)} ({localizedTemplates.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 text-mocha hover:text-cream transition-colors cursor-pointer"
                aria-label="Close template switcher"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>

            <CategoryPillBar
              activeCategory={activeCategory}
              counts={counts}
              labels={labels}
              onSelect={setActiveCategory}
            />

            <div className="flex flex-col gap-2 mb-3 max-h-[48vh] overflow-y-auto pr-1">
              {visibleTemplates.map((tpl) => (
                <TemplateCardItem
                  key={tpl.id}
                  template={tpl}
                  isSelected={tpl.id === activeTemplate}
                  onPick={() => {
                    if (tpl.id) onSelectTemplate(tpl.id);
                    setIsOpen(false);
                  }}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-taupe/20">
              <button
                type="button"
                onClick={() => {
                  onReplayOpening();
                  setIsOpen(false);
                }}
                disabled={!hasOpening}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-taupe/30 bg-input-bg hover:bg-taupe/20 px-2.5 py-2 font-sans text-[10px] uppercase tracking-wider text-cream transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <FaRedo className="text-[10px]" />
                <span>{pickText(UI_COPY.demoSwitcher.replayIntro, locale)}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-taupe/30 bg-input-bg hover:bg-taupe/20 px-2.5 py-2 font-sans text-[10px] uppercase tracking-wider text-cream transition-colors cursor-pointer"
              >
                {copied ? <FaCheck className="text-[10px] text-taupe" /> : <FaLink className="text-[10px]" />}
                <span>
                  {copied
                    ? pickText(UI_COPY.demoSwitcher.copied, locale)
                    : pickText(UI_COPY.demoSwitcher.copyLink, locale)}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={handleToggleOpen}
        className="flex items-center gap-2 rounded-full border border-taupe/45 bg-espresso/92 px-4 py-2.5 text-cream shadow-[0_12px_35px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 hover:border-taupe hover:bg-espresso cursor-pointer"
        aria-label="Toggle template switcher"
      >
        <FaLayerGroup className="text-xs text-taupe" />
        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-sand/95 font-medium">
          {pickText(UI_COPY.demoSwitcher.button, locale)}
        </span>
      </button>
    </div>
  );
}
// #endregion
