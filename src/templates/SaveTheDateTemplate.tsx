import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  FaCalendarPlus,
  FaChevronDown,
  FaDownload,
  FaHeart,
  FaMapMarkerAlt,
  FaShareAlt,
  FaCheck,
} from 'react-icons/fa';
import Footer from '../components/Footer';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { toSafeSlug } from '../utils/ethiopianCalendar';
import { useLocale } from '../context/useLocale';
import { UI_COPY, pickText } from '../config/locales/uiCopy';
import type { InvitationConfig } from '../types/invitation';

interface TemplateProps {
  config: InvitationConfig;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function getTimeLeft(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function buildMonthGrid(year: number, monthIndex: number): (number | null)[] {
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

/** Delicate fine-line botanical floral corner sprig */
function FloralCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Sweeping stems */}
      <path
        d="M8 8 C 36 16, 70 42, 92 78 C 108 104, 114 134, 118 168"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M8 18 C 46 20, 94 34, 134 60 C 152 72, 164 88, 172 108"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Leaves along stem */}
      <path d="M36 28 C 20 38, 18 54, 30 62 C 42 54, 46 38, 36 28 Z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.12" />
      <path d="M58 46 C 46 62, 50 78, 64 82 C 74 70, 72 54, 58 46 Z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.12" />
      <path d="M78 26 C 88 10, 108 10, 116 24 C 104 34, 88 36, 78 26 Z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.12" />
      <path d="M114 48 C 128 34, 148 36, 154 50 C 140 58, 124 58, 114 48 Z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.1" />
      <path d="M96 96 C 82 106, 80 124, 92 132 C 104 124, 106 108, 96 96 Z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.12" />
      <path d="M110 122 C 126 116, 142 126, 142 140 C 128 144, 114 136, 110 122 Z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.1" />
      {/* Primary blossom */}
      <g transform="translate(30 28)">
        <circle cx="0" cy="-9" r="7" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.15" />
        <circle cx="8.5" cy="-2.8" r="7" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.15" />
        <circle cx="5.2" cy="7.3" r="7" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.15" />
        <circle cx="-5.2" cy="7.3" r="7" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.15" />
        <circle cx="-8.5" cy="-2.8" r="7" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.15" />
        <circle cx="0" cy="0" r="3.5" fill="currentColor" opacity="0.75" />
      </g>
      {/* Secondary bud */}
      <g transform="translate(88 54) scale(0.65)">
        <circle cx="0" cy="-8" r="6" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity="0.14" />
        <circle cx="7" cy="2" r="6" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity="0.14" />
        <circle cx="-7" cy="2" r="6" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity="0.14" />
        <circle cx="0" cy="0" r="2.8" fill="currentColor" opacity="0.75" />
      </g>
      {/* Small buds */}
      <circle cx="144" cy="68" r="4" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.2" />
      <circle cx="158" cy="84" r="2.5" fill="currentColor" opacity="0.55" />
      <circle cx="118" cy="154" r="3.5" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

/** Delicate horizontal botanical floral divider */
function FloralDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 18 H 96" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
      <path d="M164 18 H 252" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
      {/* Left leaf sprig */}
      <path d="M96 18 C 102 10, 112 8, 118 14 C 110 20, 102 22, 96 18 Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.18" />
      <path d="M96 18 C 102 26, 112 28, 118 22 C 110 16, 102 14, 96 18 Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.12" />
      {/* Right leaf sprig */}
      <path d="M164 18 C 158 10, 148 8, 142 14 C 150 20, 158 22, 164 18 Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.18" />
      <path d="M164 18 C 158 26, 148 28, 142 22 C 150 16, 158 14, 164 18 Z" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.12" />
      {/* Center blossom */}
      <g transform="translate(130 18)">
        <circle cx="0" cy="-6" r="4.5" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.2" />
        <circle cx="5.7" cy="-1.8" r="4.5" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.2" />
        <circle cx="3.5" cy="4.8" r="4.5" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.2" />
        <circle cx="-3.5" cy="4.8" r="4.5" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.2" />
        <circle cx="-5.7" cy="-1.8" r="4.5" stroke="currentColor" strokeWidth="0.9" fill="currentColor" fillOpacity="0.2" />
        <circle cx="0" cy="0" r="2.3" fill="currentColor" />
      </g>
    </svg>
  );
}

const PETALS = [
  { left: '12%', top: '18%', size: 10, delay: 0, dur: 9 },
  { left: '84%', top: '22%', size: 12, delay: 1.5, dur: 11 },
  { left: '22%', top: '70%', size: 9, delay: 2.2, dur: 10 },
  { left: '78%', top: '65%', size: 11, delay: 0.8, dur: 12 },
  { left: '52%', top: '14%', size: 8, delay: 3.1, dur: 9.5 },
];

export default function SaveTheDateTemplate({ config }: TemplateProps) {
  const { locale } = useLocale();
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(config.countdown.targetDate));
  const [copied, setCopied] = useState(false);
  const weekdays = UI_COPY.saveTheDate.weekdays[locale] || WEEKDAYS;

  const cal = config.calendarEvent;
  const monthCells = useMemo(
    () => (cal ? buildMonthGrid(cal.year, cal.monthIndex) : []),
    [cal]
  );

  const weekdayLabel = useMemo(
    () =>
      cal
        ? new Date(cal.year, cal.monthIndex, cal.highlightDay).toLocaleDateString(
            locale === 'am' ? 'am-ET' : 'en-US',
            { weekday: 'long' }
          )
        : '',
    [cal, locale]
  );

  const googleCalendarUrl = useMemo(
    () => (cal ? buildGoogleCalendarUrl(cal) : '#'),
    [cal]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(config.countdown.targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [config.countdown.targetDate]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: config.meta.title,
          text: config.hero.message,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable
    }
  };

  const primaryEvent = config.eventsSection.events[0];

  return (
    <main className="min-h-screen bg-[var(--s-bg)] text-[var(--s-ink)] relative overflow-hidden transition-colors duration-300">
      {/* ================= FLORAL HERO SECTION ================= */}
      <section className="relative min-h-[96vh] flex items-center justify-center overflow-hidden px-6 py-20">
        {/* Background floral candlelit roses photo */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-[1.03]"
          style={{
            backgroundImage: `url(${config.backgroundImage})`,
            backgroundPosition: config.backgroundPosition || 'center center',
          }}
        />

        {/* Deep midnight navy atmospheric tint + bottom blend */}
        <div className="absolute inset-0" style={{ backgroundColor: 'var(--s-hero-tint)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e1726]/70 via-[#0e1726]/28 to-[var(--s-bg)]" />

        {/* Delicate floating champagne petals */}
        {PETALS.map((petal, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full rounded-tr-none bg-[#d8c3a5]/30 blur-[0.5px]"
            style={{
              left: petal.left,
              top: petal.top,
              width: petal.size,
              height: petal.size,
              transform: 'rotate(35deg)',
            }}
            animate={{
              y: [0, -18, 8, 0],
              x: [0, 8, -6, 0],
              opacity: [0.2, 0.55, 0.25, 0.2],
              rotate: [35, 65, 25, 35],
            }}
            transition={{
              duration: petal.dur,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Floral corner garlands framing the hero */}
        <FloralCorner className="pointer-events-none absolute top-3 left-3 w-32 h-32 sm:w-48 sm:h-48 text-[#d8c3a5]/65" />
        <FloralCorner className="pointer-events-none absolute top-3 right-3 w-32 h-32 sm:w-48 sm:h-48 text-[#d8c3a5]/65 -scale-x-100" />
        <FloralCorner className="pointer-events-none absolute bottom-10 left-3 w-28 h-28 sm:w-40 sm:h-40 text-[#d8c3a5]/45 -scale-y-100" />
        <FloralCorner className="pointer-events-none absolute bottom-10 right-3 w-28 h-28 sm:w-40 sm:h-40 text-[#d8c3a5]/45 scale-[-1]" />

        {/* Subtle inner hairline stationery frame */}
        <div className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#d8c3a5]/20 rounded-3xl" />

        {/* Centered Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="relative z-10 max-w-xl w-full text-center px-4"
        >
          <p className="font-sans text-[11px] tracking-[0.42em] uppercase text-[#d8c3a5] mb-5">
            {config.hero.eyebrow || 'Save The Date'}
          </p>

          <FloralDivider className="w-52 sm:w-64 h-8 mx-auto text-[#d8c3a5] mb-5" />

          <h1
            className="text-6xl sm:text-8xl text-[#f5f2eb] leading-none drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] mb-4"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {config.hero.signature}
          </h1>

          <p
            className="text-lg sm:text-2xl tracking-[0.28em] uppercase text-[#d8c3a5] font-light mb-6"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {cal ? `${cal.monthLabel} ${cal.highlightDay} • ${cal.year}` : config.countdown.eventReminder}
          </p>

          <p className="font-serif italic text-lg sm:text-xl text-[#f5f2eb]/90 max-w-md mx-auto leading-relaxed mb-9">
            {config.hero.message}
          </p>

          <a
            href="#calendar-card"
            className="inline-flex items-center gap-2.5 rounded-full bg-[var(--s-accent)] text-[var(--s-accent-ink)] px-8 py-3.5 font-sans text-xs tracking-[0.22em] uppercase font-semibold hover:bg-[var(--s-accent-hover)] transition-all shadow-[0_14px_35px_rgba(0,0,0,0.35)]"
          >
            <FaCalendarPlus className="text-sm" />
            <span>{pickText(UI_COPY.saveTheDate.saveToCalendar, locale)}</span>
          </a>

          <motion.div
            className="mt-12 flex flex-col items-center gap-2 text-[#d8c3a5]/80"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase">
              {pickText(UI_COPY.saveTheDate.scrollDown, locale)}
            </span>
            <FaChevronDown className="text-xs" />
          </motion.div>
        </motion.div>
      </section>

      {/* ================= CALENDAR & DETAILS ================= */}
      <div className="relative z-10 max-w-2xl mx-auto px-5 pt-10 pb-20">
        {/* Subtle radial ambient glow */}
        <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[560px] h-[420px] bg-[var(--s-accent)]/10 blur-[120px] rounded-full -z-10" />

        {/* CENTERPIECE: FLORAL CALENDAR POSTCARD */}
        {cal && (
          <motion.section
            id="calendar-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative max-w-xl mx-auto overflow-hidden rounded-3xl border border-[var(--s-accent)]/35 bg-[var(--s-surface)]/92 backdrop-blur-md p-6 sm:p-9 shadow-[0_28px_70px_rgba(0,0,0,0.22)] mb-8 scroll-mt-10"
          >
            {/* Delicate inner floral accents */}
            <FloralCorner className="pointer-events-none absolute -top-2 -right-2 w-24 h-24 text-[var(--s-accent)]/25 -scale-x-100" />
            <FloralCorner className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 text-[var(--s-accent)]/20 -scale-y-100" />

            <div className="relative z-10">
              {/* Card header */}
              <div className="flex items-center justify-between border-b border-[var(--s-accent)]/20 pb-4 mb-6">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[var(--s-muted)]">
                    {pickText(UI_COPY.saveTheDate.markYourCalendar, locale)}
                  </p>
                  <h2
                    className="text-3xl text-[var(--s-ink)] leading-tight"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {cal.monthLabel} {cal.year}
                  </h2>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-serif text-4xl text-[var(--s-accent)] leading-none">
                    {String(cal.highlightDay).padStart(2, '0')}
                  </span>
                  <span className="font-sans text-[9px] tracking-[0.22em] uppercase text-[var(--s-muted)] mt-1">
                    {weekdayLabel}
                  </span>
                </div>
              </div>

              {/* Rendered monthly calendar grid */}
              <div className="grid grid-cols-7 gap-y-2.5 text-center mb-8">
                {weekdays.map((day) => (
                  <div
                    key={day}
                    className="font-sans text-[10px] tracking-[0.18em] uppercase text-[var(--s-muted)] pb-1"
                  >
                    {day}
                  </div>
                ))}
                {monthCells.map((day, idx) => {
                  const isWeddingDay = day === cal.highlightDay;
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-center h-9"
                    >
                      {day !== null && (
                        <span
                          className={`relative flex h-9 w-9 items-center justify-center rounded-full font-sans text-xs transition-all ${
                            isWeddingDay
                              ? 'bg-[var(--s-accent)] text-[var(--s-accent-ink)] font-bold shadow-[0_0_24px_rgba(216,195,165,0.45)] ring-4 ring-[var(--s-accent)]/20'
                              : 'text-[var(--s-soft)]/80'
                          }`}
                        >
                          {day}
                          {isWeddingDay && (
                            <FaHeart className="absolute -bottom-1.5 text-[8px] text-[var(--s-ink)]" />
                          )}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Primary Calendar Actions */}
              <div className="flex flex-col gap-3">
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--s-accent)] text-[var(--s-accent-ink)] py-3.5 px-6 font-sans text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[var(--s-accent-hover)] transition-colors shadow-lg"
                >
                  <FaCalendarPlus className="text-sm" />
                  <span>{pickText(UI_COPY.saveTheDate.saveGoogleCalendar, locale)}</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile(
                        cal,
                        `${toSafeSlug(config.coupleLabel)}-wedding.ics`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--s-accent)]/35 bg-current/[0.03] hover:bg-[var(--s-accent)]/15 py-2.5 px-4 font-sans text-[10px] tracking-[0.18em] uppercase text-[var(--s-soft)] transition-colors cursor-pointer"
                  >
                    <FaDownload className="text-[10px] text-[var(--s-accent)]" />
                    <span>{pickText(UI_COPY.saveTheDate.downloadIcs, locale)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--s-accent)]/35 bg-current/[0.03] hover:bg-[var(--s-accent)]/15 py-2.5 px-4 font-sans text-[10px] tracking-[0.18em] uppercase text-[var(--s-soft)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <FaCheck className="text-[10px] text-[var(--s-accent)]" />
                    ) : (
                      <FaShareAlt className="text-[10px] text-[var(--s-accent)]" />
                    )}
                    <span>{copied ? pickText(UI_COPY.saveTheDate.linkCopied, locale) : pickText(UI_COPY.saveTheDate.shareDate, locale)}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        <FloralDivider className="w-48 h-7 mx-auto text-[var(--s-accent)]/60 mb-8" />

        {/* COUPLE PROFILE */}
        {config.features.couple && (config.couple.bride.name || config.couple.groom.name) && (
          <>
            <motion.section
              id="couple-profile"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85 }}
              className="relative overflow-hidden rounded-3xl border border-[var(--s-accent)]/35 bg-[var(--s-surface)]/90 backdrop-blur-md px-6 py-9 sm:px-10 sm:py-11 shadow-[0_24px_60px_rgba(0,0,0,0.2)] mb-8"
            >
              {/* Delicate floral accents */}
              <FloralCorner className="pointer-events-none absolute -top-2 -left-2 w-24 h-24 text-[var(--s-accent)]/20" />
              <FloralCorner className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 text-[var(--s-accent)]/20 scale-[-1]" />

              <div className="relative z-10 text-center">
                {config.couple.subtitle && (
                  <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[var(--s-muted)] mb-2">
                    {config.couple.subtitle}
                  </p>
                )}
                <h2
                  className="text-4xl sm:text-5xl text-[var(--s-ink)] leading-tight mb-9"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {config.couple.heading || config.coupleLabel}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-start gap-8 sm:gap-6">
                  {[config.couple.bride, config.couple.groom].map((person, idx) => (
                    <motion.div
                      key={person.role + person.name}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.75, delay: idx * 0.12 }}
                      className={`flex flex-col items-center text-center group ${
                        idx === 1
                          ? 'order-3 sm:order-none sm:col-start-3'
                          : 'order-1 sm:order-none sm:col-start-1'
                      }`}
                    >
                      {/* Arched portrait frame */}
                      <div className="relative w-40 sm:w-44 aspect-[4/5] mb-5 p-1.5 rounded-t-full rounded-b-2xl border border-[var(--s-accent)]/45 bg-[var(--s-bg)]/40 shadow-[0_14px_34px_rgba(0,0,0,0.22)]">
                        <div className="relative w-full h-full overflow-hidden rounded-t-full rounded-b-xl bg-[var(--s-bg)]">
                          {person.avatar ? (
                            <img
                              src={person.avatar}
                              alt={`${person.name} — ${person.role}`}
                              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-3xl text-[var(--s-accent)]/70" style={{ fontFamily: 'var(--font-serif)' }}>
                              {person.name.charAt(0)}
                            </div>
                          )}
                          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[var(--s-accent)]/25 rounded-t-full rounded-b-xl" />
                        </div>
                      </div>

                      <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-[var(--s-accent)] mb-1">
                        {person.role}
                      </p>
                      <h3
                        className="text-3xl sm:text-[2.15rem] text-[var(--s-ink)] leading-snug mb-2"
                        style={{ fontFamily: 'var(--font-script)' }}
                      >
                        {person.name}
                      </h3>
                      <span className="block w-8 h-px bg-[var(--s-accent)]/40 mb-3" />
                      {person.quote && (
                        <p className="font-serif italic text-sm sm:text-[15px] text-[var(--s-soft)]/90 leading-relaxed max-w-[240px]">
                          &ldquo;{person.quote}&rdquo;
                        </p>
                      )}
                    </motion.div>
                  ))}

                  {/* Center Ampersand & Heart */}
                  <div className="order-2 sm:order-none sm:col-start-2 sm:row-start-1 flex flex-row sm:flex-col items-center justify-center gap-2 sm:gap-1.5 py-1 sm:py-0 sm:pt-24 text-[var(--s-accent)]">
                    <span className="h-px w-10 sm:w-px sm:h-8 bg-[var(--s-accent)]/30" />
                    <span
                      className="text-3xl sm:text-4xl leading-none select-none opacity-85"
                      style={{ fontFamily: 'var(--font-script)' }}
                    >
                      &amp;
                    </span>
                    <FaHeart className="text-[9px] opacity-65" />
                    <span className="h-px w-10 sm:w-px sm:h-8 bg-[var(--s-accent)]/30" />
                  </div>
                </div>
              </div>
            </motion.section>

            <FloralDivider className="w-48 h-7 mx-auto text-[var(--s-accent)]/60 mb-8" />
          </>
        )}

        {/* COMPACT COUNTDOWN STRIP */}
        {config.features.countdown && (
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-xl mx-auto grid grid-cols-4 gap-2.5 sm:gap-4 mb-8"
          >
            {[
              { label: pickText(UI_COPY.countdown.days, locale), value: timeLeft.days },
              { label: pickText(UI_COPY.countdown.hours, locale), value: timeLeft.hours },
              { label: pickText(UI_COPY.countdown.minsShort, locale), value: timeLeft.minutes },
              { label: pickText(UI_COPY.countdown.secsShort, locale), value: timeLeft.seconds },
            ].map((u) => (
              <div
                key={u.label}
                className="rounded-2xl border border-[var(--s-accent)]/25 bg-[var(--s-surface)]/80 py-4 px-2 text-center"
              >
                <div
                  className="text-2xl sm:text-4xl text-[var(--s-accent)] font-light"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {String(u.value).padStart(2, '0')}
                </div>
                <div className="font-sans text-[9px] tracking-[0.22em] uppercase text-[var(--s-muted)] mt-1">
                  {u.label}
                </div>
              </div>
            ))}
          </motion.section>
        )}

        {/* MINIMAL VENUE CARD */}
        {config.features.events && primaryEvent && (
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-xl mx-auto rounded-2xl border border-[var(--s-accent)]/25 bg-[var(--s-surface)]/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          >
            <div>
              <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-[var(--s-accent)] mb-1.5">
                {primaryEvent.dateDisplay} • {primaryEvent.timeDisplay}
              </p>
              <h3
                className="text-2xl text-[var(--s-ink)] mb-1"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {primaryEvent.venueName}
              </h3>
              <p className="font-sans text-xs text-[var(--s-muted)]">
                {primaryEvent.address}
              </p>
            </div>

            <a
              href={primaryEvent.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--s-accent)]/45 px-5 py-2.5 font-sans text-[10px] tracking-[0.2em] uppercase text-[var(--s-accent)] hover:bg-[var(--s-accent)] hover:text-[var(--s-accent-ink)] transition-colors"
            >
              <FaMapMarkerAlt className="text-[11px]" />
              <span>{primaryEvent.ctaLabel || 'Location'}</span>
            </a>
          </motion.section>
        )}

        <p className="text-center font-serif italic text-sm text-[var(--s-muted)] mt-8">
          {pickText(UI_COPY.saveTheDate.formalFollow, locale)}
        </p>
      </div>

      <Footer
        message={config.footer.message}
        tagline={config.footer.tagline}
        brandName={config.footer.brandName}
        brandUrl={config.footer.brandUrl}
      />
    </main>
  );
}
