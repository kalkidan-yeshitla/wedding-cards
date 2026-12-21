import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FaCalendarAlt,
  FaCalendarPlus,
  FaCamera,
  FaCheck,
  FaCopy,
  FaDownload,
  FaGift,
  FaHome,
  FaMapMarkerAlt,
  FaPaperPlane,
} from 'react-icons/fa';
import CulturalHeaderControls from '../components/CulturalHeaderControls';
import { ZemaCadenceLines } from '../components/EthiopianMotifs';
import SmartRsvpSection from '../components/cultural/SmartRsvpSection';
import Footer from '../components/Footer';
import { getCopyPack } from '../config/culturalPacks';
import { useLocale } from '../context/useLocale';
import { useColorMode } from '../context/useColorMode';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import {
  formatDualDateLabel,
  getCountdownParts,
  toSafeSlug,
  tr,
} from '../utils/ethiopianCalendar';
import type { InvitationConfig, ThemeConfig } from '../types/invitation';

type DeckChapterId = 'cover' | 'schedule' | 'gallery' | 'location' | 'rsvp' | 'gifts';

interface ZemaDeckTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Focused Deck Chapter Cards
function ZemaCoverCard({
  config,
  locale,
  dualDate,
  timeLeft,
  googleCalUrl,
  onGoRsvp,
}: {
  config: InvitationConfig;
  locale: 'en' | 'am';
  dualDate: { ethiopian: string; gregorian: string };
  timeLeft: { days: number; hours: number; minutes: number; seconds: number };
  googleCalUrl: string;
  onGoRsvp: () => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      <div className="md:col-span-5 aspect-[3/4] rounded-[2rem] overflow-hidden border border-[var(--c-border)] shadow-lg">
        <img
          src={config.backgroundImage}
          alt={config.coupleLabel}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="md:col-span-7 space-y-5 text-center md:text-left">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--c-gold)]">
          {config.hero.eyebrow}
        </p>
        <h1
          className="text-5xl sm:text-6xl leading-none"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {config.hero.signature}
        </h1>
        <ZemaCadenceLines className="w-56 h-7 text-[var(--c-gold)] mx-auto md:mx-0" />
        <p className="font-sans text-sm leading-relaxed opacity-80 max-w-md mx-auto md:mx-0">
          {config.hero.message}
        </p>
        <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-3 inline-block text-left">
          <p className="font-sans text-xs font-semibold text-[var(--c-accent)]">
            {dualDate.ethiopian}
          </p>
          <p className="font-sans text-[11px] opacity-75">{dualDate.gregorian}</p>
        </div>
        <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto md:mx-0 text-center">
          {[
            { label: tr(locale, 'Days', 'ቀን'), val: timeLeft.days },
            { label: tr(locale, 'Hrs', 'ሰዓት'), val: timeLeft.hours },
            { label: tr(locale, 'Min', 'ደቂቃ'), val: timeLeft.minutes },
            { label: tr(locale, 'Sec', 'ሰከንድ'), val: timeLeft.seconds },
          ].map((u) => (
            <div key={u.label} className="rounded-xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] py-2.5">
              <div className="text-xl text-[var(--c-accent)]" style={{ fontFamily: 'var(--font-display)' }}>
                {String(u.val).padStart(2, '0')}
              </div>
              <div className="font-sans text-[9px] uppercase tracking-widest opacity-65">{u.label}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center md:justify-start gap-2.5 pt-1">
          <button
            type="button"
            onClick={onGoRsvp}
            className="rounded-full bg-[var(--c-accent)] px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] cursor-pointer"
          >
            {tr(locale, 'Respond Now', 'RSVP ይመዝገቡ')}
          </button>
          {config.calendarEvent && (
            <a
              href={googleCalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-wider hover:border-[var(--c-gold)]"
            >
              <FaCalendarPlus className="text-[var(--c-gold)]" />
              <span>{tr(locale, 'Save Date', 'ቀኑን ያዝ')}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ZemaGiftsCard({
  gifts,
  locale,
  copiedId,
  onCopy,
}: {
  gifts: ReturnType<typeof getCopyPack>['gifts'];
  locale: 'en' | 'am';
  copiedId: string | null;
  onCopy: (val: string, id: string) => void;
}) {
  const shownGifts = gifts.slice(0, 2);
  return (
    <div className="space-y-5">
      <div className="text-center max-w-lg mx-auto">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)] mb-1">
          {tr(locale, 'Blessings & Contributions', 'በረከት እና ስጦታዎች')}
        </p>
        <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
          {tr(locale, 'Your presence is our melody', 'መገኘትዎ ትልቁ ስጦታችን ነው')}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {shownGifts.map((gift) => {
          const isCopied = copiedId === gift.id;
          return (
            <div
              key={gift.id}
              className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-5 flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                  {gift.label[locale]} • {gift.currency}
                </p>
                <p className="font-sans text-base font-semibold mt-1">{gift.accountValue}</p>
                <p className="font-sans text-xs opacity-70">{gift.accountName}</p>
              </div>
              <button
                type="button"
                onClick={() => onCopy(gift.accountValue, gift.id)}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-[var(--c-border)] px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-wider hover:border-[var(--c-gold)] cursor-pointer"
              >
                {isCopied ? <FaCheck /> : <FaCopy />}
                <span>{isCopied ? tr(locale, 'Copied', 'ተቀድቷል') : tr(locale, 'Copy', 'ቅዳ')}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
// #endregion

// #region Zema Indigo Card Deck Template (Single-Stage Tabbed Layout)
/**
 * Distinct app-like chaptered card deck where guests flip smoothly between
 * invitation chapters instead of scrolling a long single page.
 */
export default function ZemaDeckTemplate({
  config,
  theme,
}: ZemaDeckTemplateProps) {
  const pack = getCopyPack(config.id);
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [chapter, setChapter] = useState<DeckChapterId>('cover');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(() =>
    getCountdownParts(config.countdown.targetDate)
  );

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

  const cal = config.calendarEvent;
  const googleCalUrl = useMemo(
    () => (cal ? buildGoogleCalendarUrl(cal) : '#'),
    [cal]
  );

  const handleCopy = async (value: string, id: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  const tabs: { id: DeckChapterId; label: string; icon: typeof FaHome }[] = [
    { id: 'cover', label: tr(locale, 'Cover', 'መግቢያ'), icon: FaHome },
    { id: 'schedule', label: tr(locale, 'Schedule', 'መርሐ ግብር'), icon: FaCalendarAlt },
    { id: 'gallery', label: tr(locale, 'Gallery', 'ጋለሪ'), icon: FaCamera },
    { id: 'location', label: tr(locale, 'Map', 'ካርታ'), icon: FaMapMarkerAlt },
    { id: 'rsvp', label: 'RSVP', icon: FaPaperPlane },
    { id: 'gifts', label: tr(locale, 'Gifts', 'ስጦታ'), icon: FaGift },
  ];

  return (
    <div
      className="cultural-theme-zema min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300 flex flex-col"
      data-mode={mode}
      lang={locale}
    >
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 pb-14 flex flex-col gap-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
              {config.monogram}
            </span>
            <span className="opacity-30">|</span>
            <span className="font-sans text-xs font-semibold truncate">
              {config.coupleLabel}
            </span>
          </div>
          <CulturalHeaderControls
            locale={locale}
            mode={mode}
            onToggleLocale={setLocale}
            onToggleMode={toggleMode}
          />
        </header>

        {/* Chapter Deck Navigation Pill Strip */}
        <nav
          aria-label="Invitation chapters"
          className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] p-1.5 shadow-sm"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = chapter === tab.id;
            const activeClass = active
              ? 'bg-[var(--c-accent)] text-[var(--c-accent-ink)] shadow-sm'
              : 'opacity-75 hover:opacity-100';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setChapter(tab.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-sans text-[11px] font-semibold tracking-wider transition-all cursor-pointer ${activeClass}`}
              >
                <Icon className="text-[10px]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Animated Single-Stage Card Container */}
        <div className="flex-1 rounded-[2.25rem] border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-10 shadow-xl flex flex-col justify-center min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={chapter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              {chapter === 'cover' && (
                <ZemaCoverCard
                  config={config}
                  locale={locale}
                  dualDate={dualDate}
                  timeLeft={timeLeft}
                  googleCalUrl={googleCalUrl}
                  onGoRsvp={() => setChapter('rsvp')}
                />
              )}

              {chapter === 'schedule' && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h2 className="text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
                      {pack.eventsTitle[locale]}
                    </h2>
                    <ZemaCadenceLines className="w-48 h-6 mx-auto text-[var(--c-gold)] mt-2" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pack.subEvents.map((ev) => (
                      <div
                        key={ev.id}
                        className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-5 space-y-1.5"
                      >
                        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                          {ev.timeDisplay[locale]}
                        </p>
                        <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                          {ev.title[locale]}
                        </h3>
                        <p className="font-sans text-xs font-medium opacity-85">{ev.venueName[locale]}</p>
                        <p className="font-sans text-xs opacity-70">{ev.etiquetteNote[locale]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {chapter === 'gallery' && (
                <div className="space-y-6">
                  <h2 className="text-4xl text-center" style={{ fontFamily: 'var(--font-display)' }}>
                    {config.gallery.heading}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {config.gallery.items.map((item) => (
                      <figure
                        key={item.src}
                        className="rounded-2xl overflow-hidden border border-[var(--c-border)] bg-[var(--c-surface-alt)]"
                      >
                        <div className="aspect-[3/4] overflow-hidden">
                          <img
                            src={item.src}
                            alt={item.caption || item.date}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <figcaption className="p-3 text-center">
                          <p className="font-sans text-xs font-semibold">{item.caption}</p>
                          <p className="font-sans text-[10px] uppercase tracking-wider opacity-65 mt-0.5">{item.date}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {chapter === 'location' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
                        {config.eventsSection.map.venueName}
                      </h2>
                      <p className="font-sans text-xs opacity-75">{config.eventsSection.map.address}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cal && (
                        <button
                          type="button"
                          onClick={() => downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          <FaDownload className="text-[var(--c-gold)]" />
                          <span>.ICS</span>
                        </button>
                      )}
                      <a
                        href={config.eventsSection.map.directionsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]"
                      >
                        <FaMapMarkerAlt />
                        <span>{tr(locale, 'Directions', 'አቅጣጫ')}</span>
                      </a>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[var(--c-border)] overflow-hidden h-[320px]">
                    <iframe
                      title={`${config.eventsSection.map.venueName} Map`}
                      src={config.eventsSection.map.embedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0, filter: theme.mapFilter }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              )}

              {chapter === 'rsvp' && (
                <SmartRsvpSection
                  pack={pack}
                  locale={locale}
                  coupleLabel={config.coupleLabel}
                  compact
                />
              )}

              {chapter === 'gifts' && (
                <ZemaGiftsCard
                  gifts={pack.gifts}
                  locale={locale}
                  copiedId={copiedId}
                  onCopy={handleCopy}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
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
