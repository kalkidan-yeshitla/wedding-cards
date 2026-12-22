import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  FaCalendarPlus,
  FaChevronDown,
  FaDownload,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import CulturalHeaderControls from '../components/CulturalHeaderControls';
import { AdeyAbebaBloom, TiletBorder } from '../components/EthiopianMotifs';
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
import type { LocaleCode } from '../types/cultural';
import type { InvitationConfig } from '../types/invitation';

interface MeskelBentoTemplateProps {
  config: InvitationConfig;
}

// #region Adey Abeba Bento Template (Signature Modern Web-App Layout)
export default function MeskelBentoTemplate({
  config,
}: MeskelBentoTemplateProps) {
  const pack = getCopyPack(config.id);
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [timeLeft, setTimeLeft] = useState(() =>
    getCountdownParts(config.countdown.targetDate)
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    pack.faqs[0]?.id ?? null
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getCountdownParts(config.countdown.targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetDate]);

  const handleLocale = (next: LocaleCode) => {
    setLocale(next);
  };

  const handleMode = () => {
    toggleMode();
  };

  const dualDate = useMemo(
    () => formatDualDateLabel(config.countdown.targetDate, locale),
    [config.countdown.targetDate, locale]
  );

  const cal = config.calendarEvent;
  const googleCalUrl = useMemo(
    () => (cal ? buildGoogleCalendarUrl(cal) : '#'),
    [cal]
  );

  const mapFilter =
    mode === 'dark'
      ? 'invert(90%) hue-rotate(175deg) sepia(28%) brightness(86%)'
      : 'saturate(0.9) contrast(103%)';

  return (
    <div
      className="cultural-theme-meskel min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-16 space-y-4">
        <header className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <AdeyAbebaBloom className="w-7 h-7 text-[var(--c-gold)] shrink-0" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em]">
              {tr(locale, 'Adey Abeba Bento', 'አደይ አበባ ቤንቶ')}
            </span>
          </div>
          <CulturalHeaderControls
            locale={locale}
            mode={mode}
            onToggleLocale={handleLocale}
            onToggleMode={handleMode}
          />
        </header>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-7 sm:p-10 flex flex-col justify-between gap-6 relative overflow-hidden"
          >
            <AdeyAbebaBloom className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 text-[var(--c-gold)]/18" />
            <div className="relative z-10 space-y-3">
              <span className="inline-block rounded-full bg-[var(--c-accent)]/12 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-accent)]">
                {tr(locale, 'Signature Experience', 'ሲግኔቸር የሰርግ ድር ገጽ')}
              </span>
              <h1
                className="text-5xl sm:text-7xl leading-[0.98]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {config.hero.signature}
              </h1>
              <p className="font-sans text-sm leading-relaxed opacity-80 max-w-md pt-1">
                {tr(
                  locale,
                  'Warm highland hospitality, modern minimalism, and joyful Ethiopian celebration — all arranged inside one interactive wedding hub.',
                  'በአደይ አበባ ወቅት እና በተፈጥሮ ቀለማት የደመቀ ዘመናዊ የሰርግ በዓላችንን አብረውን እንዲያከብሩ ተጋብዘዋል።'
                )}
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap gap-2.5 pt-2">
              <a
                href="#bento-rsvp"
                className="rounded-full bg-[var(--c-accent)] px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] hover:opacity-90"
              >
                {tr(locale, 'RSVP Now', 'RSVP')}
              </a>
              {cal && (
                <>
                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-wider hover:border-[var(--c-gold)]"
                  >
                    <FaCalendarPlus className="text-[var(--c-gold)]" />
                    <span>Google</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-wider hover:border-[var(--c-gold)] cursor-pointer"
                  >
                    <FaDownload className="text-[var(--c-gold)]" />
                    <span>.ICS</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 rounded-3xl border border-[var(--c-border)] overflow-hidden min-h-[300px] sm:min-h-[360px] relative"
          >
            <img
              src={config.backgroundImage}
              alt={config.coupleLabel}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1f1611]/85 to-transparent p-5 text-[#fbf6ee]">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f0be4a]">
                {dualDate.ethiopian}
              </p>
              <p className="font-sans text-xs opacity-90">{dualDate.gregorian}</p>
            </div>
          </motion.div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 rounded-3xl border border-[var(--c-border)] bg-[var(--c-accent)] text-[var(--c-accent-ink)] p-6 flex flex-col justify-between">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] opacity-85">
              {pack.countdownLabel[locale]}
            </p>
            <div className="grid grid-cols-4 gap-2 text-center my-5">
              {[
                { label: tr(locale, 'D', 'ቀን'), value: timeLeft.days },
                { label: tr(locale, 'H', 'ሰ'), value: timeLeft.hours },
                { label: tr(locale, 'M', 'ደ'), value: timeLeft.minutes },
                { label: tr(locale, 'S', 'ሰከ'), value: timeLeft.seconds },
              ].map((u) => (
                <div key={u.label} className="rounded-2xl bg-black/15 py-3 px-1">
                  <div
                    className="text-2xl sm:text-3xl font-medium"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {String(u.value).padStart(2, '0')}
                  </div>
                  <div className="font-sans text-[9px] uppercase tracking-widest opacity-80">
                    {u.label}
                  </div>
                </div>
              ))}
            </div>
            <TiletBorder accentClass="text-current opacity-65" />
          </div>

          <div className="md:col-span-4 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 flex flex-col justify-between">
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)] mb-1">
                {tr(locale, 'Dress Palette', 'የአለባበስ ቀለማት')}
              </p>
              <p className="font-sans text-xs opacity-75 mb-4">
                {tr(locale, 'Terracotta, marigold, linen & sage', 'የመስቀል ወርቅ፣ ሸማ እና ቴራኮታ')}
              </p>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {['#b85036', '#d99b1e', '#f4ead8', '#536b55', '#34241a'].map((hex) => (
                <span
                  key={hex}
                  className="aspect-square rounded-2xl border border-current/15 shadow-inner"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          <div className="md:col-span-3 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-6 flex flex-col justify-between gap-4">
            <AdeyAbebaBloom className="w-12 h-12 text-[var(--c-gold)]" />
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-accent)]">
                {tr(locale, 'Main Venue', 'ቦታ')}
              </p>
              <p className="font-sans text-sm font-semibold mt-1">
                {config.eventsSection.map.venueName}
              </p>
              <p className="font-sans text-xs opacity-70">
                {config.eventsSection.map.address}
              </p>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-7 space-y-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)]">
              {pack.eventsTitle[locale]}
            </p>
            <div className="space-y-3">
              {pack.subEvents.slice(0, 3).map((ev, idx) => (
                <div
                  key={ev.id}
                  className="flex gap-4 rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-4"
                >
                  <span className="font-sans text-xs font-bold text-[var(--c-accent)] pt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3
                      className="text-xl leading-snug"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {ev.title[locale]}
                    </h3>
                    <p className="font-sans text-xs text-[var(--c-gold)] font-semibold">
                      {ev.timeDisplay[locale]}
                    </p>
                    <p className="font-sans text-xs opacity-75 mt-0.5">
                      {ev.venueName[locale]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)] flex flex-col min-h-[300px]">
            <div className="flex-1 min-h-[240px]">
              <iframe
                title={`${config.eventsSection.map.venueName} Map`}
                src={config.eventsSection.map.embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: mapFilter }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-2 border-t border-[var(--c-border)]">
              <span className="font-sans text-xs opacity-80 truncate">
                {config.eventsSection.map.address}
              </span>
              <a
                href={config.eventsSection.map.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)] shrink-0"
              >
                <FaMapMarkerAlt className="text-[10px]" />
                <span>{tr(locale, 'Open Map', 'ካርታ')}</span>
              </a>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-7 space-y-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)]">
              {tr(locale, 'Our Story & Gallery', 'ታሪካችን እና ፎቶዎች')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {pack.story.map((item) => (
                <figure
                  key={item.year}
                  className="rounded-2xl overflow-hidden border border-[var(--c-border)] bg-[var(--c-surface-alt)]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title[locale]}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="p-3">
                    <p className="font-sans text-[10px] font-bold text-[var(--c-accent)]">
                      {item.year}
                    </p>
                    <p className="font-sans text-xs font-semibold mt-0.5">
                      {item.title[locale]}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-7">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)] mb-3">
              {tr(locale, 'Quick FAQ', 'ተደጋጋሚ ጥያቄዎች')}
            </p>
            <div className="divide-y divide-[var(--c-border)]">
              {pack.faqs.slice(0, 3).map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-2 text-left font-sans text-xs font-semibold cursor-pointer"
                    >
                      <span>{faq.question[locale]}</span>
                      <FaChevronDown
                        className={`text-[10px] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[var(--c-accent)]' : 'opacity-60'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 font-sans text-xs leading-relaxed opacity-80">
                        {faq.answer[locale]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="bento-rsvp" className="pt-2 scroll-mt-6">
          <div className="mb-4 px-1">
            <h2
              className="text-3xl sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pack.rsvpTitle[locale]}
            </h2>
            <p className="font-sans text-xs opacity-75">
              {pack.rsvpDeadline[locale]}
            </p>
          </div>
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
  );
}
// #endregion
