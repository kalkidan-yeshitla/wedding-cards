import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import GradRsvpAndWishes from '../../components/graduation/GradRsvpAndWishes';
import Footer from '../../components/Footer';
import { GRAD_EDITORIAL_DATA } from '../../config/graduationTemplates';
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

interface GradEditorialTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Class of 2027 Magazine Graduation Template
export default function GradEditorialTemplate({
  config,
  theme,
}: GradEditorialTemplateProps) {
  const data = GRAD_EDITORIAL_DATA;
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
  const googleCalUrl = useMemo(
    () => (cal ? buildGoogleCalendarUrl(cal) : '#'),
    [cal]
  );

  return (
    <div
      className="cultural-theme-grad-editorial min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--c-accent)]">
            {data.classLabel[locale]}
          </span>
          <CulturalHeaderControls
            locale={locale}
            mode={mode}
            onToggleLocale={setLocale}
            onToggleMode={toggleMode}
          />
        </div>
      </header>

      {/* Bold Split-Screen Magazine Cover */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--c-border)] max-w-6xl mx-auto">
        <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-[540px] overflow-hidden bg-[var(--c-surface-alt)]">
          <img
            src={config.backgroundImage}
            alt={config.coupleLabel}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-5 left-5 bg-[var(--c-bg)]/90 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--c-accent)]">
            {data.honorsTag[locale]}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="lg:col-span-7 p-7 sm:p-12 flex flex-col justify-between gap-8 bg-[var(--c-surface)]"
        >
          <div className="space-y-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--c-gold)]">
              {data.university[locale]}
            </p>
            <div
              className="text-7xl sm:text-8xl leading-none font-semibold text-[var(--c-accent)]/20 select-none"
              style={{ fontFamily: 'var(--font-display)' }}
              aria-hidden="true"
            >
              2027
            </div>
            <h1
              className="text-4xl sm:text-6xl leading-[1.02] -mt-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {config.hero.signature}
            </h1>
            <p className="font-sans text-sm font-semibold text-[var(--c-accent)]">
              {data.degree[locale]}
            </p>
            <p className="font-sans text-sm leading-relaxed opacity-80 max-w-lg">
              {data.heroMessage[locale]}
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--c-border)] pt-5">
            <p className="font-sans text-xs font-semibold">
              {dualDate.ethiopian} • {dualDate.gregorian}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {cal && (
                <>
                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)]"
                  >
                    <FaCalendarPlus />
                    <span>{tr(locale, 'Save Date', 'ቀኑን ያዝ')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)}
                    className="inline-flex items-center gap-2 border border-[var(--c-border)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
                  >
                    <FaDownload className="text-[var(--c-gold)]" />
                    <span>.ICS</span>
                  </button>
                </>
              )}
              <span className="font-sans text-xs opacity-70 ml-auto">
                {String(timeLeft.days).padStart(2, '0')}d : {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      <main className="max-w-6xl mx-auto px-5 sm:px-6 py-14 space-y-14">
        {/* 3-Column Journey Chapters */}
        <section className="space-y-6">
          <h2 className="text-3xl sm:text-5xl uppercase tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            {tr(locale, 'The Journey', 'የጉዞው ምዕራፎች')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.milestones.map((m, idx) => (
              <article key={m.year} className="border-t-2 border-[var(--c-accent)] pt-4 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-[11px] font-bold text-[var(--c-accent)]">0{idx + 1}</span>
                  <span className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{m.year}</span>
                </div>
                <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{m.title[locale]}</h3>
                <p className="font-sans text-sm opacity-80 leading-relaxed">{m.description[locale]}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Events & Map */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--c-border)] bg-[var(--c-surface)]">
          <div className="lg:col-span-5 divide-y divide-[var(--c-border)] border-b lg:border-b-0 lg:border-r border-[var(--c-border)]">
            {data.events.map((ev) => (
              <div key={ev.id} className="p-6 space-y-1.5">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--c-gold)]">
                  {ev.timeDisplay[locale]}
                </p>
                <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{ev.title[locale]}</h3>
                <p className="font-sans text-xs font-medium">{ev.venue[locale]}</p>
                <p className="font-sans text-xs opacity-70">{ev.note[locale]}</p>
              </div>
            ))}
            <div className="p-6">
              <a
                href={config.eventsSection.map.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--c-ink)] px-5 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] hover:bg-[var(--c-accent)] hover:border-[var(--c-accent)] hover:text-[var(--c-accent-ink)] transition-colors"
              >
                <FaMapMarkerAlt />
                <span>{tr(locale, 'Open Directions', 'አቅጣጫ ክፈት')}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[280px]">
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
        </section>

        <GradRsvpAndWishes data={data} locale={locale} graduateName={config.coupleLabel} />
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
