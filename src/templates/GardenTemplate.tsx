import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { FaLeaf, FaMapMarkerAlt } from 'react-icons/fa';
import Footer from '../components/Footer';
import type { InvitationConfig } from '../types/invitation';

interface TemplateProps {
  config: InvitationConfig;
}

function getInlineCountdown(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function GardenTemplate({ config }: TemplateProps) {
  const [timeLeft, setTimeLeft] = useState(() => getInlineCountdown(config.countdown.targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getInlineCountdown(config.countdown.targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [config.countdown.targetDate]);

  return (
    <main className="min-h-screen bg-[#f6f2ea] text-[#273028] selection:bg-[#5c7056]/20">
      {/* HERO: Bright airy paper with centered arched portrait */}
      <section className="px-6 pt-16 pb-16 sm:pt-24 sm:pb-20 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-[#5c7056] mb-4">
            {config.hero.eyebrow || 'Together With Their Families'}
          </p>

          <h1
            className="text-5xl sm:text-7xl font-normal text-[#273028] tracking-tight mb-3"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {config.hero.signature}
          </h1>

          <p className="font-serif italic text-base sm:text-lg text-[#5a675c] mb-10">
            {config.hero.dateLine || config.countdown.eventReminder}
          </p>

          {/* Tall Arch-Framed Portrait */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] aspect-[3/4] p-2.5 border border-[#5c7056]/35 rounded-t-full rounded-b-2xl bg-[#fbf9f4] shadow-[0_24px_60px_rgba(39,48,40,0.1)] mb-10">
            <img
              src={config.backgroundImage}
              alt={config.coupleLabel}
              className="w-full h-full object-cover rounded-t-full rounded-b-xl"
            />
          </div>

          <p className="max-w-lg mx-auto font-serif text-lg leading-relaxed text-[#3d493f]">
            {config.hero.message}
          </p>
        </motion.div>
      </section>

      {/* INLINE THIN-RULED COUNTDOWN */}
      {config.features.countdown && (
        <section className="px-6 py-12 border-y border-[#5c7056]/20 bg-[#efe9dd]/55">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#5c7056] mb-6">
              Counting Down To Garden Vows
            </p>
            <div className="grid grid-cols-4 divide-x divide-[#5c7056]/25">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Mins', value: timeLeft.minutes },
                { label: 'Secs', value: timeLeft.seconds },
              ].map((u) => (
                <div key={u.label} className="px-2">
                  <div
                    className="text-3xl sm:text-5xl text-[#273028] font-normal"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {String(u.value).padStart(2, '0')}
                  </div>
                  <div className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#6f7c70] mt-1.5">
                    {u.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEW SECTION: WEDDING DAY SCHEDULE TIMELINE */}
      {config.features.schedule && config.schedule && (
        <section className="px-6 py-24 max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <FaLeaf className="mx-auto text-[#5c7056]/70 text-lg mb-4" />
            <h2
              className="text-4xl sm:text-5xl text-[#273028] mb-3"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {config.schedule.heading}
            </h2>
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#6f7c70]">
              {config.schedule.subtitle}
            </p>
          </div>

          <div className="relative pl-8 sm:pl-0">
            {/* Vertical stem */}
            <div className="absolute left-3 sm:left-1/2 sm:-translate-x-px top-2 bottom-2 w-px bg-[#5c7056]/30" />

            <div className="space-y-10">
              {config.schedule.items.map((item, idx) => {
                const isRight = idx % 2 === 0;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.08 }}
                    className={`relative sm:w-1/2 ${
                      isRight ? 'sm:ml-auto sm:pl-10 sm:text-left' : 'sm:mr-auto sm:pr-10 sm:text-right'
                    }`}
                  >
                    {/* Dot on timeline */}
                    <span
                      className={`absolute top-1.5 -left-[25px] h-3 w-3 rounded-full bg-[#5c7056] ring-4 ring-[#f6f2ea] ${
                        isRight ? 'sm:left-[-6px]' : 'sm:left-auto sm:right-[-6px]'
                      }`}
                    />
                    <p className="font-sans text-xs tracking-[0.2em] uppercase text-[#5c7056] font-semibold mb-1">
                      {item.time}
                    </p>
                    <h3
                      className="text-2xl text-[#273028] mb-1"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm text-[#5a675c] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* EVENT DETAILS (Clean airy cards — intentionally NO embedded map) */}
      {config.features.events && (
        <section className="px-6 py-20 bg-[#efe9dd]/65 border-y border-[#5c7056]/15">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <h2
                className="text-4xl sm:text-5xl text-[#273028] mb-3"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {config.eventsSection.heading}
              </h2>
              <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#6f7c70]">
                {config.eventsSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {config.eventsSection.events.map((event) => (
                <div
                  key={event.title}
                  className="bg-[#fbf9f4] border border-[#5c7056]/25 rounded-[2rem] p-9 text-center shadow-[0_14px_35px_rgba(39,48,40,0.06)] flex flex-col items-center"
                >
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#5c7056] mb-3">
                    {event.title}
                  </p>
                  <p
                    className="text-2xl text-[#273028] mb-1"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {event.dateDisplay}
                  </p>
                  <p className="font-serif italic text-base text-[#5c7056] mb-5">
                    {event.timeDisplay}
                  </p>
                  <p className="font-sans text-sm font-medium text-[#273028]">
                    {event.venueName}
                  </p>
                  <p className="font-sans text-xs text-[#6f7c70] mt-1 mb-7">
                    {event.address}
                  </p>
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-2 rounded-full bg-[#5c7056] text-[#f6f2ea] px-6 py-2.5 font-sans text-[11px] tracking-[0.2em] uppercase hover:bg-[#495a44] transition-colors"
                  >
                    <FaMapMarkerAlt className="text-[11px]" />
                    <span>{event.ctaLabel || 'Open Map'}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEW SECTION: DRESS CODE & COLOR PALETTE */}
      {config.features.dressCode && config.dressCode && (
        <section className="px-6 py-24 max-w-2xl mx-auto text-center">
          <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#5c7056] mb-3">
            {config.dressCode.subtitle}
          </p>
          <h2
            className="text-4xl sm:text-5xl text-[#273028] mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {config.dressCode.heading}
          </h2>
          <p className="font-serif italic text-xl text-[#4f5c51] mb-3">
            {config.dressCode.title}
          </p>
          <p className="font-sans text-sm text-[#6f7c70] max-w-md mx-auto leading-relaxed mb-10">
            {config.dressCode.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {config.dressCode.swatches.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center gap-2">
                <div
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-[#273028]/15 shadow-sm"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-sans text-[10px] tracking-[0.18em] uppercase text-[#5a675c]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* NEW LAYOUT: 2-COLUMN POLAROID GALLERY */}
      {config.features.gallery && config.gallery.items.length > 0 && (
        <section className="px-6 pt-8 pb-28 max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2
              className="text-4xl sm:text-5xl text-[#273028] mb-2"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {config.gallery.heading}
            </h2>
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#6f7c70]">
              {config.gallery.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
            {config.gallery.items.map((item, idx) => (
              <motion.figure
                key={item.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: (idx % 2) * 0.1 }}
                className={`bg-[#fffdf9] p-3.5 pb-6 shadow-[0_18px_40px_rgba(39,48,40,0.09)] border border-[#5c7056]/15 transition-transform duration-500 hover:rotate-0 ${
                  idx % 2 === 0 ? 'sm:-rotate-1' : 'sm:rotate-1 sm:mt-10'
                }`}
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#efe9dd]">
                  <img
                    src={item.src}
                    alt={item.caption || item.date}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-4 text-center">
                  <p className="font-serif italic text-base text-[#273028]">
                    {item.caption || item.date}
                  </p>
                  <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#6f7c70] mt-0.5">
                    {item.date}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>
      )}

      <Footer
        message={config.footer.message}
        tagline={config.footer.tagline}
        brandName={config.footer.brandName}
        brandUrl={config.footer.brandUrl}
      />
    </main>
  );
}
