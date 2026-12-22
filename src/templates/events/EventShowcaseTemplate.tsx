import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  FaCalendarPlus,
  FaCheck,
  FaClipboard,
  FaCopy,
  FaDownload,
  FaHeart,
  FaLock,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaTelegramPlane,
  FaUnlock,
} from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import { DecorativeQrCard, TiletBorder, TiletVerticalRibbon } from '../../components/EthiopianMotifs';
import Footer from '../../components/Footer';
import { EXTRA_EVENT_PACK_MAP } from '../../data/categories';
import { useLocale } from '../../context/useLocale';
import { useColorMode } from '../../context/useColorMode';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../../utils/calendar';
import {
  formatDualDateLabel,
  formatTimeZones,
  getCountdownParts,
  toSafeSlug,
  tr,
} from '../../utils/ethiopianCalendar';
import type { LocaleCode, PackageTierId } from '../../types/cultural';
import type { EventTemplatePack } from '../../types/eventPacks';
import type { InvitationConfig, ThemeConfig } from '../../types/invitation';

interface EventShowcaseProps {
  pack: EventTemplatePack;
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Helper to Build Inline Theme Variables from Pack or Active Theme Override
function buildPaletteStyle(
  pack: EventTemplatePack,
  activeThemeId: string,
  isDark: boolean,
): CSSProperties {
  const display =
    pack.displayFont === 'serif'
      ? "'Cormorant Garamond', 'Noto Serif Ethiopic', Georgia, serif"
      : "'Fraunces', 'Noto Serif Ethiopic', Georgia, serif";

  const targetPack =
    activeThemeId === pack.id
      ? pack
      : (EXTRA_EVENT_PACK_MAP as Record<string, EventTemplatePack | undefined>)[
          activeThemeId
        ];

  if (targetPack) {
    const p = targetPack.palette;
    return {
      ['--font-display' as string]: display,
      ['--c-bg' as string]: isDark ? p.bgDark : p.bgLight,
      ['--c-surface' as string]: isDark ? p.surfaceDark : p.surfaceLight,
      ['--c-surface-alt' as string]: isDark ? p.surfaceAltDark : p.surfaceAltLight,
      ['--c-ink' as string]: isDark ? p.inkDark : p.inkLight,
      ['--c-accent' as string]: isDark ? p.accentDark : p.accentLight,
      ['--c-accent-ink' as string]: isDark ? p.accentInkDark : p.accentInkLight,
      ['--c-gold' as string]: isDark ? p.goldDark : p.goldLight,
      ['--c-border' as string]: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(25,20,18,0.13)',
      ['--c-input' as string]: isDark ? 'rgba(255,255,255,0.05)' : '#ffffff',
    };
  }

  // Base CSS theme selected (espresso, ivory, emerald, tilet, grad-*, bs-*, etc.)
  return {
    ['--font-display' as string]: display,
    ['--c-bg' as string]: 'var(--color-espresso)',
    ['--c-surface' as string]: 'color-mix(in srgb, var(--color-espresso) 93%, var(--color-cream))',
    ['--c-surface-alt' as string]: 'color-mix(in srgb, var(--color-espresso) 87%, var(--color-cream))',
    ['--c-ink' as string]: 'var(--color-cream)',
    ['--c-accent' as string]: 'var(--color-taupe)',
    ['--c-accent-ink' as string]: 'var(--color-accent-contrast, var(--color-espresso))',
    ['--c-gold' as string]: 'var(--color-footer-accent, var(--color-taupe))',
    ['--c-border' as string]: 'color-mix(in srgb, var(--color-cream) 18%, transparent)',
    ['--c-input' as string]: 'var(--color-input-bg)',
  };
}
// #endregion

// #region Focused Shared Subcomponents
function CountdownBar({
  targetDate,
  locale,
}: {
  targetDate: string;
  locale: LocaleCode;
}) {
  const [timeLeft, setTimeLeft] = useState(() => getCountdownParts(targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getCountdownParts(targetDate)), 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: tr(locale, 'Days', 'ቀን'), val: timeLeft.days },
    { label: tr(locale, 'Hours', 'ሰዓት'), val: timeLeft.hours },
    { label: tr(locale, 'Mins', 'ደቂቃ'), val: timeLeft.minutes },
    { label: tr(locale, 'Secs', 'ሰከንድ'), val: timeLeft.seconds },
  ];

  return (
    <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-6 grid grid-cols-4 gap-2 text-center">
      {units.map((u) => (
        <div key={u.label}>
          <div className="text-3xl sm:text-4xl text-[var(--c-accent)]" style={{ fontFamily: 'var(--font-display)' }}>
            {String(u.val).padStart(2, '0')}
          </div>
          <div className="font-sans text-[9px] uppercase tracking-[0.2em] opacity-65 mt-1">{u.label}</div>
        </div>
      ))}
    </section>
  );
}

function InteractivePromptCard({
  pack,
  locale,
}: {
  pack: EventTemplatePack;
  locale: LocaleCode;
}) {
  const [answer, setAnswer] = useState<'yes' | 'maybe' | null>(null);
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);

  const replyText =
    answer === 'yes'
      ? pack.promptYesReply?.[locale] || tr(locale, 'Yes! Best moment ever!', 'አዎ! ታላቅ ደስታ!')
      : tr(locale, 'Got it — let us talk in person!', 'እሺ — በአካል እንነጋገር!');

  return (
    <section className="rounded-3xl border-2 border-[var(--c-gold)]/50 bg-[var(--c-surface)] p-6 sm:p-9 text-center space-y-5">
      <FaHeart className="mx-auto text-xl text-[var(--c-accent)]" />
      <h3 className="text-3xl sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
        {pack.promptQuestion?.[locale]}
      </h3>

      {answer ? (
        <div className="space-y-4 max-w-md mx-auto">
          <p className="rounded-2xl bg-[var(--c-surface-alt)] border border-[var(--c-border)] p-4 font-sans text-sm font-medium">
            {replyText}
          </p>
          {sent ? (
            <p className="font-sans text-xs text-[var(--c-accent)] font-semibold">
              {tr(locale, 'Note saved (demo preview)!', 'ማስታወሻዎ ተመዝግቧል (ማሳያ)!')}
            </p>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={pack.rsvpPlaceholder[locale]}
                className="flex-1 rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-xs"
              />
              <button
                type="button"
                onClick={() => setSent(true)}
                className="rounded-xl bg-[var(--c-accent)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase text-[var(--c-accent-ink)] cursor-pointer"
              >
                {tr(locale, 'Send', 'ላክ')}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setAnswer('yes')}
            className="rounded-full bg-[var(--c-accent)] px-7 py-3 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[var(--c-accent-ink)] cursor-pointer shadow-md hover:opacity-90"
          >
            {pack.promptYesLabel?.[locale]}
          </button>
          <button
            type="button"
            onClick={() => setAnswer('maybe')}
            className="rounded-full border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
          >
            {pack.promptMaybeLabel?.[locale]}
          </button>
        </div>
      )}
    </section>
  );
}

function UniversalRsvpForm({
  pack,
  locale,
}: {
  pack: EventTemplatePack;
  locale: LocaleCode;
}) {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [extra, setExtra] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-8 text-center space-y-3">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--c-accent)] text-[var(--c-accent-ink)]">
          <FaCheck />
        </div>
        <h3 className="text-3xl" style={{ fontFamily: 'var(--font-display)' }}>
          {tr(locale, `Confirmed, ${name}`, `ተረጋግጧል፣ ${name}`)}
        </h3>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="rounded-full border border-[var(--c-accent)] px-4 py-1.5 font-sans text-[11px] font-semibold uppercase text-[var(--c-accent)] cursor-pointer"
        >
          {tr(locale, 'Edit Response', 'አስተካክል')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 space-y-4">
      <div className="text-center">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)] mb-1">
          {pack.interactiveMode === 'corporate-rsvp' ? 'REGISTRATION' : 'RSVP'}
        </p>
        <h3 className="text-3xl sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
          {pack.rsvpTitle[locale]}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={tr(locale, 'Full name *', 'ሙሉ ስም *')}
          className="rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm"
        />
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setAttending('yes')}
            className={`rounded-xl border py-2.5 font-sans text-xs font-semibold cursor-pointer ${attending === 'yes' ? 'bg-[var(--c-accent)] text-[var(--c-accent-ink)] border-[var(--c-accent)]' : 'border-[var(--c-border)] opacity-75'}`}
          >
            {tr(locale, 'Attending', 'እገኛለሁ')}
          </button>
          <button
            type="button"
            onClick={() => setAttending('no')}
            className={`rounded-xl border py-2.5 font-sans text-xs font-semibold cursor-pointer ${attending === 'no' ? 'bg-[var(--c-ink)] text-[var(--c-bg)] border-[var(--c-ink)]' : 'border-[var(--c-border)] opacity-75'}`}
          >
            {tr(locale, 'Cannot Make It', 'አልችልም')}
          </button>
        </div>
      </div>

      <input
        type="text"
        value={extra}
        onChange={(e) => setExtra(e.target.value)}
        placeholder={`${pack.extraPromptLabel[locale]} — ${pack.extraPromptPlaceholder[locale]}`}
        className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm"
      />
      <textarea
        rows={2}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder={pack.rsvpPlaceholder[locale]}
        className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm resize-none"
      />
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--c-accent)] py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] cursor-pointer"
      >
        <FaPaperPlane className="text-xs" />
        <span>{tr(locale, 'Submit', 'ላክ')}</span>
      </button>
    </form>
  );
}

function StudioBuilderBar({
  pack,
  locale,
}: {
  pack: EventTemplatePack;
  locale: LocaleCode;
}) {
  const [tier, setTier] = useState<PackageTierId>('signature');
  const [langPlan, setLangPlan] = useState<'en' | 'am' | 'both'>('both');
  const [copied, setCopied] = useState(false);
  const botUsername = (import.meta.env.VITE_TELEGRAM_BOT_USERNAME || '').trim().replace('@', '');

  const summary = `Category: ${pack.category.toUpperCase()}\nTemplate: ${pack.templateName.en}\nTier: ${tier.toUpperCase()}\nLanguages: ${langPlan.toUpperCase()}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be blocked
    }
  };

  const handleTelegram = async () => {
    await handleCopy();
    if (!botUsername) return;
    window.open(`https://t.me/${encodeURIComponent(botUsername)}?start=brief`, '_blank', 'noopener,noreferrer');
  };

  const tiers: PackageTierId[] = ['essential', 'signature', 'premier'];

  return (
    <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 space-y-5">
      <h3 className="text-3xl" style={{ fontFamily: 'var(--font-display)' }}>
        {tr(locale, 'Customize Package & Send Brief', 'ጥቅልዎን ይምረጡና ይላኩ')}
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {tiers.map((tId) => (
          <button
            key={tId}
            type="button"
            onClick={() => setTier(tId)}
            className={`rounded-xl border py-2.5 px-2 font-sans text-xs font-semibold uppercase cursor-pointer ${tier === tId ? 'bg-[var(--c-accent)] text-[var(--c-accent-ink)] border-[var(--c-accent)]' : 'border-[var(--c-border)] bg-[var(--c-surface-alt)]'}`}
          >
            {tId}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {(['en', 'am', 'both'] as const).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLangPlan(l)}
            className={`rounded-full border px-3.5 py-1.5 font-sans text-xs cursor-pointer ${langPlan === l ? 'border-[var(--c-gold)] bg-[var(--c-gold)] text-[#1a1410] font-semibold' : 'border-[var(--c-border)]'}`}
          >
            {l === 'both' ? 'EN + አማ' : l.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-[var(--c-gold)]/40 bg-[var(--c-surface-alt)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <pre className="font-sans text-xs whitespace-pre-wrap opacity-85">{summary}</pre>
        <div className="flex gap-2 shrink-0">
          <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--c-accent)] px-4 py-2.5 font-sans text-xs font-semibold text-[var(--c-accent-ink)] cursor-pointer">
            {copied ? <FaCheck /> : <FaClipboard />}
            <span>{copied ? tr(locale, 'Copied!', 'ተቀድቷል!') : tr(locale, 'Copy', 'ቅዳ')}</span>
          </button>
          {botUsername && (
            <button type="button" onClick={handleTelegram} className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--c-accent)] px-4 py-2.5 font-sans text-xs font-semibold text-[var(--c-accent)] cursor-pointer">
              <FaTelegramPlane />
              <span>Telegram</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
// #endregion

function mergeConfigText(
  pack: EventTemplatePack,
  config: InvitationConfig,
  locale: LocaleCode,
) {
  const firstEvent = config.eventsSection.events[0];
  return {
    eyebrow: config.hero.eyebrow || pack.eyebrow[locale],
    honoreeName: config.hero.heading || pack.honoreeName[locale],
    heroMessage: config.hero.message || pack.heroMessage[locale],
    targetDate: config.countdown.targetDate || pack.targetDate,
    venueName: firstEvent?.venueName || pack.venueName[locale],
    venueAddress: firstEvent?.address || pack.venueAddress[locale],
  };
}

// #region Main Universal 6-Layout Event Showcase Template
export default function EventShowcaseTemplate({ pack, config, theme }: EventShowcaseProps) {
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [lockedPreview, setLockedPreview] = useState(false);
  const [copiedGiftId, setCopiedGiftId] = useState<string | null>(null);

  const live = mergeConfigText(pack, config, locale);
  const dualDate = useMemo(() => formatDualDateLabel(live.targetDate, locale), [live.targetDate, locale]);
  const tzTimes = useMemo(() => formatTimeZones(live.targetDate, locale), [live.targetDate, locale]);
  const cal = config.calendarEvent;
  const googleCalUrl = useMemo(() => (cal ? buildGoogleCalendarUrl(cal) : '#'), [cal]);
  const styleVars = buildPaletteStyle(pack, theme.id, mode === 'dark');

  const handleCopyGift = async (id: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedGiftId(id);
      window.setTimeout(() => setCopiedGiftId(null), 1800);
    } catch {
      // Clipboard may be blocked
    }
  };

  if (lockedPreview) {
    return (
      <div style={styleVars} className="min-h-screen flex items-center justify-center px-6 bg-[var(--c-bg)] text-[var(--c-ink)]">
        <div className="max-w-sm w-full rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-8 text-center space-y-4">
          <FaLock className="mx-auto text-lg text-[var(--c-gold)]" />
          <h2 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{tr(locale, 'Private Event Preview', 'የግል መግቢያ ቅድመ እይታ')}</h2>
          <p className="font-sans text-xs opacity-75">{tr(locale, 'Optional passcode protection keeps details private from public search.', 'ለተጋበዙ እንግዶች ብቻ እንዲታይ ሊቆለፍ ይችላል።')}</p>
          <button type="button" onClick={() => setLockedPreview(false)} className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--c-accent)] py-2.5 font-sans text-xs font-semibold text-[var(--c-accent-ink)] cursor-pointer">
            <FaUnlock className="text-[11px]" />
            <span>{tr(locale, 'Exit Privacy Preview', 'ክፈት')}</span>
          </button>
        </div>
      </div>
    );
  }

  const isHabesha = pack.layout === 'habesha-heritage' || pack.layout === 'premier-suite';
  const isSplit = pack.layout === 'split-magazine';
  const isMinimal = pack.layout === 'minimal-card';

  return (
    <div style={styleVars} className="relative min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300" data-mode={mode} lang={locale}>
      {pack.layout === 'premier-suite' && (
        <>
          <TiletVerticalRibbon className="hidden xl:block fixed left-2 top-1/2 -translate-y-1/2 w-5 h-72 text-[var(--c-accent)] opacity-30 pointer-events-none" />
          <TiletVerticalRibbon className="hidden xl:block fixed right-2 top-1/2 -translate-y-1/2 w-5 h-72 text-[var(--c-gold)] opacity-30 pointer-events-none" />
        </>
      )}

      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] truncate">
            {live.eyebrow}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            {pack.layout === 'premier-suite' && (
              <button
                type="button"
                onClick={() => setLockedPreview(true)}
                className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[var(--c-border)] px-3 py-1 font-sans text-[10px] font-semibold uppercase cursor-pointer"
              >
                <FaLock className="text-[9px] text-[var(--c-gold)]" />
                <span>{tr(locale, 'Lock', 'ቁልፍ')}</span>
              </button>
            )}
            <CulturalHeaderControls locale={locale} mode={mode} onToggleLocale={setLocale} onToggleMode={toggleMode} />
          </div>
        </div>
      </header>

      {isHabesha && <TiletBorder accentClass="text-[var(--c-accent)]" className="border-b border-[var(--c-border)] py-1.5" />}

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-10 sm:py-14 space-y-10">
        {/* Layout-Adapted Hero */}
        {isSplit ? (
          <section className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--c-border)] bg-[var(--c-surface)] overflow-hidden">
            <div className="lg:col-span-5 min-h-[300px] lg:min-h-[440px] bg-[var(--c-surface-alt)]">
              <img src={pack.image} alt={pack.honoreeName[locale]} className="w-full h-full object-cover" />
            </div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-7 p-7 sm:p-11 flex flex-col justify-center gap-4">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">{pack.tagline[locale]}</p>
              <h1 className="text-4xl sm:text-6xl leading-[1.03]" style={{ fontFamily: 'var(--font-display)' }}>{live.honoreeName}</h1>
              <p className="font-sans text-sm leading-relaxed opacity-85">{live.heroMessage}</p>
              <p className="font-sans text-xs font-semibold opacity-75">{dualDate.ethiopian} • {dualDate.gregorian}</p>
            </motion.div>
          </section>
        ) : (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className={isMinimal ? 'max-w-2xl mx-auto rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-7 sm:p-10 text-center space-y-4' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center'}
          >
            <div className={isMinimal ? 'space-y-4' : 'lg:col-span-7 space-y-4'}>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">{pack.tagline[locale]}</p>
              <h1 className="text-4xl sm:text-6xl leading-[1.02]" style={{ fontFamily: 'var(--font-display)' }}>{live.honoreeName}</h1>
              <p className="font-sans text-sm sm:text-base leading-relaxed opacity-85 max-w-xl mx-auto lg:mx-0">{live.heroMessage}</p>
              <p className="font-sans text-xs italic opacity-75">{pack.hostNote[locale]}</p>
              <p className="font-sans text-xs font-semibold opacity-75">
                {dualDate.ethiopian} • {dualDate.gregorian} ({tzTimes.addisTime})
              </p>
              {cal && (
                <div className={`flex flex-wrap gap-2 pt-1 ${isMinimal ? 'justify-center' : ''}`}>
                  <a href={googleCalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--c-accent-ink)]">
                    <FaCalendarPlus />
                    <span>{tr(locale, 'Save Date', 'ቀኑን ያዝ')}</span>
                  </a>
                  <button type="button" onClick={() => downloadIcsFile(cal, `${toSafeSlug(pack.honoreeName.en)}.ics`)} className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase cursor-pointer">
                    <FaDownload className="text-[var(--c-gold)]" />
                    <span>.ICS</span>
                  </button>
                </div>
              )}
            </div>
            {!isMinimal && (
              <div className="lg:col-span-5">
                <div className={`relative mx-auto max-w-sm aspect-[3/4] border border-[var(--c-gold)]/55 p-2 bg-[var(--c-surface)] shadow-xl ${pack.layout === 'arch-editorial' ? 'rounded-t-full' : 'rounded-[2rem]'}`}>
                  <img
                    src={pack.image}
                    alt={pack.honoreeName[locale]}
                    className={`w-full h-full object-cover ${pack.layout === 'arch-editorial' ? 'rounded-t-full' : 'rounded-[1.6rem]'}`}
                  />
                </div>
              </div>
            )}
          </motion.section>
        )}

        {config.features.countdown && <CountdownBar targetDate={live.targetDate} locale={locale} />}

        {pack.highlights.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pack.highlights.map((h) => (
              <div key={h.title.en} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-1">
                <h2 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{h.title[locale]}</h2>
                <p className="font-sans text-xs opacity-80 leading-relaxed">{h.description[locale]}</p>
              </div>
            ))}
          </section>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 space-y-3">
            {pack.schedule.map((ev) => (
              <div key={ev.id} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-1">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">{ev.time[locale]}</p>
                <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{ev.title[locale]}</h3>
                <p className="font-sans text-xs font-medium">{ev.venue[locale]}</p>
                <p className="font-sans text-xs opacity-70">{ev.note[locale]}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-7 rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)] flex flex-col min-h-[250px]">
            <iframe
              title={`${pack.venueName[locale]} Map`}
              src={config.eventsSection.map.embedUrl}
              loading="lazy"
              className="flex-1 w-full min-h-[200px] border-0"
              style={{ filter: theme.mapFilter }}
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="px-4 py-3 flex items-center justify-between gap-2 border-t border-[var(--c-border)]">
              <span className="font-sans text-xs font-semibold truncate">{live.venueName} — {pack.dressHint[locale]}</span>
              <a href={config.eventsSection.map.directionsUrl} target="_blank" rel="noreferrer" className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[var(--c-accent)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase text-[var(--c-accent-ink)]">
                <FaMapMarkerAlt />
                <span>{tr(locale, 'Map', 'ካርታ')}</span>
              </a>
            </div>
          </div>
        </section>

        {config.features.gifts && pack.gifts.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pack.gifts.map((gift) => (
              <div key={gift.id} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--c-gold)]">{gift.label[locale]}</p>
                  <p className="font-sans text-sm font-semibold">{gift.accountName}</p>
                  <p className="font-mono text-xs opacity-75">{gift.value}</p>
                </div>
                <button type="button" onClick={() => handleCopyGift(gift.id, gift.value)} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-4 py-2 font-sans text-[10px] font-semibold uppercase text-[var(--c-accent-ink)] cursor-pointer">
                  {copiedGiftId === gift.id ? <FaCheck /> : <FaCopy />}
                  <span>{copiedGiftId === gift.id ? tr(locale, 'Copied', 'ተቀድቷል') : tr(locale, 'Copy', 'ቅዳ')}</span>
                </button>
              </div>
            ))}
          </section>
        )}

        {config.features.packageBuilder && pack.layout === 'interactive-studio' && <StudioBuilderBar pack={pack} locale={locale} />}

        {config.features.rsvp && (pack.interactiveMode === 'yes-prompt' ? (
          <InteractivePromptCard pack={pack} locale={locale} />
        ) : (
          <UniversalRsvpForm pack={pack} locale={locale} />
        ))}

        {pack.layout === 'premier-suite' && (
          <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-md">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)]">
                {tr(locale, 'QR Check-In & Photo Pass', 'የመግቢያ እና ፎቶ QR')}
              </p>
              <h3 className="text-3xl" style={{ fontFamily: 'var(--font-display)' }}>{pack.honoreeName[locale]}</h3>
              {pack.faqs.map((faq) => (
                <p key={faq.q.en} className="font-sans text-xs opacity-80"><strong>{faq.q[locale]}</strong> {faq.a[locale]}</p>
              ))}
            </div>
            <DecorativeQrCard seed={`event-${pack.id}`} label={pack.honoreeName[locale]} sublabel={tr(locale, 'Scan for pass / photos (demo)', 'ለመግቢያ / ፎቶ ይቃኙ')} />
          </section>
        )}
      </main>

      <Footer
        message={pack.footerMessage[locale]}
        tagline={pack.footerTagline[locale]}
        brandName={config.footer.brandName}
        brandUrl={config.footer.brandUrl}
      />
    </div>
  );
}
// #endregion
