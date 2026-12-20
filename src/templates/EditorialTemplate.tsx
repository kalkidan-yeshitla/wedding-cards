import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import { FaArrowRight, FaCheck } from 'react-icons/fa';
import Footer from '../components/Footer';
import type { InvitationConfig, ThemeConfig } from '../types/invitation';

interface TemplateProps {
  config: InvitationConfig;
  theme: ThemeConfig;
}

export default function EditorialTemplate({ config, theme }: TemplateProps) {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState('1');
  const [meal, setMeal] = useState(config.rsvp?.mealOptions[0] || '');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rsvpDone, setRsvpDone] = useState(false);

  const handleRsvpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || isSubmitting) return;
    setIsSubmitting(true);

    const summary =
      attending === 'yes'
        ? `RSVP: ATTENDING (${guestCount} guest${guestCount === '1' ? '' : 's'}) • Meal: ${meal}${note ? ` • Note: ${note}` : ''}`
        : `RSVP: UNABLE TO ATTEND${note ? ` • Note: ${note}` : ''}`;

    try {
      await fetch(config.rsvp?.apiEndpoint || '/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: guestName.trim(),
          message: summary,
          couple: config.coupleLabel,
        }),
      });
    } catch {
      // Demo preview fallback — still show graceful confirmation
    }

    setIsSubmitting(false);
    setRsvpDone(true);
  };

  return (
    <main className="min-h-screen bg-[#fbf7f4] text-[#26181c] font-sans">
      {/* TOP MAGAZINE MASTHEAD */}
      <header className="border-b border-[#26181c]/15 px-6 py-4 flex items-center justify-between text-[10px] tracking-[0.3em] uppercase text-[#5a3c44]">
        <span>Issue No. 01</span>
        <span className="font-semibold text-[#732236]">{config.coupleLabel}</span>
        <span>{config.hero.dateLine || 'Special Edition'}</span>
      </header>

      {/* HERO: Sharp Split-Screen Vogue-Style Cover (NO envelope!) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[88vh] border-b border-[#26181c]/15">
        <div className="relative min-h-[55vh] lg:min-h-full overflow-hidden bg-[#ece3de]">
          <img
            src={config.backgroundImage}
            alt={config.coupleLabel}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute bottom-5 left-5 bg-[#fbf7f4]/92 px-3 py-1.5 text-[10px] tracking-[0.25em] uppercase text-[#26181c]">
            The Wedding Issue
          </div>
        </div>

        <div className="flex flex-col justify-between p-8 sm:p-14 lg:p-16 bg-[#fbf7f4]">
          <div className="text-[10px] tracking-[0.35em] uppercase text-[#732236]">
            {config.hero.eyebrow || 'You Are Invited To The Celebration Of'}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="my-12"
          >
            <h1
              className="text-5xl sm:text-7xl xl:text-8xl leading-[0.95] text-[#26181c] tracking-tight uppercase mb-8"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {config.hero.signature}
            </h1>
            <div className="w-16 h-[2px] bg-[#732236] mb-6" />
            <p className="font-serif italic text-lg sm:text-xl leading-relaxed text-[#5a3c44] max-w-md">
              {config.hero.message}
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#26181c]/15 pt-6 text-xs tracking-[0.2em] uppercase">
            <span className="text-[#26181c] font-medium">
              {config.countdown.eventReminder}
            </span>
            {config.features.rsvp && (
              <a
                href="#rsvp"
                className="inline-flex items-center gap-2 text-[#732236] font-semibold hover:gap-3 transition-all"
              >
                <span>RSVP Now</span>
                <FaArrowRight className="text-[10px]" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* NEW SECTION: OUR LOVE STORY (3 Editorial Chapters) */}
      {config.features.story && config.story && (
        <section className="px-6 sm:px-10 py-24 max-w-6xl mx-auto border-b border-[#26181c]/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#732236] mb-3">
                {config.story.subtitle}
              </p>
              <h2
                className="text-4xl sm:text-6xl uppercase tracking-tight text-[#26181c]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {config.story.heading}
              </h2>
            </div>
            <p className="max-w-xs text-xs uppercase tracking-[0.18em] text-[#825f68] leading-relaxed">
              Three moments that led to forever.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {config.story.chapters.map((chapter, idx) => (
              <motion.article
                key={chapter.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="flex flex-col border-t-2 border-[#732236] pt-5"
              >
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-[11px] tracking-[0.28em] uppercase text-[#732236] font-semibold">
                    0{idx + 1}
                  </span>
                  <span
                    className="text-2xl text-[#26181c]"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {chapter.year}
                  </span>
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-[#efe6e1] mb-5">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3
                  className="text-2xl text-[#26181c] mb-2"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {chapter.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5a3c44]">
                  {chapter.description}
                </p>
              </motion.article>
            ))}
          </div>
        </section>
      )}

      {/* ASYMMETRIC EDITORIAL SPREAD GALLERY */}
      {config.features.gallery && config.gallery.items.length > 0 && (
        <section className="px-6 sm:px-10 py-24 max-w-6xl mx-auto border-b border-[#26181c]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-12">
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#732236] mb-3">
                {config.gallery.subtitle}
              </p>
              <h2
                className="text-4xl sm:text-5xl uppercase tracking-tight text-[#26181c] mb-5"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {config.gallery.heading}
              </h2>
              <p className="text-sm leading-relaxed text-[#5a3c44]">
                Curated frames capturing the elegance, quiet joy, and warmth of our celebration.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {config.gallery.items.map((item, idx) => (
                <figure key={item.src} className={idx === 1 ? 'sm:mt-16' : ''}>
                  <div className="aspect-[3/4] overflow-hidden bg-[#efe6e1]">
                    <img
                      src={item.src}
                      alt={item.caption || item.date}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between pt-3 border-b border-[#26181c]/15 pb-3 text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-[#26181c]">{item.caption || 'Editorial Frame'}</span>
                    <span className="text-[#825f68]">{item.date}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EVENT DETAILS + MAP (Sharp architectural styling) */}
      {config.features.events && (
        <section className="px-6 sm:px-10 py-24 max-w-6xl mx-auto border-b border-[#26181c]/15">
          <div className="text-center mb-14">
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#732236] mb-3">
              {config.eventsSection.subtitle}
            </p>
            <h2
              className="text-4xl sm:text-6xl uppercase tracking-tight text-[#26181c]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {config.eventsSection.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#26181c]/20 mb-12">
            {config.eventsSection.events.map((event, idx) => (
              <div
                key={event.title}
                className={`p-10 sm:p-12 flex flex-col justify-between bg-[#fbf7f4] ${
                  idx === 0 ? 'border-b md:border-b-0 md:border-r border-[#26181c]/20' : ''
                }`}
              >
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#732236] mb-5">
                    0{idx + 1} / {event.title}
                  </p>
                  <p
                    className="text-3xl text-[#26181c] mb-2"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {event.dateDisplay}
                  </p>
                  <p className="font-serif italic text-lg text-[#5a3c44] mb-6">
                    {event.timeDisplay}
                  </p>
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#26181c]">
                    {event.venueName}
                  </p>
                  <p className="text-sm text-[#825f68] mt-1">{event.address}</p>
                </div>

                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 border border-[#26181c] px-6 py-3 text-[11px] tracking-[0.22em] uppercase text-[#26181c] hover:bg-[#732236] hover:border-[#732236] hover:text-[#fbf7f4] transition-colors"
                >
                  <span>{event.ctaLabel || 'Directions'}</span>
                  <FaArrowRight className="text-[10px]" />
                </a>
              </div>
            ))}
          </div>

          {config.features.map && (
            <div className="border border-[#26181c]/20 h-[320px] sm:h-[380px] overflow-hidden bg-[#efe6e1]">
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
          )}
        </section>
      )}

      {/* NEW SECTION: INTERACTIVE RSVP CARD */}
      {config.features.rsvp && config.rsvp && (
        <section id="rsvp" className="px-6 py-24 max-w-2xl mx-auto">
          <div className="border border-[#26181c]/20 bg-[#fffcfa] p-8 sm:p-14">
            <div className="text-center mb-10">
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#732236] mb-3">
                {config.rsvp.subtitle}
              </p>
              <h2
                className="text-4xl sm:text-5xl uppercase tracking-tight text-[#26181c] mb-3"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {config.rsvp.heading}
              </h2>
              <p className="font-serif italic text-sm text-[#825f68]">
                {config.rsvp.deadline}
              </p>
            </div>

            {rsvpDone ? (
              <div className="text-center py-8 border-t border-[#26181c]/15">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-[#732236] text-[#fbf7f4]">
                  <FaCheck />
                </div>
                <p
                  className="text-2xl text-[#26181c] mb-2"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  Thank you, {guestName}
                </p>
                <p className="text-sm text-[#5a3c44]">
                  {attending === 'yes'
                    ? `We look forward to celebrating with you (${guestCount} guest${guestCount === '1' ? '' : 's'}).`
                    : 'We will miss you and appreciate your warm thoughts.'}
                </p>
                <button
                  type="button"
                  onClick={() => setRsvpDone(false)}
                  className="mt-6 text-[11px] tracking-[0.22em] uppercase text-[#732236] underline underline-offset-4 cursor-pointer"
                >
                  Update Response
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[#5a3c44] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border-b border-[#26181c]/30 bg-transparent py-3 text-base text-[#26181c] placeholder:text-[#825f68]/60 focus:outline-none focus:border-[#732236]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[#5a3c44] mb-3">
                    Attendance
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`py-3 text-[11px] tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                        attending === 'yes'
                          ? 'bg-[#732236] border-[#732236] text-[#fbf7f4]'
                          : 'border-[#26181c]/25 text-[#26181c] hover:border-[#732236]'
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('no')}
                      className={`py-3 text-[11px] tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                        attending === 'no'
                          ? 'bg-[#26181c] border-[#26181c] text-[#fbf7f4]'
                          : 'border-[#26181c]/25 text-[#26181c] hover:border-[#26181c]'
                      }`}
                    >
                      Regretfully Declines
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] tracking-[0.25em] uppercase text-[#5a3c44] mb-2">
                        Guests
                      </label>
                      <select
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="w-full border-b border-[#26181c]/30 bg-transparent py-3 text-sm text-[#26181c] focus:outline-none focus:border-[#732236]"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.25em] uppercase text-[#5a3c44] mb-2">
                        Meal Preference
                      </label>
                      <select
                        value={meal}
                        onChange={(e) => setMeal(e.target.value)}
                        className="w-full border-b border-[#26181c]/30 bg-transparent py-3 text-sm text-[#26181c] focus:outline-none focus:border-[#732236]"
                      >
                        {config.rsvp.mealOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[#5a3c44] mb-2">
                    Note (Optional)
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Allergies, song requests, or a short wish..."
                    rows={2}
                    className="w-full border-b border-[#26181c]/30 bg-transparent py-2.5 text-sm text-[#26181c] placeholder:text-[#825f68]/60 focus:outline-none focus:border-[#732236] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !guestName.trim()}
                  className="w-full bg-[#732236] text-[#fbf7f4] py-4 text-[11px] tracking-[0.28em] uppercase font-semibold hover:bg-[#581828] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Confirm Attendance'}
                </button>
              </form>
            )}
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
