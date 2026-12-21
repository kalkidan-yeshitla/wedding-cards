import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';
import CulturalHeaderControls from '../components/CulturalHeaderControls';
import {
  LalibelaCrossMedallion,
  TiletBorder,
} from '../components/EthiopianMotifs';
import PostWeddingShowcase from '../components/cultural/PostWeddingShowcase';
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

interface LalibelaBroadsheetTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Triptych Courtyard Arch Hero
function CourtyardTriptych({
  items,
}: {
  items: { src: string; caption?: string; date: string }[];
}) {
  const heightClasses = ['aspect-[3/4] sm:mt-8', 'aspect-[3/4.3]', 'aspect-[3/4] sm:mt-8'];
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-3xl mx-auto items-end">
      {items.slice(0, 3).map((item, idx) => (
        <motion.figure
          key={item.src}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: idx * 0.1 }}
          className="space-y-2"
        >
          <div
            className={`${heightClasses[idx]} p-1.5 rounded-t-full border border-[var(--c-gold)]/55 bg-[var(--c-surface)] shadow-md`}
          >
            <img
              src={item.src}
              alt={item.caption || item.date}
              className="w-full h-full object-cover rounded-t-full"
            />
          </div>
          <figcaption className="text-center font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.18em] opacity-70">
            {item.caption || item.date}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
// #endregion

// #region Lalibela Courtyard Broadsheet Template (Triptych + Newspaper Grid)
/**
 * Distinct layered triptych-arch hero flowing into a crisp 2-column broadsheet
 * layout with hairline dividers and carved limestone terracotta tones.
 */
export default function LalibelaBroadsheetTemplate({
  config,
  theme,
}: LalibelaBroadsheetTemplateProps) {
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
      className="cultural-theme-lalibela min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      {/* Broadsheet Masthead Bar */}
      <header className="border-b-2 border-double border-[var(--c-border)] bg-[var(--c-surface)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <LalibelaCrossMedallion className="w-6 h-6 text-[var(--c-accent)]" />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
              {config.hero.eyebrow}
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

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        {/* Centered Headline + Triptych Arch Collage */}
        <section className="text-center space-y-6">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--c-accent)]">
            {dualDate.ethiopian} • {dualDate.gregorian}
          </p>
          <h1
            className="text-5xl sm:text-7xl tracking-tight leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {config.hero.signature}
          </h1>
          <p className="font-sans text-sm sm:text-base max-w-xl mx-auto opacity-80 leading-relaxed">
            {config.hero.message}
          </p>

          <div className="pt-4">
            <CourtyardTriptych items={config.gallery.items} />
          </div>
        </section>

        {/* Dual-Rule Feature Countdown + Calendar Bar */}
        <section className="border-y-2 border-double border-[var(--c-border)] py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="grid grid-cols-4 gap-5 text-center">
            {[
              { label: tr(locale, 'Days', 'ቀን'), val: timeLeft.days },
              { label: tr(locale, 'Hrs', 'ሰዓት'), val: timeLeft.hours },
              { label: tr(locale, 'Min', 'ደቂቃ'), val: timeLeft.minutes },
              { label: tr(locale, 'Sec', 'ሰከንድ'), val: timeLeft.seconds },
            ].map((u) => (
              <div key={u.label}>
                <div
                  className="text-2xl sm:text-3xl text-[var(--c-accent)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {String(u.val).padStart(2, '0')}
                </div>
                <div className="font-sans text-[9px] uppercase tracking-[0.2em] opacity-65">
                  {u.label}
                </div>
              </div>
            ))}
          </div>

          {cal && (
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)]"
              >
                <FaCalendarPlus />
                <span>{tr(locale, 'Google Calendar', 'Google ካሌንደር')}</span>
              </a>
              <button
                type="button"
                onClick={() => downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
              >
                <FaDownload className="text-[var(--c-gold)]" />
                <span>.ICS</span>
              </button>
            </div>
          )}
        </section>

        {/* 2-Column Broadsheet Grid: Schedule & Hospitality */}
        <section className="grid grid-cols-1 md:grid-cols-2 border border-[var(--c-border)] bg-[var(--c-surface)] divide-y md:divide-y-0 md:divide-x divide-[var(--c-border)]">
          <div className="p-7 sm:p-9 space-y-5">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
              {tr(locale, 'Column I • Order of the Day', 'ዓምድ 1 • የዕለቱ መርሐ ግብር')}
            </p>
            <div className="space-y-4">
              {pack.subEvents.slice(0, 3).map((ev) => (
                <div key={ev.id} className="border-b border-[var(--c-border)] pb-3.5 last:border-b-0">
                  <p className="font-sans text-[11px] font-semibold text-[var(--c-accent)]">
                    {ev.timeDisplay[locale]}
                  </p>
                  <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                    {ev.title[locale]}
                  </h3>
                  <p className="font-sans text-xs opacity-75">
                    {ev.venueName[locale]} — {ev.address[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-7 sm:p-9 space-y-5">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
              {tr(locale, 'Column II • Attire & Travel', 'ዓምድ 2 • አለባበስ እና ጉዞ')}
            </p>
            <div className="space-y-3">
              <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                {pack.dressCodeTitle[locale]}
              </h3>
              <p className="font-sans text-xs leading-relaxed opacity-80">
                {pack.dressCodeNote[locale]}
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {pack.dressSwatches.map((sw) => (
                  <span
                    key={sw.name.en}
                    title={sw.name[locale]}
                    className="w-9 h-9 rounded-full border border-current/20"
                    style={{ backgroundColor: sw.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--c-border)] space-y-2">
              <p className="font-sans text-xs font-semibold">
                {pack.travelBlocks[0].name[locale]}
              </p>
              <p className="font-sans text-xs opacity-75 leading-relaxed">
                {pack.travelBlocks[0].tip[locale]}
              </p>
            </div>
          </div>
        </section>

        {/* Map & Guestbook Broadsheet Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] overflow-hidden flex flex-col min-h-[320px]">
            <div className="flex-1 min-h-[250px]">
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
            <div className="p-4 flex items-center justify-between gap-2 border-t border-[var(--c-border)]">
              <span className="font-sans text-xs opacity-80 truncate">
                {config.eventsSection.map.venueName}
              </span>
              <a
                href={config.eventsSection.map.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[var(--c-accent)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]"
              >
                <FaMapMarkerAlt />
                <span>{tr(locale, 'Map', 'ካርታ')}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SmartRsvpSection
              pack={pack}
              locale={locale}
              coupleLabel={config.coupleLabel}
              compact
            />
          </div>
        </section>

        <TiletBorder accentClass="text-[var(--c-gold)] opacity-65" />

        {/* Post-Wedding Memories */}
        <PostWeddingShowcase
          pack={pack}
          locale={locale}
          coupleLabel={config.coupleLabel}
        />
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
