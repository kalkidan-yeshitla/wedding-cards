import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaMapMarkerAlt } from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import BridalRsvpAndGames from '../../components/bridal/BridalRsvpAndGames';
import Footer from '../../components/Footer';
import { BS_EDITORIAL_DATA } from '../../config/bridalShowerTemplates';
import { useLocale } from '../../context/useLocale';
import { useColorMode } from '../../context/useColorMode';
import { buildGoogleCalendarUrl } from '../../utils/calendar';
import { formatDualDateLabel, getCountdownParts, tr } from '../../utils/ethiopianCalendar';
import type { InvitationConfig, ThemeConfig } from '../../types/invitation';

interface BsEditorialProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Brunch & Linen Editorial Bridal Shower Template
export default function BsEditorialTemplate({ config, theme }: BsEditorialProps) {
  const data = BS_EDITORIAL_DATA;
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [timeLeft, setTimeLeft] = useState(() => getCountdownParts(config.countdown.targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getCountdownParts(config.countdown.targetDate)), 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetDate]);

  const dualDate = useMemo(() => formatDualDateLabel(config.countdown.targetDate, locale), [config.countdown.targetDate, locale]);
  const googleCalUrl = useMemo(() => (config.calendarEvent ? buildGoogleCalendarUrl(config.calendarEvent) : '#'), [config.calendarEvent]);

  return (
    <div
      className="cultural-theme-bs-editorial min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--c-accent)]">
            {data.eyebrowLabel[locale]}
          </span>
          <CulturalHeaderControls locale={locale} mode={mode} onToggleLocale={setLocale} onToggleMode={toggleMode} />
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--c-border)] max-w-6xl mx-auto">
        <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[520px] bg-[var(--c-surface-alt)]">
          <img src={config.backgroundImage} alt={config.coupleLabel} className="w-full h-full object-cover object-top" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 p-7 sm:p-12 flex flex-col justify-between gap-6 bg-[var(--c-surface)]"
        >
          <div className="space-y-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--c-gold)]">{data.tagline[locale]}</p>
            <h1 className="text-5xl sm:text-6xl leading-[1.02]" style={{ fontFamily: 'var(--font-display)' }}>
              {config.hero.signature}
            </h1>
            <p className="font-sans text-sm leading-relaxed opacity-85 max-w-lg">{data.heroMessage[locale]}</p>
            <p className="font-sans text-xs italic opacity-70">{data.hostNote[locale]}</p>
          </div>
          <div className="space-y-4 border-t border-[var(--c-border)] pt-5">
            <p className="font-sans text-xs font-semibold">{dualDate.ethiopian} • {dualDate.gregorian}</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[var(--c-accent)]">
                {String(timeLeft.days).padStart(2, '0')}d : {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m
              </span>
              {config.calendarEvent && (
                <a href={googleCalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-[var(--c-accent)] text-[var(--c-accent-ink)] px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em]">
                  <FaCalendarPlus />
                  <span>{tr(locale, 'Add to Calendar', 'ካሌንደር')}</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-12 space-y-12">
        <section className="grid grid-cols-1 md:grid-cols-3 border border-[var(--c-border)] divide-y md:divide-y-0 md:divide-x divide-[var(--c-border)] bg-[var(--c-surface)]">
          {data.highlights.map((h) => (
            <div key={h.title.en} className="p-6 space-y-1.5">
              <h2 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{h.title[locale]}</h2>
              <p className="font-sans text-xs opacity-80 leading-relaxed">{h.description[locale]}</p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.events.map((ev) => (
            <div key={ev.id} className="border border-[var(--c-border)] bg-[var(--c-surface)] p-6 space-y-1.5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">{ev.timeDisplay[locale]}</p>
              <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{ev.title[locale]}</h3>
              <p className="font-sans text-xs font-medium">{ev.venue[locale]}</p>
              <p className="font-sans text-xs opacity-70">{ev.note[locale]}</p>
            </div>
          ))}
        </section>

        <section className="border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)]">
          <iframe
            title={`${config.eventsSection.map.venueName} Map`}
            src={config.eventsSection.map.embedUrl}
            loading="lazy"
            className="w-full h-[240px] border-0"
            style={{ filter: theme.mapFilter }}
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="px-5 py-3 flex items-center justify-between gap-2 border-t border-[var(--c-border)]">
            <span className="font-sans text-xs font-semibold">{config.eventsSection.map.venueName}</span>
            <a href={config.eventsSection.map.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 bg-[var(--c-accent)] text-[var(--c-accent-ink)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider">
              <FaMapMarkerAlt />
              <span>{tr(locale, 'Map', 'ካርታ')}</span>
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
