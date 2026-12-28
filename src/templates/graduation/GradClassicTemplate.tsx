import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import {
  DiplomaDivider,
  GradCapCrest,
} from '../../components/graduation/GraduationMotifs';
import GradRsvpAndWishes from '../../components/graduation/GradRsvpAndWishes';
import Footer from '../../components/Footer';
import { GRAD_CLASSIC_DATA } from '../../config/graduationTemplates';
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

interface GradTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Cap & Gold Honors Graduation Template
export default function GradClassicTemplate({ config, theme }: GradTemplateProps) {
  const data = GRAD_CLASSIC_DATA;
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
      className="cultural-theme-grad-classic min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <GradCapCrest className="w-7 h-7 text-[var(--c-gold)] shrink-0" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] truncate">
              {data.classLabel[locale]}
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

      <main className="max-w-4xl mx-auto px-5 sm:px-6 py-12 sm:py-16 space-y-14">
        {/* Centered Honors Crest Hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="text-center space-y-5"
        >
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--c-gold)]">
            {data.university[locale]}
          </p>

          <div className="relative mx-auto w-56 sm:w-64 aspect-[3/4] p-2 rounded-full border-2 border-[var(--c-gold)]/65 bg-[var(--c-surface)] shadow-2xl">
            <img
              src={config.backgroundImage}
              alt={config.coupleLabel}
              className="w-full h-full object-cover object-top rounded-full"
            />
          </div>

          <span className="inline-block rounded-full border border-[var(--c-gold)]/45 bg-[var(--c-gold)]/12 px-4 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
            {data.honorsTag[locale]}
          </span>

          <h1
            className="text-5xl sm:text-7xl leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {config.hero.signature}
          </h1>
          <p className="font-sans text-sm font-semibold text-[var(--c-accent)]">
            {data.degree[locale]}
          </p>
          <DiplomaDivider className="w-56 h-7 mx-auto text-[var(--c-gold)]" />
          <p className="max-w-xl mx-auto font-sans text-sm sm:text-base leading-relaxed opacity-85">
            {data.heroMessage[locale]}
          </p>
          <p className="font-sans text-xs font-semibold opacity-75">
            {dualDate.ethiopian} • {dualDate.gregorian}
          </p>
          {cal && (
            <div className="flex flex-wrap justify-center gap-2.5 pt-2">
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)]"
              >
                <FaCalendarPlus />
                <span>{tr(locale, 'Google Calendar', 'Google ካሌንደር')}</span>
              </a>
              <button
                type="button"
                onClick={() => downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
              >
                <FaDownload className="text-[var(--c-gold)]" />
                <span>.ICS</span>
              </button>
            </div>
          )}
        </motion.section>

        {/* Gold Countdown Strip */}
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-6 grid grid-cols-4 gap-2 text-center">
          {[
            { label: tr(locale, 'Days', 'ቀን'), val: timeLeft.days },
            { label: tr(locale, 'Hours', 'ሰዓት'), val: timeLeft.hours },
            { label: tr(locale, 'Mins', 'ደቂቃ'), val: timeLeft.minutes },
            { label: tr(locale, 'Secs', 'ሰከንድ'), val: timeLeft.seconds },
          ].map((u) => (
            <div key={u.label}>
              <div className="text-3xl sm:text-4xl text-[var(--c-gold)]" style={{ fontFamily: 'var(--font-display)' }}>
                {String(u.val).padStart(2, '0')}
              </div>
              <div className="font-sans text-[9px] uppercase tracking-[0.2em] opacity-65 mt-1">
                {u.label}
              </div>
            </div>
          ))}
        </section>

        {/* Milestones */}
        <section className="space-y-6">
          <h2 className="text-3xl sm:text-4xl text-center" style={{ fontFamily: 'var(--font-display)' }}>
            {tr(locale, 'Academic Milestones', 'የትምህርት ጉዞ ምዕራፎች')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.milestones.map((m) => (
              <div
                key={m.year}
                className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-2"
              >
                <p className="font-sans text-xs font-bold tracking-[0.2em] text-[var(--c-gold)]">{m.year}</p>
                <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{m.title[locale]}</h3>
                <p className="font-sans text-xs opacity-80 leading-relaxed">{m.description[locale]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule & Map */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 space-y-3">
            {data.events.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-1.5"
              >
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                  {ev.timeDisplay[locale]}
                </p>
                <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{ev.title[locale]}</h3>
                <p className="font-sans text-xs font-medium">{ev.venue[locale]}</p>
                <p className="font-sans text-xs opacity-70">{ev.note[locale]}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)] flex flex-col min-h-[280px]">
            <div className="flex-1 min-h-[220px]">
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
            <div className="px-4 py-3 flex items-center justify-between gap-2 border-t border-[var(--c-border)]">
              <span className="font-sans text-xs opacity-80 truncate">{config.eventsSection.map.venueName}</span>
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
