import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaCheck, FaCopy, FaMapMarkerAlt } from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import { TiletBorder } from '../../components/EthiopianMotifs';
import { AterWefBirdMotif } from '../../components/bridal/BridalMotifs';
import BridalRsvpAndGames from '../../components/bridal/BridalRsvpAndGames';
import Footer from '../../components/Footer';
import { BS_HABESHA_DATA } from '../../config/bridalShowerTemplates';
import { useLocale } from '../../context/useLocale';
import { useColorMode } from '../../context/useColorMode';
import { buildGoogleCalendarUrl } from '../../utils/calendar';
import { formatDualDateLabel, getCountdownParts, tr } from '../../utils/ethiopianCalendar';
import type { InvitationConfig, ThemeConfig } from '../../types/invitation';

interface BsHabeshaProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region ብራይዳል ሻወር Cultural Bridal Shower Template
export default function BsHabeshaTemplate({ config, theme }: BsHabeshaProps) {
  const data = BS_HABESHA_DATA;
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => getCountdownParts(config.countdown.targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getCountdownParts(config.countdown.targetDate)), 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetDate]);

  const dualDate = useMemo(() => formatDualDateLabel(config.countdown.targetDate, locale), [config.countdown.targetDate, locale]);
  const googleCalUrl = useMemo(() => (config.calendarEvent ? buildGoogleCalendarUrl(config.calendarEvent) : '#'), [config.calendarEvent]);

  const handleCopyGift = async () => {
    try {
      await navigator.clipboard.writeText(data.giftValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <div
      className="cultural-theme-bs-habesha min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <AterWefBirdMotif className="w-7 h-7 text-[var(--c-gold)] shrink-0" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] truncate">
              {data.eyebrowLabel[locale]}
            </span>
          </div>
          <CulturalHeaderControls locale={locale} mode={mode} onToggleLocale={setLocale} onToggleMode={toggleMode} />
        </div>
      </header>

      <TiletBorder accentClass="text-[var(--c-accent)]" className="border-b border-[var(--c-border)] py-1.5" />

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-12 space-y-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-4"
          >
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)]">
              {data.tagline[locale]}
            </p>
            <h1 className="text-4xl sm:text-6xl leading-[1.04]" style={{ fontFamily: 'var(--font-display)' }}>
              {config.hero.signature}
            </h1>
            <p className="font-sans text-sm leading-relaxed opacity-85 max-w-xl">{data.heroMessage[locale]}</p>
            <p className="font-sans text-xs italic opacity-75">{data.hostNote[locale]}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg pt-1">
              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">{tr(locale, 'Ethiopian Calendar', 'የኢትዮጵያ ቀን')}</p>
                <p className="font-sans text-xs font-semibold mt-1">{dualDate.ethiopian}</p>
              </div>
              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">{tr(locale, 'Gregorian Calendar', 'የአውሮፓውያን ቀን')}</p>
                <p className="font-sans text-xs font-semibold mt-1">{dualDate.gregorian}</p>
              </div>
            </div>

            {config.calendarEvent && (
              <a href={googleCalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--c-accent-ink)]">
                <FaCalendarPlus />
                <span>{tr(locale, 'Save Date', 'ቀኑን ያዝ')}</span>
              </a>
            )}
          </motion.div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm aspect-[3/4] rounded-[2rem] border-2 border-[var(--c-gold)]/55 p-2 bg-[var(--c-surface)] shadow-xl">
              <img src={config.backgroundImage} alt={config.coupleLabel} className="w-full h-full object-cover object-top rounded-[1.5rem]" />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-6 grid grid-cols-4 gap-2 text-center">
          {[
            { label: tr(locale, 'Days', 'ቀን'), val: timeLeft.days },
            { label: tr(locale, 'Hours', 'ሰዓት'), val: timeLeft.hours },
            { label: tr(locale, 'Mins', 'ደቂቃ'), val: timeLeft.minutes },
            { label: tr(locale, 'Secs', 'ሰከንድ'), val: timeLeft.seconds },
          ].map((u) => (
            <div key={u.label}>
              <div className="text-3xl sm:text-4xl text-[var(--c-accent)]" style={{ fontFamily: 'var(--font-display)' }}>{String(u.val).padStart(2, '0')}</div>
              <div className="font-sans text-[9px] uppercase tracking-[0.2em] opacity-65 mt-1">{u.label}</div>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.highlights.map((h) => (
            <div key={h.title.en} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-1.5">
              <h2 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{h.title[locale]}</h2>
              <p className="font-sans text-xs opacity-80 leading-relaxed">{h.description[locale]}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">{data.giftLabel[locale]}</p>
            <p className="font-sans text-sm font-semibold mt-0.5">{data.giftAccountName}</p>
            <p className="font-mono text-xs opacity-80 mt-0.5">{data.giftValue}</p>
          </div>
          <button
            type="button"
            onClick={handleCopyGift}
            className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)] cursor-pointer"
          >
            {copied ? <FaCheck /> : <FaCopy />}
            <span>{copied ? tr(locale, 'Copied', 'ተቀድቷል') : tr(locale, 'Copy Number', 'ቁጥሩን ቅዳ')}</span>
          </button>
        </section>

        <section className="rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)]">
          <iframe
            title={`${config.eventsSection.map.venueName} Map`}
            src={config.eventsSection.map.embedUrl}
            loading="lazy"
            className="w-full h-[250px] border-0"
            style={{ filter: theme.mapFilter }}
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="px-5 py-3 flex items-center justify-between gap-2 border-t border-[var(--c-border)]">
            <span className="font-sans text-xs font-semibold">{config.eventsSection.map.venueName}</span>
            <a href={config.eventsSection.map.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]">
              <FaMapMarkerAlt />
              <span>{tr(locale, 'Open Map', 'ካርታ ክፈት')}</span>
            </a>
          </div>
        </section>

        <BridalRsvpAndGames data={data} locale={locale} brideName={config.coupleLabel} />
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
