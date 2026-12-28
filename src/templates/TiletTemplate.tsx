import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  FaCalendarPlus,
  FaDownload,
  FaLock,
  FaMapMarkerAlt,
  FaUnlock,
} from 'react-icons/fa';
import CulturalHeaderControls from '../components/CulturalHeaderControls';
import {
  DecorativeQrCard,
  LalibelaCrossMedallion,
  TiletBorder,
  TiletVerticalRibbon,
} from '../components/EthiopianMotifs';
import GuestInfoTabs from '../components/cultural/GuestInfoTabs';
import PostWeddingShowcase from '../components/cultural/PostWeddingShowcase';
import SmartRsvpSection from '../components/cultural/SmartRsvpSection';
import Footer from '../components/Footer';
import { TILET_COPY_PACK } from '../config/culturalTemplates';
import { useLocale } from '../context/useLocale';
import { useColorMode } from '../context/useColorMode';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import {
  formatDualDateLabel,
  formatTimeZones,
  getCountdownParts,
  toSafeSlug,
  tr,
} from '../utils/ethiopianCalendar';
import type { CulturalSubEvent, LocaleCode } from '../types/cultural';
import type { InvitationConfig } from '../types/invitation';

interface TiletTemplateProps {
  config: InvitationConfig;
}

// #region Helper Subcomponents
function PasscodePreviewGate({
  locale,
  coupleLabel,
  onUnlock,
}: {
  locale: LocaleCode;
  coupleLabel: string;
  onUnlock: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16 bg-[var(--c-bg)] text-[var(--c-ink)]">
      <div className="w-full max-w-sm rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-8 text-center shadow-xl">
        <LalibelaCrossMedallion className="w-14 h-14 mx-auto text-[var(--c-gold)] mb-4" />
        <FaLock className="mx-auto text-sm text-[var(--c-accent)] mb-3" />
        <h2
          className="text-2xl mb-2"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {tr(locale, 'Private Access Preview', 'የግል መግቢያ ቅድመ እይታ')}
        </h2>
        <p className="font-sans text-xs opacity-75 leading-relaxed mb-6">
          {tr(
            locale,
            `Optional privacy mode keeps ${coupleLabel}'s details and photos hidden from search engines and the public.`,
            `የ ${coupleLabel} መረጃ እና ፎቶዎች ለተጋበዙ እንግዶች ብቻ እንዲታዩ (noindex + passcode) ሊቆለፍ ይችላል።`
          )}
        </p>
        <button
          type="button"
          onClick={onUnlock}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--c-accent)] py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] cursor-pointer hover:opacity-90"
        >
          <FaUnlock className="text-[11px]" />
          <span>{tr(locale, 'Exit Privacy Preview', 'ቅድመ እይታውን ክፈት')}</span>
        </button>
      </div>
    </div>
  );
}

function SubEventEtiquetteCard({
  event,
  locale,
  etiquetteLabel,
  isGuideOpen,
  onToggleGuide,
}: {
  event: CulturalSubEvent;
  locale: LocaleCode;
  etiquetteLabel: string;
  isGuideOpen: boolean;
  onToggleGuide: () => void;
}) {
  const evDates = formatDualDateLabel(event.dateIso, locale);
  const toggleText = isGuideOpen
    ? tr(locale, 'Hide Etiquette Note', 'የባህል መመሪያ ደብቅ')
    : etiquetteLabel;

  return (
    <article className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 flex flex-col justify-between gap-4">
      <div>
        {event.traditionTag && (
          <span className="inline-block rounded-full bg-[var(--c-gold)]/18 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--c-gold)] mb-3">
            {event.traditionTag[locale]}
          </span>
        )}
        <h3
          className="text-2xl sm:text-3xl mb-1"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {event.title[locale]}
        </h3>
        <p className="font-sans text-xs font-semibold text-[var(--c-accent)]">
          {evDates.ethiopian} • {event.timeDisplay[locale]}
        </p>
        <p className="font-sans text-[11px] opacity-65 mb-3">
          {evDates.gregorian}
        </p>
        <p className="font-sans text-xs font-semibold">
          {event.venueName[locale]}
        </p>
        <p className="font-sans text-xs opacity-70">
          {event.address[locale]} • {event.dressHint[locale]}
        </p>
      </div>

      <div className="pt-3 border-t border-[var(--c-border)] space-y-2.5">
        <button
          type="button"
          onClick={onToggleGuide}
          aria-expanded={isGuideOpen}
          className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--c-gold)] hover:underline cursor-pointer"
        >
          {toggleText}
        </button>
        {isGuideOpen && (
          <p className="font-sans text-xs leading-relaxed opacity-80 bg-[var(--c-surface-alt)] rounded-xl p-3">
            {event.etiquetteNote[locale]}
          </p>
        )}
      </div>
    </article>
  );
}
// #endregion

// #region Tibeb & Habesha Modern Template (Premier Multicultural Suite)
export default function TiletTemplate({ config }: TiletTemplateProps) {
  const pack = TILET_COPY_PACK;
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [timeLeft, setTimeLeft] = useState(() =>
    getCountdownParts(config.countdown.targetDate)
  );
  const [privacyLocked, setPrivacyLocked] = useState(false);
  const [openEtiquetteId, setOpenEtiquetteId] = useState<string | null>(
    pack.subEvents[0]?.id ?? null
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getCountdownParts(config.countdown.targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetDate]);

  const handleLocaleChange = (next: LocaleCode) => {
    setLocale(next);
  };

  const handleModeToggle = () => {
    toggleMode();
  };

  const dualDate = useMemo(
    () => formatDualDateLabel(config.countdown.targetDate, locale),
    [config.countdown.targetDate, locale]
  );

  const tzInfo = useMemo(
    () => formatTimeZones(config.countdown.targetDate, locale),
    [config.countdown.targetDate, locale]
  );

  const cal = config.calendarEvent;
  const googleCalUrl = useMemo(
    () => (cal ? buildGoogleCalendarUrl(cal) : '#'),
    [cal]
  );

  const mapFilter =
    mode === 'dark'
      ? 'invert(92%) hue-rotate(180deg) contrast(106%) sepia(24%) brightness(86%)'
      : 'saturate(0.85) contrast(104%)';

  if (privacyLocked) {
    return (
      <div className="cultural-theme-tilet" data-mode={mode}>
        <PasscodePreviewGate
          locale={locale}
          coupleLabel={config.coupleLabel}
          onUnlock={() => setPrivacyLocked(false)}
        />
      </div>
    );
  }

  return (
    <div
      className="cultural-theme-tilet min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <LalibelaCrossMedallion className="w-7 h-7 text-[var(--c-gold)] shrink-0" />
            <span
              className="text-lg sm:text-xl font-medium truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {config.coupleLabel}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] opacity-80">
            <a href="#tilet-events" className="hover:text-[var(--c-accent)] transition-colors">
              {tr(locale, 'Schedule', 'መርሐ ግብር')}
            </a>
            <a href="#tilet-rsvp" className="hover:text-[var(--c-accent)] transition-colors">
              RSVP
            </a>
            <a href="#tilet-guide" className="hover:text-[var(--c-accent)] transition-colors">
              {tr(locale, 'Guide', 'መረጃ')}
            </a>
            <a href="#tilet-memories" className="hover:text-[var(--c-accent)] transition-colors">
              {tr(locale, 'Memories', 'ትዝታዎች')}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPrivacyLocked(true)}
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[var(--c-border)] px-2.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider opacity-75 hover:opacity-100 cursor-pointer"
              title={tr(locale, 'Preview private passcode mode', 'የግል መግቢያ ቅድመ እይታ')}
            >
              <FaLock className="text-[9px]" />
              <span>{tr(locale, 'Lock', 'ግል')}</span>
            </button>
            <CulturalHeaderControls
              locale={locale}
              mode={mode}
              onToggleLocale={handleLocaleChange}
              onToggleMode={handleModeToggle}
            />
          </div>
        </div>
      </header>

      <TiletBorder accentClass="text-[var(--c-accent)]" className="border-b border-[var(--c-border)] py-1.5" />

      <main className="max-w-6xl mx-auto px-5 sm:px-8">
        <section className="py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--c-accent)]">
              {pack.eyebrow[locale]}
            </p>
            <h1
              className="text-5xl sm:text-7xl leading-[1.02] tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {config.hero.signature}
            </h1>
            <p className="font-sans text-xs uppercase tracking-[0.22em] text-[var(--c-gold)] font-semibold">
              {pack.tagline[locale]}
            </p>
            <p className="text-base sm:text-lg leading-relaxed opacity-85 max-w-xl">
              {pack.heroMessage[locale]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3.5">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
                  {tr(locale, 'Ethiopian Calendar', 'የኢትዮጵያ ዘመን አቆጣጠር')}
                </p>
                <p className="font-sans text-sm font-semibold mt-1">
                  {dualDate.ethiopian}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3.5">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
                  {tr(locale, 'Gregorian Calendar', 'የግሪጎሪያን ዘመን አቆጣጠር')}
                </p>
                <p className="font-sans text-sm font-semibold mt-1">
                  {dualDate.gregorian}
                </p>
              </div>
            </div>

            <p className="font-sans text-xs opacity-75">
              {tr(
                locale,
                `Addis Ababa Time: ${tzInfo.addisTime} EAT`,
                `የአዲስ አበባ ሰዓት፡ ${tzInfo.addisTime} (EAT)`
              )}
              {!tzInfo.isSameZone && (
                <span>
                  {tr(
                    locale,
                    ` • Your Local Time: ${tzInfo.localTime} (${tzInfo.localZone})`,
                    ` • የእርስዎ አካባቢ ሰዓት፡ ${tzInfo.localTime} (${tzInfo.localZone})`
                  )}
                </span>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#tilet-rsvp"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] hover:opacity-90 transition-opacity shadow-sm"
              >
                {tr(locale, 'Respond to RSVP', 'RSVP ያረጋግጡ')}
              </a>
              {cal && (
                <>
                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] hover:border-[var(--c-gold)] transition-colors"
                  >
                    <FaCalendarPlus className="text-[var(--c-gold)]" />
                    <span>Google</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] hover:border-[var(--c-gold)] transition-colors cursor-pointer"
                  >
                    <FaDownload className="text-[var(--c-gold)]" />
                    <span>.ICS</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-5 flex items-stretch gap-3 justify-center"
          >
            <TiletVerticalRibbon className="w-7 h-auto text-[var(--c-accent)] hidden sm:block" />
            <div className="relative flex-1 max-w-sm aspect-[3/4] rounded-[2rem] overflow-hidden border-2 border-[var(--c-gold)]/55 shadow-2xl">
              <img
                src={config.backgroundImage}
                alt={config.coupleLabel}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14100d]/85 via-[#14100d]/35 to-transparent p-5 text-[#f7efe3]">
                <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#dfaf47]">
                  {config.monogram}
                </p>
                <p className="font-sans text-xs opacity-90 mt-1">
                  {tr(locale, 'Addis Ababa, Ethiopia', 'አዲስ አበባ፣ ኢትዮጵያ')}
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-5 py-7 mb-16">
          <p className="text-center font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--c-gold)] mb-5">
            {pack.countdownLabel[locale]}
          </p>
          <div className="grid grid-cols-4 gap-3 text-center">
            {[
              { label: tr(locale, 'Days', 'ቀናት'), val: timeLeft.days },
              { label: tr(locale, 'Hours', 'ሰዓታት'), val: timeLeft.hours },
              { label: tr(locale, 'Mins', 'ደቂቃ'), val: timeLeft.minutes },
              { label: tr(locale, 'Secs', 'ሰከንድ'), val: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label}>
                <div
                  className="text-3xl sm:text-5xl text-[var(--c-accent)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {String(item.val).padStart(2, '0')}
                </div>
                <div className="font-sans text-[10px] uppercase tracking-[0.2em] opacity-65 mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="tilet-events" className="py-10 space-y-10 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pack.eventsTitle[locale]}
            </h2>
            <p className="font-sans text-sm opacity-75">
              {pack.eventsSubtitle[locale]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {pack.subEvents.map((ev) => (
              <SubEventEtiquetteCard
                key={ev.id}
                event={ev}
                locale={locale}
                etiquetteLabel={pack.etiquetteTitle[locale]}
                isGuideOpen={openEtiquetteId === ev.id}
                onToggleGuide={() =>
                  setOpenEtiquetteId((prev) => (prev === ev.id ? null : ev.id))
                }
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 flex flex-col justify-center">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)] mb-2">
                {pack.dressCodeSubtitle[locale]}
              </p>
              <h3
                className="text-3xl mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {pack.dressCodeTitle[locale]}
              </h3>
              <p className="font-sans text-xs sm:text-sm leading-relaxed opacity-80 mb-6">
                {pack.dressCodeNote[locale]}
              </p>
              <div className="flex flex-wrap gap-3">
                {pack.dressSwatches.map((swatch) => (
                  <div
                    key={swatch.name.en}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <span
                      className="w-11 h-11 rounded-full border border-current/20 shadow-sm"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="font-sans text-[9px] uppercase tracking-wider opacity-75">
                      {swatch.name[locale]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)] flex flex-col min-h-[300px]">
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
              <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--c-border)]">
                <span className="font-sans text-xs opacity-80">
                  {config.eventsSection.map.venueName} — {config.eventsSection.map.address}
                </span>
                <a
                  href={config.eventsSection.map.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]"
                >
                  <FaMapMarkerAlt className="text-[10px]" />
                  <span>{tr(locale, 'Directions', 'አቅጣጫ')}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <TiletBorder accentClass="text-[var(--c-gold)]" className="my-14 opacity-70" />

        <section id="tilet-rsvp" className="py-6 space-y-6 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pack.rsvpTitle[locale]}
            </h2>
            <p className="font-sans text-sm opacity-75">
              {pack.rsvpSubtitle[locale]}
            </p>
            <p className="font-sans text-[11px] font-semibold text-[var(--c-gold)] mt-2">
              {pack.rsvpDeadline[locale]}
            </p>
          </div>
          <SmartRsvpSection
            pack={pack}
            locale={locale}
            coupleLabel={config.coupleLabel}
          />
        </section>

        <TiletBorder accentClass="text-[var(--c-accent)]" className="my-14 opacity-60" />

        <section id="tilet-guide" className="py-6 space-y-6 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pack.guestInfoTitle[locale]}
            </h2>
            <p className="font-sans text-sm opacity-75">
              {pack.guestInfoSubtitle[locale]}
            </p>
          </div>
          <GuestInfoTabs pack={pack} locale={locale} />
        </section>

        <TiletBorder accentClass="text-[var(--c-gold)]" className="my-14 opacity-70" />

        <section id="tilet-memories" className="py-6 pb-20 space-y-8 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pack.postWeddingTitle[locale]}
            </h2>
            <p className="font-sans text-sm opacity-75">
              {pack.postWeddingSubtitle[locale]}
            </p>
          </div>
          <PostWeddingShowcase
            pack={pack}
            locale={locale}
            coupleLabel={config.coupleLabel}
          />
          <div className="flex justify-center pt-4">
            <DecorativeQrCard
              seed={`invite-${config.coupleLabel}`}
              label={tr(locale, 'Invitation Insert QR', 'የካርድ መግቢያ QR')}
              sublabel={tr(locale, 'Branded link preview card', 'ለታተመ ካርድ ተዘጋጅቷል')}
              className="bg-[var(--c-surface)]"
            />
          </div>
        </section>
      </main>

      <TiletBorder accentClass="text-[var(--c-accent)]" className="border-t border-[var(--c-border)] py-1.5" />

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
