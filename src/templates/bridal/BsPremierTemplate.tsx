import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  FaCalendarPlus,
  FaCheck,
  FaCopy,
  FaDownload,
  FaLock,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaUnlock,
} from 'react-icons/fa';
import CulturalHeaderControls from '../../components/CulturalHeaderControls';
import {
  DecorativeQrCard,
  TiletBorder,
  TiletVerticalRibbon,
} from '../../components/EthiopianMotifs';
import {
  AterWefBirdMotif,
  FloralSprigDivider,
} from '../../components/bridal/BridalMotifs';
import Footer from '../../components/Footer';
import {
  BS_PREMIER_DATA,
  BS_PREMIER_EXTRA,
  type BridalEventItem,
} from '../../config/bridalShowerTemplates';
import { useLocale } from '../../context/useLocale';
import { useColorMode } from '../../context/useColorMode';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../../utils/calendar';
import {
  formatDualDateLabel,
  formatTimeZones,
  getCountdownParts,
  toSafeSlug,
  tr,
} from '../../utils/ethiopianCalendar';
import type { LocaleCode } from '../../types/cultural';
import type { InvitationConfig, ThemeConfig } from '../../types/invitation';

interface BsPremierProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

type TabId = 'highlights' | 'travel' | 'gifts' | 'faq';

// #region Focused Subcomponents
function PrivacyPreview({
  locale,
  brideName,
  onUnlock,
}: {
  locale: LocaleCode;
  brideName: string;
  onUnlock: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16 bg-[var(--c-bg)] text-[var(--c-ink)]">
      <div className="w-full max-w-sm rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-8 text-center shadow-xl">
        <AterWefBirdMotif className="w-14 h-14 mx-auto text-[var(--c-gold)] mb-3" />
        <FaLock className="mx-auto text-sm text-[var(--c-accent)] mb-3" />
        <h2 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          {tr(locale, 'Private Ladies-Only Access', 'ለተጋበዙ እህቶች ብቻ')}
        </h2>
        <p className="font-sans text-xs opacity-75 leading-relaxed mb-6">
          {tr(
            locale,
            `Optional privacy lock keeps ${brideName}'s bridal shower details and photos hidden from public search.`,
            `የ ${brideName} ብራይዳል ሻወር መረጃ እና ፎቶዎች ለተጋበዙ ብቻ እንዲታዩ ሊቆለፍ ይችላል።`
          )}
        </p>
        <button
          type="button"
          onClick={onUnlock}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--c-accent)] py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] cursor-pointer"
        >
          <FaUnlock className="text-[11px]" />
          <span>{tr(locale, 'Exit Privacy Preview', 'ቅድመ እይታውን ክፈት')}</span>
        </button>
      </div>
    </div>
  );
}

function TraditionEventCard({
  event,
  locale,
  note,
  isOpen,
  onToggle,
}: {
  event: BridalEventItem;
  locale: LocaleCode;
  note?: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 flex flex-col justify-between gap-4">
      <div className="space-y-1.5">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
          {event.timeDisplay[locale]}
        </p>
        <h3 className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
          {event.title[locale]}
        </h3>
        <p className="font-sans text-xs font-semibold">{event.venue[locale]}</p>
        <p className="font-sans text-xs opacity-75">{event.note[locale]}</p>
      </div>
      {note && (
        <div className="space-y-2">
          <button
            type="button"
            onClick={onToggle}
            className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--c-accent)] hover:underline cursor-pointer"
          >
            {isOpen ? tr(locale, 'Hide Note', 'ደብቅ') : tr(locale, 'Tradition & Entry Note', 'የባህል እና መግቢያ ማስታወሻ')}
          </button>
          {isOpen && (
            <p className="rounded-xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-3.5 py-2.5 font-sans text-xs leading-relaxed opacity-85">
              {note}
            </p>
          )}
        </div>
      )}
    </article>
  );
}

function PremierInfoTabs({ locale }: { locale: LocaleCode }) {
  const [tab, setTab] = useState<TabId>('highlights');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const tabs: { id: TabId; label: string }[] = [
    { id: 'highlights', label: tr(locale, 'Highlights', 'ድምቀቶች') },
    { id: 'travel', label: tr(locale, 'Parking & Live', 'ቦታ እና ቀጥታ') },
    { id: 'gifts', label: tr(locale, 'Gifts', 'ስጦታ') },
    { id: 'faq', label: tr(locale, 'FAQ', 'ጥያቄዎች') },
  ];

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap gap-2 justify-center">
        {tabs.map((item) => {
          const active = tab === item.id;
          const cls = active
            ? 'bg-[var(--c-accent)] text-[var(--c-accent-ink)] border-[var(--c-accent)]'
            : 'bg-[var(--c-surface-alt)] border-[var(--c-border)] opacity-80';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full border px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer ${cls}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === 'highlights' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BS_PREMIER_DATA.highlights.map((h) => (
            <div key={h.title.en} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-5 space-y-1.5">
              <h4 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>{h.title[locale]}</h4>
              <p className="font-sans text-xs opacity-80 leading-relaxed">{h.description[locale]}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'travel' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BS_PREMIER_EXTRA.travelItems.map((item) => (
            <div key={item.title.en} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-5 space-y-1.5">
              <h4 className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>{item.title[locale]}</h4>
              <p className="font-sans text-xs opacity-80 leading-relaxed">{item.detail[locale]}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'gifts' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BS_PREMIER_EXTRA.giftMethods.map((gift) => (
            <div key={gift.id} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-5 flex flex-col justify-between gap-3">
              <div>
                <span className="inline-block rounded-full bg-[var(--c-gold)]/18 px-2.5 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--c-gold)] mb-2">
                  {gift.region[locale]}
                </span>
                <h4 className="font-sans text-sm font-semibold">{gift.label[locale]}</h4>
                <p className="font-sans text-xs opacity-70">{gift.accountName}</p>
                <p className="font-sans text-xs font-mono mt-1.5">{gift.value}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(gift.id, gift.value)}
                className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider cursor-pointer"
              >
                {copiedId === gift.id ? <FaCheck className="text-[var(--c-gold)]" /> : <FaCopy />}
                <span>{copiedId === gift.id ? tr(locale, 'Copied', 'ተቀድቷል') : tr(locale, 'Copy', 'ቅዳ')}</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'faq' && (
        <div className="space-y-3">
          {BS_PREMIER_EXTRA.faqs.map((faq) => (
            <div key={faq.q.en} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-4 space-y-1">
              <p className="font-sans text-xs font-semibold">{faq.q[locale]}</p>
              <p className="font-sans text-xs opacity-80 leading-relaxed">{faq.a[locale]}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function PremierSubEventRsvp({
  locale,
  onAddWish,
}: {
  locale: LocaleCode;
  onAddWish: (author: string, message: string) => void;
}) {
  const [name, setName] = useState('');
  const [selected, setSelected] = useState<string[]>(['bsp-aterwef', 'bsp-dinner']);
  const [dietary, setDietary] = useState('standard');
  const [channel, setChannel] = useState('telegram');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleEv = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (note.trim()) onAddWish(name.trim(), note.trim());
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-8 text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--c-accent)] text-[var(--c-accent-ink)]">
          <FaCheck />
        </div>
        <h3 className="text-3xl" style={{ fontFamily: 'var(--font-display)' }}>
          {tr(locale, `RSVP Received, ${name}`, `ምላሽሽ ደርሶናል፣ ${name}`)}
        </h3>
        <p className="font-sans text-xs opacity-80">
          {tr(locale, `Confirmed for ${selected.length} event(s) via ${channel.toUpperCase()} (demo).`, `ለ ${selected.length} መርሐ ግብር ተረጋግጧል (ማሳያ)።`)}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="rounded-full border border-[var(--c-accent)] px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--c-accent)] cursor-pointer"
        >
          {tr(locale, 'Edit Response', 'ምላሽ አስተካክይ')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 space-y-5">
      <div className="text-center space-y-1">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
          {tr(locale, 'Smart Sub-Event RSVP', 'የመገኘት ማረጋገጫ (RSVP)')}
        </p>
        <h3 className="text-3xl sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
          {tr(locale, 'Choose Events, Diet & Wish', 'መርሐ ግብር፣ ምግብ እና ምኞት ይምረጡ')}
        </h3>
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {BS_PREMIER_DATA.events.map((ev) => {
          const active = selected.includes(ev.id);
          const cls = active
            ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
            : 'border-[var(--c-border)] bg-[var(--c-surface-alt)] opacity-80';
          return (
            <button key={ev.id} type="button" onClick={() => toggleEv(ev.id)} aria-pressed={active} className={`rounded-full border px-4 py-2 font-sans text-xs font-semibold cursor-pointer ${cls}`}>
              {ev.title[locale]}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={tr(locale, 'Your name *', 'ስምሽ *')} className="rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]" />
        <select value={dietary} onChange={(e) => setDietary(e.target.value)} aria-label="Dietary preference" className="rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]">
          <option value="standard">{tr(locale, 'Standard / Traditional', 'መደበኛ / ባህላዊ')}</option>
          <option value="fasting">{tr(locale, 'Fasting / Vegan', 'የጾም / ቪጋን')}</option>
          <option value="halal">{tr(locale, 'Halal', 'ሐላል')}</option>
        </select>
        <select value={channel} onChange={(e) => setChannel(e.target.value)} aria-label="Reminder channel" className="rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]">
          <option value="telegram">{tr(locale, 'Remind via Telegram', 'በቴሌግራም')}</option>
          <option value="whatsapp">{tr(locale, 'Remind via WhatsApp', 'በዋትስአፕ')}</option>
          <option value="livestream">{tr(locale, 'Diaspora / Livestream', 'በቀጥታ ስርጭት')}</option>
        </select>
      </div>

      <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder={BS_PREMIER_DATA.advicePrompt[locale]} className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)] resize-none" />

      <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--c-accent)] py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] cursor-pointer">
        <FaPaperPlane className="text-xs" />
        <span>{tr(locale, 'Confirm RSVP', 'ምላሽ አረጋግጥ')}</span>
      </button>
    </form>
  );
}
// #endregion

// #region Sisterhood Full Suite (Premier Bridal Shower)
export default function BsPremierTemplate({ config, theme }: BsPremierProps) {
  const data = BS_PREMIER_DATA;
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [lockedPreview, setLockedPreview] = useState(false);
  const [openGuideId, setOpenGuideId] = useState<string | null>(null);
  const [wishes, setWishes] = useState(data.wishes);
  const [timeLeft, setTimeLeft] = useState(() => getCountdownParts(config.countdown.targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getCountdownParts(config.countdown.targetDate)), 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetDate]);

  const dualDate = useMemo(() => formatDualDateLabel(config.countdown.targetDate, locale), [config.countdown.targetDate, locale]);
  const tzTimes = useMemo(() => formatTimeZones(config.countdown.targetDate, locale), [config.countdown.targetDate, locale]);
  const cal = config.calendarEvent;
  const googleCalUrl = useMemo(() => (cal ? buildGoogleCalendarUrl(cal) : '#'), [cal]);

  if (lockedPreview) {
    return (
      <div className="cultural-theme-bs-premier" data-mode={mode} lang={locale}>
        <PrivacyPreview locale={locale} brideName={config.coupleLabel} onUnlock={() => setLockedPreview(false)} />
      </div>
    );
  }

  return (
    <div
      className="cultural-theme-bs-premier relative min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <TiletVerticalRibbon className="hidden xl:block fixed left-2 top-1/2 -translate-y-1/2 w-5 h-72 text-[var(--c-accent)] opacity-35 pointer-events-none" />
      <TiletVerticalRibbon className="hidden xl:block fixed right-2 top-1/2 -translate-y-1/2 w-5 h-72 text-[var(--c-gold)] opacity-35 pointer-events-none" />

      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <AterWefBirdMotif className="w-7 h-7 text-[var(--c-gold)] shrink-0" />
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] truncate">{data.eyebrowLabel[locale]}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLockedPreview(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider cursor-pointer"
            >
              <FaLock className="text-[9px] text-[var(--c-gold)]" />
              <span>{tr(locale, 'Lock Preview', 'ቁልፍ')}</span>
            </button>
            <CulturalHeaderControls locale={locale} mode={mode} onToggleLocale={setLocale} onToggleMode={toggleMode} />
          </div>
        </div>
      </header>

      <TiletBorder accentClass="text-[var(--c-accent)]" className="border-b border-[var(--c-border)] py-1.5" />

      <main className="max-w-5xl mx-auto px-5 sm:px-6 py-12 space-y-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="lg:col-span-7 space-y-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">{data.tagline[locale]}</p>
            <h1 className="text-5xl sm:text-6xl leading-[1.02]" style={{ fontFamily: 'var(--font-display)' }}>{config.hero.signature}</h1>
            <FloralSprigDivider className="w-48 h-6 text-[var(--c-gold)]" />
            <p className="font-sans text-sm sm:text-base leading-relaxed opacity-85 max-w-xl">{data.heroMessage[locale]}</p>
            <p className="font-sans text-xs italic opacity-75">{data.hostNote[locale]}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg pt-1">
              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">{tr(locale, 'Ethiopian Calendar', 'የኢትዮጵያ ቀን')}</p>
                <p className="font-sans text-xs font-semibold mt-1">{dualDate.ethiopian}</p>
                <p className="font-sans text-[10px] opacity-70 mt-0.5">{tr(locale, 'Addis Ababa', 'አዲስ አበባ')}: {tzTimes.addisTime}</p>
              </div>
              <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-3">
                <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">{tr(locale, 'Gregorian & Your Zone', 'የአውሮፓውያን እና ሰዓት')}</p>
                <p className="font-sans text-xs font-semibold mt-1">{dualDate.gregorian}</p>
                <p className="font-sans text-[10px] opacity-70 mt-0.5">{tzTimes.localZone}: {tzTimes.localTime}</p>
              </div>
            </div>

            {cal && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a href={googleCalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--c-accent)] px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)]">
                  <FaCalendarPlus />
                  <span>{tr(locale, 'Google Calendar', 'Google ካሌንደር')}</span>
                </a>
                <button type="button" onClick={() => downloadIcsFile(cal, `${toSafeSlug(config.coupleLabel)}.ics`)} className="inline-flex items-center gap-2 rounded-full border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer">
                  <FaDownload className="text-[var(--c-gold)]" />
                  <span>.ICS</span>
                </button>
              </div>
            )}
          </motion.div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm aspect-[3/4] rounded-[2rem] border border-[var(--c-gold)]/55 p-2 bg-[var(--c-surface)] shadow-2xl">
              <img src={config.backgroundImage} alt={config.coupleLabel} className="w-full h-full object-cover object-top rounded-[1.6rem]" />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] px-4 py-6 grid grid-cols-4 gap-2 text-center">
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

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.events.map((ev) => (
            <TraditionEventCard
              key={ev.id}
              event={ev}
              locale={locale}
              note={BS_PREMIER_EXTRA.traditionByEvent[ev.id]?.[locale]}
              isOpen={openGuideId === ev.id}
              onToggle={() => setOpenGuideId((prev) => (prev === ev.id ? null : ev.id))}
            />
          ))}
        </section>

        <PremierInfoTabs locale={locale} />

        <PremierSubEventRsvp
          locale={locale}
          onAddWish={(author, message) =>
            setWishes((prev) => [{ id: `bsp-${Date.now()}`, author, message: { en: message, am: message } }, ...prev])
          }
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 space-y-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)]">
              {tr(locale, 'Sisterhood Wishes Wall', 'የእህቶች ምኞት ግድግዳ')}
            </p>
            <div className="space-y-3">
              {wishes.map((w) => (
                <div key={w.id} className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-3">
                  <p className="font-sans text-xs font-semibold mb-0.5">{w.author}</p>
                  <p className="font-sans text-xs opacity-80 leading-relaxed">{w.message[locale]}</p>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-[var(--c-border)]">
              <h4 className="text-2xl mb-1" style={{ fontFamily: 'var(--font-display)' }}>{BS_PREMIER_EXTRA.thankYouTitle[locale]}</h4>
              <p className="font-sans text-xs opacity-80 leading-relaxed">{BS_PREMIER_EXTRA.thankYouMessage[locale]}</p>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)]">
              {tr(locale, 'Shared Album & Entry QR', 'የጋራ ፎቶ አልበም QR')}
            </p>
            <DecorativeQrCard
              seed={`bs-premier-${config.id || 'rahel'}`}
              label={config.coupleLabel}
              sublabel={tr(locale, 'Scan to upload photos (demo)', 'ፎቶ ለመጫን ይቃኙ')}
            />
          </div>
        </section>

        <section className="rounded-3xl border border-[var(--c-border)] overflow-hidden bg-[var(--c-surface)]">
          <iframe
            title={`${config.eventsSection.map.venueName} Map`}
            src={config.eventsSection.map.embedUrl}
            loading="lazy"
            className="w-full h-[260px] border-0"
            style={{ filter: theme.mapFilter }}
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--c-border)]">
            <div>
              <p className="font-sans text-xs font-semibold">{config.eventsSection.map.venueName}</p>
              <p className="font-sans text-[11px] opacity-70">{config.eventsSection.map.address}</p>
            </div>
            <a href={config.eventsSection.map.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)]">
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
