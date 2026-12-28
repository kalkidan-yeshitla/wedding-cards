import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FaCopy, FaCheck, FaGift } from 'react-icons/fa';
import EventDetails from '../components/EventDetails';
import Guestbook from '../components/Guestbook';
import Footer from '../components/Footer';
import { useLocale } from '../context/useLocale';
import { UI_COPY, pickText } from '../config/locales/uiCopy';
import type { InvitationConfig, ThemeConfig } from '../types/invitation';

interface TemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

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

export default function HeritageTemplate({ config, theme }: TemplateProps) {
  const { locale } = useLocale();
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(config.countdown.targetDate));
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(config.countdown.targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [config.countdown.targetDate]);

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // Clipboard may be blocked
    }
  };

  return (
    <main className="min-h-screen bg-[var(--h-bg)] text-[var(--h-ink)] relative overflow-hidden transition-colors duration-300">
      {/* Subtle ornate outer double border frame */}
      <div className="pointer-events-none fixed inset-2 sm:inset-4 border border-[var(--h-gold)]/25 z-0" />
      <div className="pointer-events-none fixed inset-3.5 sm:inset-6 border border-[var(--h-gold)]/12 z-0" />

      <div className="relative z-10">
        {/* HERO: Regal Oval Gold-Framed Portrait with Bilingual Greeting */}
        <section className="px-6 pt-16 pb-20 sm:pt-24 sm:pb-24 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="font-sans text-xs tracking-[0.26em] text-[var(--h-gold)] mb-2">
              {config.hero.eyebrow || 'እንኳን ደስ አለዎት'}
            </p>
            <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[var(--h-sand)]/85 mb-10">
              {pickText(UI_COPY.heritage.inTheName, locale)}
            </p>

            {/* Ornate Oval Gold Portrait Frame */}
            <div className="relative mx-auto w-[270px] sm:w-[320px] aspect-[3/4] mb-10">
              <div className="absolute -inset-3 rounded-full border border-[var(--h-gold)]/45" />
              <div className="absolute -inset-1.5 rounded-full border-2 border-[var(--h-gold)]/75" />
              <div className="w-full h-full rounded-full overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.35)] bg-[var(--h-surface)]">
                <img
                  src={config.backgroundImage}
                  alt={config.coupleLabel}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <h1
              className="text-5xl sm:text-7xl text-[var(--h-gold)] mb-4"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {config.hero.signature}
            </h1>

            {/* Diamond divider */}
            <div className="flex items-center justify-center gap-3 my-5">
              <span className="w-16 h-px bg-[var(--h-gold)]/40" />
              <span className="w-2 h-2 rotate-45 border border-[var(--h-gold)]" />
              <span className="w-16 h-px bg-[var(--h-gold)]/40" />
            </div>

            <p className="max-w-lg mx-auto font-serif italic text-lg text-[var(--h-ink)]/90 leading-relaxed mb-4">
              {config.hero.message}
            </p>
            <p className="font-sans text-xs tracking-[0.28em] uppercase text-[var(--h-sand)]/85">
              {config.countdown.eventReminder}
            </p>
          </motion.div>
        </section>

        {/* DIAMOND GOLD COUNTDOWN STRIP */}
        {config.features.countdown && (
          <section className="px-6 py-12 bg-[var(--h-surface)]/80 border-y border-[var(--h-gold)]/25">
            <div className="max-w-3xl mx-auto grid grid-cols-4 gap-3 sm:gap-6 text-center">
              {[
                { label: pickText(UI_COPY.countdown.days, locale), value: timeLeft.days },
                { label: pickText(UI_COPY.countdown.hours, locale), value: timeLeft.hours },
                { label: pickText(UI_COPY.countdown.minutes, locale), value: timeLeft.minutes },
                { label: pickText(UI_COPY.countdown.seconds, locale), value: timeLeft.seconds },
              ].map((u) => (
                <div key={u.label} className="flex flex-col items-center">
                  <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center mb-3">
                    <span className="absolute inset-1.5 rotate-45 border border-[var(--h-gold)]/55 bg-[var(--h-bg)]" />
                    <span
                      className="relative z-10 text-xl sm:text-2xl text-[var(--h-gold)]"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {String(u.value).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[var(--h-sand)]/85">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EVENTS + DARK EMERALD MAP */}
        {config.features.events && (
          <EventDetails
            heading={config.eventsSection.heading}
            subtitle={config.eventsSection.subtitle}
            events={config.eventsSection.events}
            map={config.eventsSection.map}
            showMap={config.features.map}
            mapFilter={theme.mapFilter}
          />
        )}

        {/* NEW SECTION: BLESSING & GIFT DETAILS (with copyable account numbers) */}
        {config.features.gifts && config.gifts && (
          <section className="px-6 py-16 max-w-2xl mx-auto text-center">
            <div className="border-2 border-[var(--h-gold)]/40 bg-[var(--h-card)] p-8 sm:p-12 relative">
              <div className="pointer-events-none absolute inset-2 border border-[var(--h-gold)]/20" />
              <div className="relative z-10">
                <FaGift className="mx-auto text-[var(--h-gold)] text-xl mb-4" />
                <h2
                  className="text-4xl sm:text-5xl text-[var(--h-gold)] mb-2"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {config.gifts.heading}
                </h2>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--h-sand)]/80 mb-6">
                  {config.gifts.subtitle}
                </p>
                <p className="font-serif italic text-base sm:text-lg text-[var(--h-ink)]/90 max-w-md mx-auto leading-relaxed mb-8">
                  {config.gifts.message}
                </p>

                <div className="space-y-4 text-left">
                  {config.gifts.details.map((detail, idx) => (
                    <div
                      key={detail.label}
                      className="flex items-center justify-between gap-4 border border-[var(--h-gold)]/30 bg-[var(--h-bg)]/85 px-5 py-4"
                    >
                      <div>
                        <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[var(--h-gold)] mb-1">
                          {detail.label}
                        </p>
                        <p className="font-serif text-lg text-[var(--h-ink)]">
                          {detail.accountNumber}
                        </p>
                        <p className="font-sans text-xs text-[var(--h-sand)]/75">
                          {detail.accountName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(detail.accountNumber, idx)}
                        className="inline-flex items-center gap-1.5 border border-[var(--h-gold)]/50 px-3.5 py-2 font-sans text-[10px] tracking-[0.18em] uppercase text-[var(--h-gold)] hover:bg-[var(--h-gold)] hover:text-[var(--h-gold-ink)] transition-colors cursor-pointer shrink-0"
                      >
                        {copiedIdx === idx ? <FaCheck /> : <FaCopy />}
                        <span>{copiedIdx === idx ? pickText(UI_COPY.heritage.copied, locale) : pickText(UI_COPY.heritage.copy, locale)}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SIMPLIFIED TEXT-ONLY GUESTBOOK (No photo upload in this edition) */}
        {config.features.guestbook && (
          <Guestbook
            heading={config.guestbook.heading}
            subtitle={config.guestbook.subtitle}
            deliveryLabel={config.guestbook.deliveryLabel}
            coupleLabel={config.coupleLabel}
            quickWishes={config.guestbook.quickWishes}
            apiEndpoint={config.guestbook.apiEndpoint}
            allowPhotos={false}
          />
        )}

        <Footer
          message={config.footer.message}
          tagline={config.footer.tagline}
          brandName={config.footer.brandName}
          brandUrl={config.footer.brandUrl}
        />
      </div>
    </main>
  );
}
