import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  FaCalendarPlus,
  FaClock,
  FaDownload,
  FaMapMarkerAlt,
  FaTshirt,
} from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import {
  DiplomaDivider,
  GradCapCrest,
} from '../../components/graduation/GraduationMotifs';
import Footer from '../../components/Footer';
import { GRAD_ESSENTIAL_DATA } from '../../config/graduationTemplates';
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

interface GradEssentialTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Essential Digital Graduation Card (Quick-Share Package)
export default function GradEssentialTemplate({
  config,
  theme,
}: GradEssentialTemplateProps) {
  const data = GRAD_ESSENTIAL_DATA;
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

  const countdownUnits = [
    { label: tr(locale, 'Days', 'ቀን'), value: timeLeft.days },
    { label: tr(locale, 'Hours', 'ሰዓት'), value: timeLeft.hours },
    { label: tr(locale, 'Mins', 'ደቂቃ'), value: timeLeft.minutes },
    { label: tr(locale, 'Secs', 'ሰከንድ'), value: timeLeft.seconds },
  ];

  return (
    <div
      className="cultural-theme-grad-essential min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <GradCapCrest className="w-6 h-6 text-[var(--c-gold)] shrink-0" />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] truncate">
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

      <main className="max-w-4xl mx-auto px-5 sm:px-6 py-10 sm:py-14 space-y-10">
        {/* Clean Essential Card Hero */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12"
        >
          <div className="md:col-span-5 relative min-h-[320px] md:min-h-[420px] bg-[var(--c-surface-alt)]">
            <img
              src={config.backgroundImage}
              alt={config.coupleLabel}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-center gap-4">
            <span className="inline-flex w-fit rounded-full bg-[var(--c-gold)]/16 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
              {data.classLabel[locale]}
            </span>
            <h1
              className="text-4xl sm:text-5xl leading-[1.06]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {config.hero.signature}
            </h1>
            <p className="font-sans text-sm font-semibold text-[var(--c-accent)]">
              {data.degree[locale]} • {data.university[locale]}
            </p>
            <DiplomaDivider className="w-40 h-5 text-[var(--c-gold)]" />
            <p className="font-sans text-sm leading-relaxed opacity-85">
              {data.heroMessage[locale]}
            </p>
            <p className="font-sans text-xs font-semibold opacity-75">
              {dualDate.ethiopian} • {dualDate.gregorian}
            </p>

            {cal && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={googleCalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--c-accent-ink)]"
                >
                  <FaCalendarPlus className="text-xs" />
                  <span>{tr(locale, 'Save Date', 'ቀኑን ያዝ')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer hover:border-[var(--c-gold)]"
                >
                  <FaDownload className="text-[var(--c-gold)] text-xs" />
                  <span>.ICS</span>
                </button>
              </div>
            )}
          </div>
        </motion.section>

        {/* Minimal Countdown Row */}
        <section
          aria-label={tr(locale, 'Countdown timer', 'ቆጣሪ')}
          className="grid grid-cols-4 gap-2 sm:gap-4 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-6 text-center"
        >
          {countdownUnits.map((unit) => (
            <div key={unit.label}>
              <div
                className="text-3xl sm:text-4xl text-[var(--c-accent)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="font-sans text-[9px] uppercase tracking-[0.2em] opacity-65 mt-1">
                {unit.label}
              </div>
            </div>
          ))}
        </section>

        {/* Essential Schedule & Dress Code */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.events.map((ev) => (
            <div
              key={ev.id}
              className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-1.5"
            >
              <p className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                <FaClock className="text-[10px]" />
                {ev.timeDisplay[locale]}
              </p>
              <h2
                className="text-2xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {ev.title[locale]}
              </h2>
              <p className="font-sans text-xs font-medium">{ev.venue[locale]}</p>
              <p className="font-sans text-xs opacity-70">{ev.note[locale]}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-5 py-4 flex items-center gap-3">
          <FaTshirt className="text-[var(--c-gold)] shrink-0" />
          <p className="font-sans text-xs sm:text-sm">
            <span className="font-semibold mr-2">
              {tr(locale, 'Dress Code:', 'የአለባበስ ምክር:')}
            </span>
            <span className="opacity-85">{data.dressHint[locale]}</span>
          </p>
        </section>

        {/* Compact Interactive Venue Map */}
        <section className="rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)]">
          <div className="h-[240px] sm:h-[280px] w-full">
            <iframe
              title={`${config.eventsSection.map.venueName} Map`}
              src={config.eventsSection.map.embedUrl}
              loading="lazy"
              className="w-full h-full border-0 transition-all duration-500"
              style={{ filter: theme.mapFilter }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--c-border)]">
            <div>
              <p className="font-sans text-xs font-semibold">
                {config.eventsSection.map.venueName}
              </p>
              <p className="font-sans text-[11px] opacity-70">
                {config.eventsSection.map.address}
              </p>
            </div>
            <a
              href={config.eventsSection.map.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)]"
            >
              <FaMapMarkerAlt />
              <span>{tr(locale, 'Open Map', 'ካርታ ክፈት')}</span>
            </a>
          </div>
        </section>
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
