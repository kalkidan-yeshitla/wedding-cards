import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  FaCalendarPlus,
  FaCheck,
  FaClipboard,
  FaLayerGroup,
  FaMapMarkerAlt,
  FaSlidersH,
  FaTelegramPlane,
} from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import {
  DecorativeQrCard,
  TiletBorder,
} from '../../components/EthiopianMotifs';
import { GradCapCrest } from '../../components/graduation/GraduationMotifs';
import GradRsvpAndWishes from '../../components/graduation/GradRsvpAndWishes';
import Footer from '../../components/Footer';
import {
  GRAD_BUILDER_ADDONS,
  GRAD_BUILDER_DATA,
  GRAD_BUILDER_SECTIONS,
  GRAD_BUILDER_TIERS,
} from '../../config/graduationTemplates';
import { useLocale } from '../../context/useLocale';
import { useColorMode } from '../../context/useColorMode';
import { buildGoogleCalendarUrl } from '../../utils/calendar';
import {
  formatDualDateLabel,
  getCountdownParts,
  tr,
} from '../../utils/ethiopianCalendar';
import type {
  CalendarDisplayMode,
  LocaleCode,
  PackageTierId,
} from '../../types/cultural';
import type { InvitationConfig, ThemeConfig } from '../../types/invitation';

interface GradBuilderTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

type LangPlan = 'en' | 'am' | 'both';
type ThemePlan = 'light' | 'dark' | 'both';

// #region Helper Functions
function getSectionsForTier(tier: PackageTierId): string[] {
  return GRAD_BUILDER_SECTIONS.filter((sec) => sec.includedIn.includes(tier)).map(
    (sec) => sec.id
  );
}

function buildGradBriefSummary(params: {
  tier: PackageTierId;
  sections: string[];
  langPlan: LangPlan;
  calendarPlan: CalendarDisplayMode;
  themePlan: ThemePlan;
  addons: string[];
  gradDate: string;
}): string {
  const sectionLabels = GRAD_BUILDER_SECTIONS.filter((s) =>
    params.sections.includes(s.id)
  ).map((s) => s.label.en);
  const addonLabels = GRAD_BUILDER_ADDONS.filter((a) =>
    params.addons.includes(a.id)
  ).map((a) => a.label.en);
  const langLabel =
    params.langPlan === 'both'
      ? 'English + Amharic'
      : params.langPlan.toUpperCase();

  return [
    'Event Type: GRADUATION',
    `Base Tier: ${params.tier.toUpperCase()}`,
    `Languages: ${langLabel}`,
    `Calendars: ${params.calendarPlan}`,
    `Theme Mode: ${params.themePlan}`,
    `Graduation Date: ${params.gradDate || 'Decide later'}`,
    `Sections (${sectionLabels.length}): ${sectionLabels.join(', ') || 'None'}`,
    `Add-Ons (${addonLabels.length}): ${addonLabels.join(', ') || 'None'}`,
  ].join('\n');
}
// #endregion

// #region Focused Builder Subcomponents
function PillGroup<T extends string>({
  title,
  options,
  activeValue,
  onSelect,
}: {
  title: string;
  options: { id: T; label: string }[];
  activeValue: T;
  onSelect: (next: T) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] opacity-80">
        {title}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const active = opt.id === activeValue;
          const btnClass = active
            ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
            : 'border-[var(--c-border)] bg-[var(--c-surface-alt)] opacity-80 hover:opacity-100';
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              aria-pressed={active}
              className={`rounded-full border px-3 py-1.5 font-sans text-xs font-medium cursor-pointer transition-colors ${btnClass}`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LiveGraduationPreview({
  config,
  locale,
  selectedSections,
  googleCalUrl,
}: {
  config: InvitationConfig;
  locale: LocaleCode;
  selectedSections: string[];
  googleCalUrl: string;
}) {
  const has = (id: string) => selectedSections.includes(id);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
          {tr(locale, 'Live Selected Sections', 'የቀጥታ ቅድመ እይታ')}
        </p>
        <p className="font-sans text-xs opacity-70 mt-1">
          {tr(
            locale,
            `Showing ${selectedSections.length} active section(s) from your selection`,
            `${selectedSections.length} ክፍሎች ተመርጠዋል`
          )}
        </p>
      </div>

      {has('schedule') && (
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
              {tr(locale, 'Schedule & Venue', 'መርሐ ግብር እና ቦታ')}
            </p>
            <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
              {config.eventsSection.map.venueName}
            </h3>
            <p className="font-sans text-xs opacity-75">
              {config.eventsSection.map.address} • {config.countdown.eventReminder}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={config.eventsSection.map.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]"
            >
              <FaMapMarkerAlt className="text-[11px]" />
              <span>{tr(locale, 'Map', 'ካርታ')}</span>
            </a>
            {config.calendarEvent && (
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-wider"
              >
                <FaCalendarPlus className="text-[var(--c-gold)]" />
                <span>{tr(locale, 'Calendar', 'ካሌንደር')}</span>
              </a>
            )}
          </div>
        </section>
      )}

      {has('dressCode') && (
        <section className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-5 py-4 font-sans text-xs sm:text-sm">
          <span className="font-semibold mr-2">
            {tr(locale, 'Dress Code:', 'የአለባበስ ምክር:')}
          </span>
          <span className="opacity-85">{GRAD_BUILDER_DATA.dressHint[locale]}</span>
        </section>
      )}

      {has('milestones') && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {GRAD_BUILDER_DATA.milestones.map((m) => (
            <div key={m.year} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-1.5">
              <p className="font-sans text-xs font-bold tracking-[0.2em] text-[var(--c-gold)]">{m.year}</p>
              <h4 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>{m.title[locale]}</h4>
              <p className="font-sans text-xs opacity-80 leading-relaxed">{m.description[locale]}</p>
            </div>
          ))}
        </section>
      )}

      {has('gifts') && (
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
              {GRAD_BUILDER_DATA.giftLabel[locale]}
            </p>
            <p className="font-sans text-sm font-semibold mt-1">{GRAD_BUILDER_DATA.giftAccountName}</p>
          </div>
          <span className="font-mono text-xs rounded-xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-2">
            {GRAD_BUILDER_DATA.giftValue}
          </span>
        </section>
      )}

      {has('rsvp') && (
        <GradRsvpAndWishes
          data={GRAD_BUILDER_DATA}
          locale={locale}
          graduateName={config.coupleLabel}
        />
      )}

      {has('postGrad') && (
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 flex flex-col items-center text-center gap-4">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)]">
            {tr(locale, 'Shared Photo Album & QR Pass', 'የጋራ ፎቶ አልበም QR')}
          </p>
          <DecorativeQrCard
            seed={`grad-builder-${config.id || 'dawit'}`}
            label={config.coupleLabel}
            sublabel={tr(locale, 'Included in Premier package (demo)', 'በፕሪሚየር ጥቅል ውስጥ ይካተታል')}
          />
        </section>
      )}
    </div>
  );
}
// #endregion

// #region Graduation Studio Interactive Package Builder
export default function GradBuilderTemplate({
  config,
}: GradBuilderTemplateProps) {
  const data = GRAD_BUILDER_DATA;
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [activeTier, setActiveTier] = useState<PackageTierId>('signature');
  const [selectedSections, setSelectedSections] = useState<string[]>(() =>
    getSectionsForTier('signature')
  );
  const [langPlan, setLangPlan] = useState<LangPlan>('both');
  const [calendarPlan, setCalendarPlan] = useState<CalendarDisplayMode>('dual');
  const [themePlan, setThemePlan] = useState<ThemePlan>('both');
  const [addons, setAddons] = useState<string[]>(['bilingual']);
  const [gradDate, setGradDate] = useState('');
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() =>
    getCountdownParts(config.countdown.targetDate)
  );

  const botUsername = (import.meta.env.VITE_TELEGRAM_BOT_USERNAME || '')
    .trim()
    .replace('@', '');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getCountdownParts(config.countdown.targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetDate]);

  const dualDate = useMemo(
    () => formatDualDateLabel(config.countdown.targetDate, locale),
    [config.countdown.targetDate, locale]
  );

  const googleCalUrl = useMemo(
    () => (config.calendarEvent ? buildGoogleCalendarUrl(config.calendarEvent) : '#'),
    [config.calendarEvent]
  );

  const summaryText = useMemo(
    () =>
      buildGradBriefSummary({
        tier: activeTier,
        sections: selectedSections,
        langPlan,
        calendarPlan,
        themePlan,
        addons,
        gradDate,
      }),
    [activeTier, selectedSections, langPlan, calendarPlan, themePlan, addons, gradDate]
  );

  const handleTierChange = (tier: PackageTierId) => {
    setActiveTier(tier);
    setSelectedSections(getSectionsForTier(tier));
  };

  const toggleSection = (id: string) => {
    setSelectedSections((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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

  return (
    <div
      className="cultural-theme-grad-builder min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <GradCapCrest className="w-7 h-7 text-[var(--c-gold)] shrink-0" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] truncate">
              {data.honorsTag[locale]}
            </span>
          </div>
          <CulturalHeaderControls
            locale={locale}
            mode={mode}
            onToggleLocale={setLocale}
            onToggleMode={toggleMode}
          />
        </div>
      </header>

      <TiletBorder accentClass="text-[var(--c-accent)]" className="border-b border-[var(--c-border)] py-1.5" />

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-12 space-y-12">
        {/* Compact Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-4"
          >
            <p className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
              <FaSlidersH className="text-[10px]" />
              {data.classLabel[locale]} • {data.university[locale]}
            </p>
            <h1 className="text-4xl sm:text-6xl leading-[1.03]" style={{ fontFamily: 'var(--font-display)' }}>
              {config.hero.signature}
            </h1>
            <p className="font-sans text-sm font-semibold text-[var(--c-accent)]">
              {data.degree[locale]}
            </p>
            <p className="font-sans text-sm leading-relaxed opacity-85 max-w-xl">
              {data.heroMessage[locale]}
            </p>
            <p className="font-sans text-xs font-semibold opacity-75">
              {dualDate.ethiopian} • {dualDate.gregorian} ({String(timeLeft.days).padStart(2, '0')}d {String(timeLeft.hours).padStart(2, '0')}h)
            </p>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-xs aspect-[3/4] rounded-[2rem] border border-[var(--c-gold)]/50 p-2 bg-[var(--c-surface)] shadow-xl">
              <img
                src={config.backgroundImage}
                alt={config.coupleLabel}
                className="w-full h-full object-cover object-top rounded-[1.6rem]"
              />
            </div>
          </div>
        </section>

        {/* 5-Step Graduation Package Builder */}
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-9 space-y-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--c-border)] pb-5">
            <div>
              <p className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)] mb-1.5">
                <FaLayerGroup className="text-[10px]" />
                {tr(locale, '5-Step Graduation Builder', '5-ደረጃ የምረቃ መምረጫ')}
              </p>
              <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
                {tr(locale, 'Customize Your Graduation Invite', 'የምረቃ ግብዣዎን ይምረጡ')}
              </h2>
            </div>
            <p className="font-sans text-xs opacity-75 max-w-xs">
              {tr(locale, 'Switch tiers or toggle sections to update the live preview below.', 'ጥቅሉን ሲቀይሩ የቀጥታ ቅድመ እይታው ወዲያውኑ ይዘምናል።')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GRAD_BUILDER_TIERS.map((tier) => {
              const isSelected = activeTier === tier.id;
              const cardClass = isSelected
                ? 'border-[var(--c-accent)] bg-[var(--c-accent)]/10 shadow-sm'
                : 'border-[var(--c-border)] bg-[var(--c-surface-alt)] hover:border-[var(--c-gold)]';
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => handleTierChange(tier.id)}
                  aria-pressed={isSelected}
                  className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${cardClass}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-2xl font-medium" style={{ fontFamily: 'var(--font-display)' }}>
                      {tier.name[locale]}
                    </span>
                    <span className="rounded-full bg-[var(--c-gold)]/20 px-2.5 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-wider text-[var(--c-gold)]">
                      {tier.badge[locale]}
                    </span>
                  </div>
                  <p className="font-sans text-[11px] font-medium opacity-80 mb-1.5">{tier.bestFor[locale]}</p>
                  <p className="font-sans text-xs leading-relaxed opacity-70">{tier.summary[locale]}</p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {GRAD_BUILDER_SECTIONS.map((sec) => {
              const checked = selectedSections.includes(sec.id);
              const boxClass = checked
                ? 'border-[var(--c-accent)] bg-[var(--c-accent)]/8'
                : 'border-[var(--c-border)] bg-[var(--c-surface-alt)] opacity-75';
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => toggleSection(sec.id)}
                  aria-pressed={checked}
                  className={`rounded-xl border p-3.5 text-left flex items-start gap-2.5 cursor-pointer ${boxClass}`}
                >
                  <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[9px] ${checked ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]' : 'border-[var(--c-border)]'}`}>
                    {checked && <FaCheck />}
                  </span>
                  <span>
                    <span className="block font-sans text-xs font-semibold">{sec.label[locale]}</span>
                    <span className="block font-sans text-[11px] opacity-75">{sec.description[locale]}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <PillGroup
              title={tr(locale, '3. Languages', '3. ቋንቋዎች')}
              options={[
                { id: 'en', label: 'English' },
                { id: 'am', label: 'አማርኛ' },
                { id: 'both', label: 'EN + አማ' },
              ]}
              activeValue={langPlan}
              onSelect={setLangPlan}
            />
            <PillGroup
              title={tr(locale, '3b. Calendar', '3b. ካሌንደር')}
              options={[
                { id: 'gregorian', label: 'Gregorian' },
                { id: 'ethiopian', label: 'Ethiopian' },
                { id: 'dual', label: 'Dual' },
              ]}
              activeValue={calendarPlan}
              onSelect={setCalendarPlan}
            />
            <PillGroup
              title={tr(locale, '4. Theme Mode', '4. ገጽታ')}
              options={[
                { id: 'light', label: tr(locale, 'Light', 'ብርሃን') },
                { id: 'dark', label: tr(locale, 'Dark', 'ጨለማ') },
                { id: 'both', label: tr(locale, 'Both + Toggle', 'ሁለቱም') },
              ]}
              activeValue={themePlan}
              onSelect={setThemePlan}
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em]">
                {tr(locale, '5. Add-Ons & Graduation Date', '5. ተጨማሪ አማራጮች እና ቀን')}
              </p>
              <input
                type="date"
                value={gradDate}
                onChange={(e) => setGradDate(e.target.value)}
                aria-label={tr(locale, 'Graduation date', 'የምረቃ ቀን')}
                className="rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3 py-1.5 font-sans text-xs focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {GRAD_BUILDER_ADDONS.map((addon) => {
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
                    className={`rounded-full border px-3.5 py-2 font-sans text-xs cursor-pointer ${chipClass}`}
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
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--c-accent)] px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)] cursor-pointer hover:opacity-90"
              >
                {copied ? <FaCheck /> : <FaClipboard />}
                <span>{copied ? tr(locale, 'Copied!', 'ተቀድቷል!') : tr(locale, 'Copy Brief', 'ምርጫውን ቅዳ')}</span>
              </button>
              {botUsername && (
                <button
                  type="button"
                  onClick={handleSendTelegram}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--c-accent)] bg-[var(--c-surface)] px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-accent)] hover:bg-[var(--c-accent)] hover:text-[var(--c-accent-ink)] cursor-pointer"
                >
                  <FaTelegramPlane className="text-sm" />
                  <span>{tr(locale, 'Send on Telegram', 'በቴሌግራም ላክ')}</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Live Preview of Selected Sections */}
        <LiveGraduationPreview
          config={config}
          locale={locale}
          selectedSections={selectedSections}
          googleCalUrl={googleCalUrl}
        />
      </main>

      <Footer
        message={config.footer.message}
        tagline={config.footer.tagline}
        brandName={config.footer.brandName}
        brandUrl={config.footer.brandUrl}
      />
    </div>
  );
}
// #endregion
