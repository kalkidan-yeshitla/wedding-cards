import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaClock, FaDownload, FaMapMarkerAlt, FaTshirt } from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import { FloralSprigDivider } from '../../components/bridal/BridalMotifs';
import Footer from '../../components/Footer';
import { BS_ESSENTIAL_DATA } from '../../config/bridalShowerTemplates';
import { useLocale } from '../../context/useLocale';
import { useColorMode } from '../../context/useColorMode';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../../utils/calendar';
import { formatDualDateLabel, getCountdownParts, toSafeSlug, tr } from '../../utils/ethiopianCalendar';
import type { InvitationConfig, ThemeConfig } from '../../types/invitation';

interface BsEssentialProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Bridal Tea Essential Digital Card
export default function BsEssentialTemplate({ config, theme }: BsEssentialProps) {
  const data = BS_ESSENTIAL_DATA;
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [timeLeft, setTimeLeft] = useState(() => getCountdownParts(config.countdown.targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getCountdownParts(config.countdown.targetDate)), 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetDate]);

  const dualDate = useMemo(() => formatDualDateLabel(config.countdown.targetDate, locale), [config.countdown.targetDate, locale]);
  const cal = config.calendarEvent;
  const googleCalUrl = useMemo(() => (cal ? buildGoogleCalendarUrl(cal) : '#'), [cal]);

  return (
    <div
      className="cultural-theme-bs-essential min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] truncate">
            {data.eyebrowLabel[locale]}
          </span>
          <CulturalHeaderControls locale={locale} mode={mode} onToggleLocale={setLocale} onToggleMode={toggleMode} />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 sm:px-6 py-10 sm:py-14 space-y-10">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12"
        >
          <div className="md:col-span-5 relative min-h-[320px] bg-[var(--c-surface-alt)]">
            <img src={config.backgroundImage} alt={config.coupleLabel} className="w-full h-full object-cover object-top" />
          </div>
          <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-center gap-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)]">{data.tagline[locale]}</p>
            <h1 className="text-4xl sm:text-5xl leading-[1.06]" style={{ fontFamily: 'var(--font-display)' }}>
              {config.hero.signature}
            </h1>
            <FloralSprigDivider className="w-36 h-5 text-[var(--c-gold)]" />
            <p className="font-sans text-sm leading-relaxed opacity-85">{data.heroMessage[locale]}</p>
            <p className="font-sans text-xs font-semibold opacity-75">{dualDate.ethiopian} • {dualDate.gregorian}</p>
            {cal && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a href={googleCalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--c-accent-ink)]">
                  <FaCalendarPlus className="text-xs" />
                  <span>{tr(locale, 'Save Date', 'ቀኑን ያዝ')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer"
                >
                  <FaDownload className="text-[var(--c-gold)] text-xs" />
                  <span>.ICS</span>
                </button>
              </div>
            )}
          </div>
        </motion.section>

        <section className="grid grid-cols-4 gap-2 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-6 text-center">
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

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.events.map((ev) => (
            <div key={ev.id} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 space-y-1">
              <p className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                <FaClock className="text-[10px]" />
                {ev.timeDisplay[locale]}
              </p>
              <h2 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{ev.title[locale]}</h2>
              <p className="font-sans text-xs font-medium">{ev.venue[locale]}</p>
              <p className="font-sans text-xs opacity-70">{ev.note[locale]}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-5 py-4 flex items-center gap-3">
          <FaTshirt className="text-[var(--c-gold)] shrink-0" />
          <p className="font-sans text-xs sm:text-sm">
            <span className="font-semibold mr-2">{tr(locale, 'Dress Code:', 'አለባበስ:')}</span>
            <span className="opacity-85">{data.dressHint[locale]}</span>
          </p>
        </section>

        <section className="rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)]">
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
            <a href={config.eventsSection.map.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]">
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
