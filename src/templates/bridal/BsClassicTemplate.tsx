import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import {
  ChampagneGlassCrest,
  FloralSprigDivider,
} from '../../components/bridal/BridalMotifs';
import BridalRsvpAndGames from '../../components/bridal/BridalRsvpAndGames';
import Footer from '../../components/Footer';
import { BS_CLASSIC_DATA } from '../../config/bridalShowerTemplates';
import { useLocale } from '../../context/useLocale';
import { useColorMode } from '../../context/useColorMode';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../../utils/calendar';
import {
  formatDualDateLabel,
  getCountdownParts,
  toSafeSlug,
  tr,
} from '../../utils/ethiopianCalendar';
import type { InvitationConfig, ThemeConfig } from '../../types/invitation';

interface BsTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Blush & Champagne Bridal Shower Template
export default function BsClassicTemplate({ config, theme }: BsTemplateProps) {
  const data = BS_CLASSIC_DATA;
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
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
  const googleCalUrl = useMemo(() => (cal ? buildGoogleCalendarUrl(cal) : '#'), [cal]);

  return (
    <div
      className="cultural-theme-bs-classic min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <ChampagneGlassCrest className="w-7 h-7 text-[var(--c-gold)] shrink-0" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] truncate">
              {data.eyebrowLabel[locale]}
            </span>
          </div>
          <CulturalHeaderControls locale={locale} mode={mode} onToggleLocale={setLocale} onToggleMode={toggleMode} />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-12">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-5"
        >
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--c-gold)]">
            {data.tagline[locale]}
          </p>
          <div className="relative mx-auto w-56 sm:w-64 aspect-[3/4] rounded-t-full border-2 border-[var(--c-gold)]/55 p-2 bg-[var(--c-surface)] shadow-xl">
            <img
              src={config.backgroundImage}
              alt={config.coupleLabel}
              className="w-full h-full object-cover object-top rounded-t-full"
            />
          </div>
          <h1 className="text-5xl sm:text-6xl leading-none" style={{ fontFamily: 'var(--font-display)' }}>
            {config.hero.signature}
          </h1>
          <FloralSprigDivider className="w-48 h-6 mx-auto text-[var(--c-gold)]" />
          <p className="max-w-xl mx-auto font-sans text-sm sm:text-base leading-relaxed opacity-85">
            {data.heroMessage[locale]}
          </p>
          <p className="font-sans text-xs italic opacity-75">{data.hostNote[locale]}</p>
          <p className="font-sans text-xs font-semibold opacity-75">
            {dualDate.ethiopian} • {dualDate.gregorian}
          </p>
          {cal && (
            <div className="flex flex-wrap justify-center gap-2.5 pt-2">
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--c-accent-ink)]"
              >
                <FaCalendarPlus />
                <span>{tr(locale, 'Google Calendar', 'Google ካሌንደር')}</span>
              </a>
              <button
                type="button"
                onClick={() => downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                <FaDownload className="text-[var(--c-gold)]" />
                <span>.ICS</span>
              </button>
            </div>
          )}
        </motion.section>

        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-6 grid grid-cols-4 gap-2 text-center">
          {[
            { label: tr(locale, 'Days', 'ቀን'), val: timeLeft.days },
            { label: tr(locale, 'Hours', 'ሰዓት'), val: timeLeft.hours },
            { label: tr(locale, 'Mins', 'ደቂቃ'), val: timeLeft.minutes },
            { label: tr(locale, 'Secs', 'ሰከንድ'), val: timeLeft.seconds },
          ].map((u) => (
            <div key={u.label}>
              <div className="text-3xl sm:text-4xl text-[var(--c-accent)]" style={{ fontFamily: 'var(--font-display)' }}>
                {String(u.val).padStart(2, '0')}
              </div>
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

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 space-y-3">
            {data.events.map((ev) => (
              <div key={ev.id} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-1">
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">{ev.timeDisplay[locale]}</p>
                <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{ev.title[locale]}</h3>
                <p className="font-sans text-xs font-medium">{ev.venue[locale]}</p>
                <p className="font-sans text-xs opacity-70">{ev.note[locale]}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-7 rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)] flex flex-col min-h-[260px]">
            <iframe
              title={`${config.eventsSection.map.venueName} Map`}
              src={config.eventsSection.map.embedUrl}
              loading="lazy"
              className="flex-1 w-full min-h-[210px] border-0"
              style={{ filter: theme.mapFilter }}
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="px-4 py-3 flex items-center justify-between gap-2 border-t border-[var(--c-border)]">
              <span className="font-sans text-xs font-semibold truncate">{config.eventsSection.map.venueName}</span>
              <a
                href={config.eventsSection.map.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]"
              >
                <FaMapMarkerAlt />
                <span>{tr(locale, 'Directions', 'አቅጣጫ')}</span>
              </a>
            </div>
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
