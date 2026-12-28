import { useMemo, useState } from 'react';
import { FaCheck, FaClipboard, FaLayerGroup, FaTelegramPlane } from 'react-icons/fa';
import {
  BUILDER_ADDONS,
  BUILDER_SECTIONS,
  BUILDER_TIERS,
} from '../../config/culturalTemplates';
import { tr } from '../../utils/ethiopianCalendar';
import type {
  CalendarDisplayMode,
  LocaleCode,
  PackageTierId,
} from '../../types/cultural';

interface PackageBuilderPanelProps {
  locale: LocaleCode;
  activeTier: PackageTierId;
  selectedSections: string[];
  onChangeTier: (tier: PackageTierId) => void;
  onToggleSection: (sectionId: string) => void;
}

type LangPlan = 'en' | 'am' | 'both';
type ThemePlan = 'light' | 'dark' | 'both';

// #region Helper for Readable Proposal Summary
function buildSummaryLines(params: {
  tier: PackageTierId;
  sections: string[];
  langPlan: LangPlan;
  calendarPlan: CalendarDisplayMode;
  themePlan: ThemePlan;
  addons: string[];
  weddingDate: string;
}): string {
  const sectionLabels = BUILDER_SECTIONS.filter((s) =>
    params.sections.includes(s.id)
  ).map((s) => s.label.en);
  const addonLabels = BUILDER_ADDONS.filter((a) =>
    params.addons.includes(a.id)
  ).map((a) => a.label.en);
  const langLabel =
    params.langPlan === 'both'
      ? 'English + Amharic'
      : params.langPlan.toUpperCase();

  return [
    `Base Tier: ${params.tier.toUpperCase()}`,
    `Languages: ${langLabel}`,
    `Calendars: ${params.calendarPlan}`,
    `Theme Mode: ${params.themePlan}`,
    `Wedding Date: ${params.weddingDate || 'Decide later'}`,
    `Sections (${sectionLabels.length}): ${sectionLabels.join(', ') || 'None'}`,
    `Add-Ons (${addonLabels.length}): ${addonLabels.join(', ') || 'None'}`,
  ].join('\n');
}
// #endregion

// #region Focused Builder Subcomponents
function TierSelector({
  locale,
  activeTier,
  onChangeTier,
}: {
  locale: LocaleCode;
  activeTier: PackageTierId;
  onChangeTier: (tier: PackageTierId) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em]">
        {tr(locale, '1. Pick a Base Tier', '1. መሠረታዊ ጥቅል ይምረጡ')}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {BUILDER_TIERS.map((tier) => {
          const isSelected = activeTier === tier.id;
          const cardClass = isSelected
            ? 'border-[var(--c-accent)] bg-[var(--c-accent)]/10 shadow-sm'
            : 'border-[var(--c-border)] bg-[var(--c-surface-alt)] hover:border-[var(--c-gold)]';
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => onChangeTier(tier.id)}
              aria-pressed={isSelected}
              className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${cardClass}`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className="text-2xl font-medium"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {tier.name[locale]}
                </span>
                <span className="rounded-full bg-[var(--c-gold)]/20 px-2.5 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-wider text-[var(--c-gold)]">
                  {tier.badge[locale]}
                </span>
              </div>
              <p className="font-sans text-[11px] font-medium opacity-80 mb-2">
                {tier.bestFor[locale]}
              </p>
              <p className="font-sans text-xs leading-relaxed opacity-70">
                {tier.summary[locale]}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SectionChecklist({
  locale,
  selectedSections,
  onToggleSection,
}: {
  locale: LocaleCode;
  selectedSections: string[];
  onToggleSection: (id: string) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em]">
        {tr(locale, '2. Check Your Must-Have Sections', '2. የሚካተቱ ክፍሎችን ይምረጡ')}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {BUILDER_SECTIONS.map((section) => {
          const active = selectedSections.includes(section.id);
          const itemClass = active
            ? 'border-[var(--c-accent)] bg-[var(--c-accent)]/8'
            : 'border-[var(--c-border)] opacity-70 hover:opacity-100';
          const boxClass = active
            ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
            : 'border-current/35';
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onToggleSection(section.id)}
              aria-pressed={active}
              className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${itemClass}`}
            >
              <div>
                <p className="font-sans text-xs font-semibold">
                  {section.label[locale]}
                </p>
                <p className="font-sans text-[11px] opacity-70 mt-0.5">
                  {section.description[locale]}
                </p>
              </div>
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${boxClass}`}
              >
                {active && <FaCheck className="text-[9px]" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PreferencePillGroup<T extends string>({
  title,
  options,
  activeValue,
  onSelect,
}: {
  title: string;
  options: { id: T; label: string }[];
  activeValue: T;
  onSelect: (value: T) => void;
}) {
  return (
    <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-4 space-y-2.5">
      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
        {title}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const isActive = activeValue === opt.id;
          const btnClass = isActive
            ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
            : 'border-[var(--c-border)] opacity-75';
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              aria-pressed={isActive}
              className={`rounded-full border px-3 py-1 font-sans text-[11px] font-semibold cursor-pointer ${btnClass}`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
// #endregion

// #region 5-Step Client Package & Add-On Configurator
export default function PackageBuilderPanel({
  locale,
  activeTier,
  selectedSections,
  onChangeTier,
  onToggleSection,
}: PackageBuilderPanelProps) {
  const [langPlan, setLangPlan] = useState<LangPlan>('both');
  const [calendarPlan, setCalendarPlan] =
    useState<CalendarDisplayMode>('dual');
  const [themePlan, setThemePlan] = useState<ThemePlan>('both');
  const [addons, setAddons] = useState<string[]>(['music']);
  const [weddingDate, setWeddingDate] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const summaryText = useMemo(
    () =>
      buildSummaryLines({
        tier: activeTier,
        sections: selectedSections,
        langPlan,
        calendarPlan,
        themePlan,
        addons,
        weddingDate,
      }),
    [activeTier, selectedSections, langPlan, calendarPlan, themePlan, addons, weddingDate]
  );

  const botUsername = (
    (import.meta.env.VITE_TELEGRAM_BOT_USERNAME as string | undefined) ?? ''
  )
    .trim()
    .replaceAll('@', '');

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  };

  const handleSendTelegram = async () => {
    await handleCopyBrief();
    if (!botUsername) return;
    window.open(
      `https://t.me/${encodeURIComponent(botUsername)}?start=brief`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const langOptions: { id: LangPlan; label: string }[] = [
    { id: 'en', label: 'English' },
    { id: 'am', label: 'አማርኛ' },
    { id: 'both', label: 'EN + አማ' },
  ];

  const calendarOptions: { id: CalendarDisplayMode; label: string }[] = [
    { id: 'gregorian', label: 'Gregorian' },
    { id: 'ethiopian', label: 'Ethiopian' },
    { id: 'dual', label: 'Dual' },
  ];

  const themeOptions: { id: ThemePlan; label: string }[] = [
    { id: 'light', label: tr(locale, 'Light', 'ብርሃን') },
    { id: 'dark', label: tr(locale, 'Dark', 'ጨለማ') },
    { id: 'both', label: tr(locale, 'Both + Toggle', 'ሁለቱም') },
  ];

  return (
    <div className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-9 space-y-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--c-border)] pb-5">
        <div>
          <p className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)] mb-1.5">
            <FaLayerGroup className="text-[10px]" />
            {tr(locale, '5-Step Client Selection Form', 'ለደንበኞች 5-ደረጃ መምረጫ')}
          </p>
          <h3
            className="text-3xl sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {tr(locale, 'Customize Your Wedding Suite', 'የሰርግ ግብዣዎን ይምረጡ')}
          </h3>
        </div>
        <p className="font-sans text-xs opacity-75 max-w-xs">
          {tr(
            locale,
            'Toggle tiers and sections below to preview what your guests see.',
            'ከታች ሲቀይሩ የቀጥታ ካርዱ ወዲያውኑ ይዘምናል።'
          )}
        </p>
      </div>

      <TierSelector
        locale={locale}
        activeTier={activeTier}
        onChangeTier={onChangeTier}
      />

      <SectionChecklist
        locale={locale}
        selectedSections={selectedSections}
        onToggleSection={onToggleSection}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <PreferencePillGroup
          title={tr(locale, '3. Languages', '3. ቋንቋዎች')}
          options={langOptions}
          activeValue={langPlan}
          onSelect={setLangPlan}
        />
        <PreferencePillGroup
          title={tr(locale, '3b. Calendar Format', '3b. ካሌንደር')}
          options={calendarOptions}
          activeValue={calendarPlan}
          onSelect={setCalendarPlan}
        />
        <PreferencePillGroup
          title={tr(locale, '4. Theme Style', '4. የገጽታ ምርጫ')}
          options={themeOptions}
          activeValue={themePlan}
          onSelect={setThemePlan}
        />
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em]">
            {tr(locale, '5. À La Carte Add-Ons & Date', '5. ተጨማሪ አማራጮች እና ቀን')}
          </p>
          <input
            type="date"
            value={weddingDate}
            onChange={(e) => setWeddingDate(e.target.value)}
            aria-label={tr(locale, 'Wedding date', 'የሰርግ ቀን')}
            className="rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3 py-1.5 font-sans text-xs focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {BUILDER_ADDONS.map((addon) => {
            const active = addons.includes(addon.id);
            const chipClass = active
              ? 'border-[var(--c-gold)] bg-[var(--c-gold)] text-[#1a1410] font-semibold'
              : 'border-[var(--c-border)] bg-[var(--c-surface-alt)] opacity-80 hover:opacity-100';
            return (
              <button
                key={addon.id}
                type="button"
                onClick={() => toggleAddon(addon.id)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-2 font-sans text-xs transition-colors cursor-pointer ${chipClass}`}
              >
                {addon.label[locale]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--c-gold)]/45 bg-[var(--c-surface-alt)] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <pre className="font-sans text-xs leading-relaxed whitespace-pre-wrap opacity-85">
          {summaryText}
        </pre>
        <div className="flex flex-col sm:flex-row gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--c-accent)] px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)] hover:opacity-90 cursor-pointer"
          >
            {copied ? <FaCheck /> : <FaClipboard />}
            <span>
              {copied
                ? tr(locale, 'Summary Copied!', 'ተቀድቷል!')
                : tr(locale, 'Copy Package Brief', 'ምርጫውን ቅዳ')}
            </span>
          </button>

          {botUsername && (
            <button
              type="button"
              onClick={handleSendTelegram}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--c-accent)] bg-[var(--c-surface)] px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-accent)] hover:bg-[var(--c-accent)] hover:text-[var(--c-accent-ink)] transition-colors cursor-pointer"
            >
              <FaTelegramPlane className="text-sm" />
              <span>{tr(locale, 'Send on Telegram', 'በቴሌግራም ላክ')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
// #endregion
