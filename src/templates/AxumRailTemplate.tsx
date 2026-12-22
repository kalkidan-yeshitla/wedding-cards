import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import CulturalHeaderControls from '../components/CulturalHeaderControls';
import { AxumSteleMotif, TiletBorder } from '../components/EthiopianMotifs';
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

interface AxumRailTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Axum Left Sticky Sidebar Component
function AxumSidebar({
  config,
  locale,
  mode,
  dualDate,
  timeLeft,
  onSetLocale,
  onToggleMode,
}: {
  config: InvitationConfig;
  locale: 'en' | 'am';
  mode: 'light' | 'dark';
  dualDate: { ethiopian: string; gregorian: string };
  timeLeft: { days: number; hours: number; minutes: number; seconds: number };
  onSetLocale: (next: 'en' | 'am') => void;
  onToggleMode: () => void;
}) {
  return (
    <aside className="lg:w-[38%] xl:w-[36%] lg:sticky lg:top-0 lg:h-screen border-b lg:border-b-0 lg:border-r border-[var(--c-border)] bg-[var(--c-surface)] flex flex-col justify-between p-6 sm:p-8 lg:p-10 gap-6">
      <div className="flex items-center justify-between gap-2">
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
          {config.hero.eyebrow}
        </span>
        <CulturalHeaderControls
          locale={locale}
          mode={mode}
          onToggleLocale={onSetLocale}
          onToggleMode={onToggleMode}
        />
      </div>

      <div className="space-y-5 my-auto">
        <div className="flex items-center gap-4">
          <AxumSteleMotif className="w-10 h-20 text-[var(--c-accent)] shrink-0" />
          <div className="w-24 sm:w-28 aspect-[3/4] rounded-2xl overflow-hidden border border-[var(--c-border)] shadow-md shrink-0">
            <img
              src={config.backgroundImage}
              alt={config.coupleLabel}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[var(--c-gold)] mb-1">
              {config.monogram}
            </p>
            <h1
              className="text-3xl sm:text-4xl leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {config.hero.signature}
            </h1>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-3 space-y-0.5">
          <p className="font-sans text-xs font-semibold text-[var(--c-accent)]">
            {dualDate.ethiopian}
          </p>
          <p className="font-sans text-[11px] opacity-75">{dualDate.gregorian}</p>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: tr(locale, 'D', 'ቀን'), val: timeLeft.days },
            { label: tr(locale, 'H', 'ሰ'), val: timeLeft.hours },
            { label: tr(locale, 'M', 'ደ'), val: timeLeft.minutes },
            { label: tr(locale, 'S', 'ሰከ'), val: timeLeft.seconds },
          ].map((u) => (
            <div
              key={u.label}
              className="rounded-xl border border-[var(--c-border)] py-2.5 px-1"
            >
              <div
                className="text-xl text-[var(--c-accent)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {String(u.val).padStart(2, '0')}
              </div>
              <div className="font-sans text-[9px] uppercase tracking-widest opacity-65">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <nav className="flex flex-wrap gap-x-5 gap-y-2 pt-4 border-t border-[var(--c-border)] font-sans text-[10px] font-semibold uppercase tracking-[0.22em] opacity-80">
        <a href="#axum-story" className="hover:text-[var(--c-accent)] transition-colors">
          {tr(locale, 'Story', 'ታሪክ')}
        </a>
        <a href="#axum-schedule" className="hover:text-[var(--c-accent)] transition-colors">
          {tr(locale, 'Schedule', 'መርሐ ግብር')}
        </a>
        <a href="#axum-venue" className="hover:text-[var(--c-accent)] transition-colors">
          {tr(locale, 'Venue', 'ቦታ')}
        </a>
        <a href="#axum-rsvp" className="hover:text-[var(--c-accent)] transition-colors">
          RSVP
        </a>
      </nav>
    </aside>
  );
}
// #endregion

// #region Axum Sandstone Rail Template (Architectural Split-Rail Layout)
/**
 * Distinct architectural 2-column layout with a fixed left portrait/monument
 * rail and a calm scrollable journal on the right.
 */
export default function AxumRailTemplate({
  config,
  theme,
}: AxumRailTemplateProps) {
  const pack = getCopyPack(config.id);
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
      className="cultural-theme-axum min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <div className="flex flex-col lg:flex-row min-h-screen">
        <AxumSidebar
          config={config}
          locale={locale}
          mode={mode}
          dualDate={dualDate}
          timeLeft={timeLeft}
          onSetLocale={setLocale}
          onToggleMode={toggleMode}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <main className="flex-1 px-6 sm:px-10 lg:px-14 py-12 space-y-16 max-w-3xl">
            {/* Journal Opening Letter */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-5"
            >
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
                {tr(locale, 'Welcome Note', 'የእንኳን ደህና መጡ መልዕክት')}
              </p>
              <h2
                className="text-4xl sm:text-5xl leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {config.hero.message}
              </h2>
              <p className="font-sans text-sm leading-relaxed opacity-80">
                {pack.heroMessage[locale]}
              </p>
              {cal && (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)]"
                  >
                    <FaCalendarPlus className="text-xs" />
                    <span>{tr(locale, 'Google Calendar', 'Google ካሌንደር')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] hover:border-[var(--c-gold)] cursor-pointer"
                  >
                    <FaDownload className="text-xs text-[var(--c-gold)]" />
                    <span>.ICS</span>
                  </button>
                </div>
              )}
            </motion.section>

            <TiletBorder accentClass="text-[var(--c-accent)] opacity-55" />

            {/* Story Timeline */}
            <section id="axum-story" className="space-y-6 scroll-mt-10">
              <h3
                className="text-3xl sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {tr(locale, 'Our Story', 'ታሪካችን')}
              </h3>
              <div className="border-l-2 border-[var(--c-accent)]/40 pl-6 space-y-8">
                {pack.story.map((entry) => (
                  <article key={entry.year} className="relative space-y-2">
                    <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--c-accent)] ring-4 ring-[var(--c-bg)]" />
                    <p className="font-sans text-[11px] font-bold tracking-[0.2em] text-[var(--c-gold)]">
                      {entry.year}
                    </p>
                    <h4
                      className="text-2xl"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {entry.title[locale]}
                    </h4>
                    <p className="font-sans text-sm leading-relaxed opacity-80">
                      {entry.description[locale]}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Schedule & Dress Code */}
            <section id="axum-schedule" className="space-y-6 scroll-mt-10">
              <h3
                className="text-3xl sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {pack.eventsTitle[locale]}
              </h3>
              <div className="divide-y divide-[var(--c-border)] border-y border-[var(--c-border)]">
                {pack.subEvents.slice(0, 3).map((ev) => (
                  <div
                    key={ev.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <div>
                      <h4
                        className="text-2xl"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {ev.title[locale]}
                      </h4>
                      <p className="font-sans text-xs opacity-75">
                        {ev.venueName[locale]} — {ev.address[locale]}
                      </p>
                    </div>
                    <span className="font-sans text-xs font-semibold text-[var(--c-accent)] shrink-0">
                      {ev.timeDisplay[locale]}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
                    {pack.dressCodeTitle[locale]}
                  </p>
                  <p className="font-sans text-xs opacity-75 mt-1">
                    {pack.dressCodeSubtitle[locale]}
                  </p>
                </div>
                <div className="flex gap-2">
                  {pack.dressSwatches.map((sw) => (
                    <span
                      key={sw.name.en}
                      title={sw.name[locale]}
                      className="w-8 h-8 rounded-full border border-current/20"
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Venue & Adaptive Map */}
            <section id="axum-venue" className="space-y-4 scroll-mt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3
                    className="text-3xl sm:text-4xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {config.eventsSection.map.venueName}
                  </h3>
                  <p className="font-sans text-xs opacity-75 mt-1">
                    {config.eventsSection.map.address}
                  </p>
                </div>
                <a
                  href={config.eventsSection.map.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-accent)] px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent)] hover:bg-[var(--c-accent)] hover:text-[var(--c-accent-ink)] transition-colors"
                >
                  <FaMapMarkerAlt className="text-[10px]" />
                  <span>{tr(locale, 'Open Map', 'ካርታ ክፈት')}</span>
                </a>
              </div>
              <div className="rounded-3xl border border-[var(--c-border)] overflow-hidden h-[280px] sm:h-[320px] bg-[var(--c-surface)]">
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

            {/* Smart RSVP */}
            <section id="axum-rsvp" className="space-y-4 scroll-mt-10">
              <h3
                className="text-3xl sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {pack.rsvpTitle[locale]}
              </h3>
              <SmartRsvpSection
                pack={pack}
                locale={locale}
                coupleLabel={config.coupleLabel}
                compact
              />
            </section>
          </main>

          <Footer
            message={config.footer.message}
            tagline={config.footer.tagline}
            brandName={config.footer.brandName}
            brandUrl={config.footer.brandUrl}
          />
        </div>
      </div>
    </div>
  );
}
// #endregion
