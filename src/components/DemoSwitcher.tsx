import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FaLayerGroup, FaRedo, FaLink, FaCheck, FaTimes } from 'react-icons/fa';
import { DEMO_TEMPLATES } from '../config/templates';
import { STUDIO_BRAND } from '../config/studio';
import { useLocale } from '../context/useLocale';
import { localizeInvitationConfig } from '../config/locales/invitationTranslations';
import { UI_COPY, pickText } from '../config/locales/uiCopy';
import type { TemplateId } from '../types/invitation';

interface DemoSwitcherProps {
  activeTemplate: TemplateId;
  onSelectTemplate: (template: TemplateId) => void;
  onReplayOpening: () => void;
  hasOpening: boolean;
}

export default function DemoSwitcher({
  activeTemplate,
  onSelectTemplate,
  onReplayOpening,
  hasOpening,
}: DemoSwitcherProps) {
  const { locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const localizedTemplates = DEMO_TEMPLATES.map((tpl) =>
    localizeInvitationConfig(tpl, locale)
  );

  const handleCopyLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('client');
    url.searchParams.set('template', activeTemplate);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
            className="w-72 rounded-2xl border border-taupe/40 bg-espresso/95 p-4 text-cream shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md"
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

            <div className="flex flex-col gap-2 mb-3 max-h-[58vh] overflow-y-auto pr-1">
              {localizedTemplates.map((tpl) => {
                const isSelected = tpl.id === activeTemplate;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      if (tpl.id) onSelectTemplate(tpl.id);
                      setIsOpen(false);
                    }}
                    className={`w-full rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer border ${
                      isSelected
                        ? 'border-taupe bg-taupe/15 text-cream'
                        : 'border-taupe/15 hover:border-taupe/45 hover:bg-input-bg text-sand/90'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-sans text-xs font-semibold truncate">
                        {tpl.templateName}
                      </span>
                      <span className="shrink-0 font-sans text-[9px] tracking-[0.14em] uppercase px-2 py-0.5 rounded-full bg-taupe/20 text-taupe">
                        {tpl.packageLabel}
                      </span>
                    </div>
                    <p className="font-sans text-[10px] text-mocha leading-snug">
                      {tpl.templateSummary}
                    </p>
                  </button>
                );
              })}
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
                <span>{copied ? pickText(UI_COPY.demoSwitcher.copied, locale) : pickText(UI_COPY.demoSwitcher.copyLink, locale)}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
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
