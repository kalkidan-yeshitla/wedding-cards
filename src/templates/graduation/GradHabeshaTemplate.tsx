import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaCheck, FaCopy, FaMapMarkerAlt } from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import { TiletBorder } from '../../components/EthiopianMotifs';
import { GradCapCrest } from '../../components/graduation/GraduationMotifs';
import GradRsvpAndWishes from '../../components/graduation/GradRsvpAndWishes';
import Footer from '../../components/Footer';
import { GRAD_HABESHA_DATA } from '../../config/graduationTemplates';
import { useLocale } from '../../context/useLocale';
import { useColorMode } from '../../context/useColorMode';
import { buildGoogleCalendarUrl } from '../../utils/calendar';
import {
  formatDualDateLabel,
  getCountdownParts,
  tr,
} from '../../utils/ethiopianCalendar';
import type { InvitationConfig, ThemeConfig } from '../../types/invitation';

interface GradHabeshaTemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

// #region Addis Scholar Modern Graduation Template (Ethiopian Heritage Touch)
export default function GradHabeshaTemplate({
  config,
  theme,
}: GradHabeshaTemplateProps) {
  const data = GRAD_HABESHA_DATA;
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [copied, setCopied] = useState(false);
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

  const handleCopyGift = async () => {
    try {
      await navigator.clipboard.writeText(data.giftValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <div
      className="cultural-theme-grad-habesha min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <GradCapCrest className="w-7 h-7 text-[var(--c-gold)] shrink-0" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] truncate">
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

      <TiletBorder accentClass="text-[var(--c-accent)]" className="border-b border-[var(--c-border)] py-1.5" />

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-12 space-y-12">
        {/* Split Heritage Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-4"
          >
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
              {data.honorsTag[locale]}
            </p>
            <h1 className="text-4xl sm:text-6xl leading-[1.03]" style={{ fontFamily: 'var(--font-display)' }}>
              {config.hero.signature}
            </h1>
            <p className="font-sans text-sm font-semibold text-[var(--c-accent)]">
              {data.degree[locale]} — {data.university[locale]}
            </p>
            <p className="font-sans text-sm leading-relaxed opacity-85 max-w-xl">
              {data.heroMessage[locale]}
            </p>
            <p className="font-sans text-xs italic opacity-75">{data.honoredHosts[locale]}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg pt-1">
              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                  {tr(locale, 'Ethiopian Calendar', 'የኢትዮጵያ ቀን')}
                </p>
                <p className="font-sans text-xs font-semibold mt-1">{dualDate.ethiopian}</p>
              </div>
              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                  {tr(locale, 'Gregorian Calendar', 'የግሪጎሪያን ቀን')}
                </p>
                <p className="font-sans text-xs font-semibold mt-1">{dualDate.gregorian}</p>
              </div>
            </div>

            {cal && (
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)]"
              >
                <FaCalendarPlus />
                <span>{tr(locale, 'Save to Calendar', 'በካሌንደር ይመዝግቡ')}</span>
              </a>
            )}
          </motion.div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-xs aspect-[3/4] rounded-t-full rounded-b-3xl p-2 border-2 border-[var(--c-gold)]/55 bg-[var(--c-surface)] shadow-2xl">
              <img
                src={config.backgroundImage}
                alt={config.coupleLabel}
                className="w-full h-full object-cover object-top rounded-t-full rounded-b-2xl"
              />
            </div>
          </div>
        </section>

        {/* Compact Countdown */}
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-5 grid grid-cols-4 gap-2 text-center">
          {[
            { label: tr(locale, 'Days', 'ቀን'), val: timeLeft.days },
            { label: tr(locale, 'Hrs', 'ሰዓት'), val: timeLeft.hours },
            { label: tr(locale, 'Min', 'ደቂቃ'), val: timeLeft.minutes },
            { label: tr(locale, 'Sec', 'ሰከንድ'), val: timeLeft.seconds },
          ].map((u) => (
            <div key={u.label}>
              <div className="text-2xl sm:text-4xl text-[var(--c-accent)]" style={{ fontFamily: 'var(--font-display)' }}>
                {String(u.val).padStart(2, '0')}
              </div>
              <div className="font-sans text-[9px] uppercase tracking-widest opacity-65">{u.label}</div>
            </div>
          ))}
        </section>

        {/* Ceremony, Feast, Map & Gift Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 space-y-4">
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

            <div className="rounded-2xl border border-[var(--c-gold)]/45 bg-[var(--c-surface-alt)] p-5 flex items-center justify-between gap-3">
              <div>
                <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                  {data.giftLabel[locale]}
                </p>
                <p className="font-sans text-sm font-semibold mt-0.5">{data.giftValue}</p>
                <p className="font-sans text-xs opacity-70">{data.giftAccountName}</p>
              </div>
              <button
                type="button"
                onClick={handleCopyGift}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-[var(--c-border)] bg-[var(--c-surface)] px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-wider cursor-pointer"
              >
                {copied ? <FaCheck /> : <FaCopy />}
                <span>{copied ? tr(locale, 'Copied', 'ተቀድቷል') : tr(locale, 'Copy', 'ቅዳ')}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)] flex flex-col min-h-[280px]">
            <div className="flex-1 min-h-[230px]">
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
              <span className="font-sans text-xs opacity-80">{data.dressHint[locale]}</span>
              <a
                href={config.eventsSection.map.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]"
              >
                <FaMapMarkerAlt />
                <span>{tr(locale, 'Map', 'ካርታ')}</span>
              </a>
            </div>
          </div>
        </section>

        <GradRsvpAndWishes data={data} locale={locale} graduateName={config.coupleLabel} />
      </main>

      <TiletBorder accentClass="text-[var(--c-gold)]" className="border-t border-[var(--c-border)] py-1.5" />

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
