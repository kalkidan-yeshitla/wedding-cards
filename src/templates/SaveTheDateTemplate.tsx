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
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(config.countdown.targetDate));
  const [copied, setCopied] = useState(false);

  const cal = config.calendarEvent;
  const monthCells = useMemo(
    () => (cal ? buildMonthGrid(cal.year, cal.monthIndex) : []),
    [cal]
  );

  const weekdayLabel = useMemo(
    () =>
      cal
        ? new Date(cal.year, cal.monthIndex, cal.highlightDay).toLocaleDateString('en-US', {
            weekday: 'long',
          })
        : '',
    [cal]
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
    <main className="min-h-screen bg-[#0e1726] text-[#f5f2eb] relative overflow-hidden">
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
        <div className="absolute inset-0 bg-[#0e1726]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e1726]/75 via-[#0e1726]/35 to-[#0e1726]" />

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
            className="inline-flex items-center gap-2.5 rounded-full bg-[#d8c3a5] text-[#0e1726] px-8 py-3.5 font-sans text-xs tracking-[0.22em] uppercase font-semibold hover:bg-[#e8d8c2] transition-all shadow-[0_14px_35px_rgba(0,0,0,0.35)]"
          >
            <FaCalendarPlus className="text-sm" />
            <span>Save to Calendar</span>
          </a>

          <motion.div
            className="mt-12 flex flex-col items-center gap-2 text-[#d8c3a5]/70"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase">
              Scroll Down
            </span>
            <FaChevronDown className="text-xs" />
          </motion.div>
        </motion.div>
      </section>

      {/* ================= CALENDAR & DETAILS ================= */}
      <div className="relative z-10 max-w-xl mx-auto px-5 pt-10 pb-20">
        {/* Subtle midnight radial ambient glow */}
        <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[560px] h-[420px] bg-[#d8c3a5]/8 blur-[120px] rounded-full -z-10" />

        {/* CENTERPIECE: FLORAL CALENDAR POSTCARD */}
        {cal && (
          <motion.section
            id="calendar-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative overflow-hidden rounded-3xl border border-[#d8c3a5]/35 bg-[#142035]/88 backdrop-blur-md p-6 sm:p-9 shadow-[0_28px_70px_rgba(0,0,0,0.5)] mb-8 scroll-mt-10"
          >
            {/* Delicate inner floral accents */}
            <FloralCorner className="pointer-events-none absolute -top-2 -right-2 w-24 h-24 text-[#d8c3a5]/25 -scale-x-100" />
            <FloralCorner className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 text-[#d8c3a5]/20 -scale-y-100" />

            <div className="relative z-10">
              {/* Card header */}
              <div className="flex items-center justify-between border-b border-[#d8c3a5]/20 pb-4 mb-6">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#8e9aaf]">
                    Mark Your Calendar
                  </p>
                  <h2
                    className="text-3xl text-[#f5f2eb] leading-tight"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {cal.monthLabel} {cal.year}
                  </h2>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-serif text-4xl text-[#d8c3a5] leading-none">
                    {String(cal.highlightDay).padStart(2, '0')}
                  </span>
                  <span className="font-sans text-[9px] tracking-[0.22em] uppercase text-[#8e9aaf] mt-1">
                    {weekdayLabel}
                  </span>
                </div>
              </div>

              {/* Rendered monthly calendar grid */}
              <div className="grid grid-cols-7 gap-y-2.5 text-center mb-8">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="font-sans text-[10px] tracking-[0.18em] uppercase text-[#8e9aaf] pb-1"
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
                              ? 'bg-[#d8c3a5] text-[#0e1726] font-bold shadow-[0_0_24px_rgba(216,195,165,0.45)] ring-4 ring-[#d8c3a5]/20'
                              : 'text-[#d8cfc0]/75'
                          }`}
                        >
                          {day}
                          {isWeddingDay && (
                            <FaHeart className="absolute -bottom-1.5 text-[8px] text-[#f5f2eb]" />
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
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#d8c3a5] text-[#0e1726] py-3.5 px-6 font-sans text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#e7d6be] transition-colors shadow-lg"
                >
                  <FaCalendarPlus className="text-sm" />
                  <span>Save to Google Calendar</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile(
                        cal,
                        `${config.coupleLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-wedding.ics`
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d8c3a5]/35 bg-white/[0.03] hover:bg-[#d8c3a5]/15 py-2.5 px-4 font-sans text-[10px] tracking-[0.18em] uppercase text-[#d8cfc0] transition-colors cursor-pointer"
                  >
                    <FaDownload className="text-[10px] text-[#d8c3a5]" />
                    <span>Apple / Outlook (.ics)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d8c3a5]/35 bg-white/[0.03] hover:bg-[#d8c3a5]/15 py-2.5 px-4 font-sans text-[10px] tracking-[0.18em] uppercase text-[#d8cfc0] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <FaCheck className="text-[10px] text-[#d8c3a5]" />
                    ) : (
                      <FaShareAlt className="text-[10px] text-[#d8c3a5]" />
                    )}
                    <span>{copied ? 'Link Copied' : 'Share Date'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        <FloralDivider className="w-48 h-7 mx-auto text-[#d8c3a5]/60 mb-8" />

        {/* COMPACT COUNTDOWN STRIP */}
        {config.features.countdown && (
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-4 gap-2.5 sm:gap-4 mb-8"
          >
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Mins', value: timeLeft.minutes },
              { label: 'Secs', value: timeLeft.seconds },
            ].map((u) => (
              <div
                key={u.label}
                className="rounded-2xl border border-[#d8c3a5]/25 bg-[#142035]/65 py-4 px-2 text-center"
              >
                <div
                  className="text-2xl sm:text-4xl text-[#d8c3a5] font-light"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {String(u.value).padStart(2, '0')}
                </div>
                <div className="font-sans text-[9px] tracking-[0.22em] uppercase text-[#8e9aaf] mt-1">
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
            className="rounded-2xl border border-[#d8c3a5]/25 bg-[#142035]/65 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          >
            <div>
              <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#d8c3a5] mb-1.5">
                {primaryEvent.dateDisplay} • {primaryEvent.timeDisplay}
              </p>
              <h3
                className="text-2xl text-[#f5f2eb] mb-1"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {primaryEvent.venueName}
              </h3>
              <p className="font-sans text-xs text-[#8e9aaf]">
                {primaryEvent.address}
              </p>
            </div>

            <a
              href={primaryEvent.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-[#d8c3a5]/45 px-5 py-2.5 font-sans text-[10px] tracking-[0.2em] uppercase text-[#d8c3a5] hover:bg-[#d8c3a5] hover:text-[#0e1726] transition-colors"
            >
              <FaMapMarkerAlt className="text-[11px]" />
              <span>{primaryEvent.ctaLabel || 'Location'}</span>
            </a>
          </motion.section>
        )}

        <p className="text-center font-serif italic text-sm text-[#8e9aaf] mt-8">
          Formal invitation with full schedule to follow.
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
