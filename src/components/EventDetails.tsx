import { motion } from 'motion/react';
import { useLocale } from '../context/useLocale';
import { UI_COPY, pickText } from '../config/locales/uiCopy';
import type { CeremonyEvent } from '../types/invitation';

interface MapConfig {
  heading: string;
  subtitle: string;
  badge: string;
  venueName: string;
  address: string;
  details: string;
  embedUrl: string;
  directionsUrl: string;
  ctaLabel: string;
}

interface EventDetailsProps {
  heading?: string;
  subtitle?: string;
  events: CeremonyEvent[];
  map?: MapConfig;
  showMap?: boolean;
  mapFilter?: string;
}

export default function EventDetails({
  heading = 'The Celebration',
  subtitle = 'Join us for our special day',
  events,
  map,
  showMap = true,
  mapFilter = 'invert(90%) hue-rotate(180deg) contrast(110%) sepia(45%) brightness(88%)',
}: EventDetailsProps) {
  const { locale } = useLocale();
  return (
    <section className="pt-20 pb-24 px-6 max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2
          className="text-5xl md:text-6xl text-taupe mb-4"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {heading}
        </h2>
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-sand/85 mb-16">
          {subtitle}
        </p>

        {/* Event Cards (single centered or responsive 2-column for Ceremony + Reception) */}
        <div
          className={`mx-auto mb-20 gap-8 ${
            events.length > 1 ? 'grid grid-cols-1 md:grid-cols-2 max-w-4xl' : 'max-w-xl'
          }`}
        >
          {events.map((event) => (
            <div
              key={`${event.title}-${event.venueName}`}
              className="border border-taupe/30 bg-espresso/65 backdrop-blur-md p-10 md:p-12 flex flex-col items-center hover:bg-espresso/80 hover:border-taupe/50 transition-all duration-500 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.22)] relative overflow-hidden"
            >
              {/* Ambient top accent */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-taupe/50 to-transparent" />

              <h3
                className="text-4xl md:text-5xl text-taupe mb-8"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                {event.title}
              </h3>

              {/* Date */}
              <p className="font-sans text-xs tracking-widest uppercase text-sand/75 mb-2">
                {pickText(UI_COPY.eventDetails.date, locale)}
              </p>
              <p className="font-serif italic text-2xl text-cream/95 mb-6">{event.dateDisplay}</p>

              {/* Time */}
              <p className="font-sans text-xs tracking-widest uppercase text-sand/75 mb-2">
                {pickText(UI_COPY.eventDetails.time, locale)}
              </p>
              <p className="font-serif italic text-xl text-cream/95 mb-6">{event.timeDisplay}</p>

              {/* Location */}
              <p className="font-sans text-xs tracking-widest uppercase text-sand/75 mb-2">
                {pickText(UI_COPY.eventDetails.location, locale)}
              </p>
              <p className="font-serif text-xl leading-relaxed text-cream/95 mb-8">
                {event.venueName}
                <br />
                <span className="text-sand/80 text-sm font-sans tracking-wide block mt-1">
                  {event.address}
                </span>
                {event.note && (
                  <span className="text-mocha text-xs font-serif italic block mt-2">
                    {event.note}
                  </span>
                )}
              </p>

              {/* Directions Action */}
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-taupe/50 bg-taupe/10 text-taupe hover:bg-taupe hover:text-accent-contrast transition-all duration-400 font-sans text-xs tracking-widest uppercase font-semibold shadow-md mt-auto"
              >
                <span>{event.ctaLabel || pickText(UI_COPY.eventDetails.getDirections, locale)}</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* --- MAP CARD --- */}
        {showMap && map && (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h3
                className="text-4xl md:text-5xl text-taupe mb-2"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                {map.heading}
              </h3>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-sand/75">
                {map.subtitle}
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-taupe/30 bg-espresso/75 backdrop-blur-md shadow-[0_25px_60px_rgba(0,0,0,0.25)] group transition-all duration-500 hover:border-taupe/60">
              {/* Floating Venue Badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-espresso/90 backdrop-blur-md border border-taupe/40 px-3.5 py-1.5 rounded-full text-xs font-sans tracking-wider uppercase text-sand shadow-lg pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-taupe animate-pulse" />
                <span>{map.badge}</span>
              </div>

              {/* Map Iframe Container */}
              <div className="w-full h-[320px] md:h-[400px] relative overflow-hidden bg-espresso">
                <iframe
                  title={`${map.venueName} Location`}
                  src={map.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: mapFilter }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full opacity-90 transition-all duration-700 ease-in-out group-hover:opacity-100 group-hover:brightness-95"
                />

                {/* Ambient Framing */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-espresso via-transparent to-espresso/20 opacity-80" />
                <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-taupe/20" />
              </div>

              {/* Location Details Below Map */}
              <div className="p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-taupe/20 bg-espresso/85">
                <div className="text-left">
                  <div className="flex items-center gap-2 text-taupe mb-1">
                    <svg className="w-4 h-4 shrink-0 text-taupe" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <h4 className="font-sans font-semibold text-base md:text-lg text-cream tracking-wide">
                      {map.venueName}
                    </h4>
                  </div>
                  <p className="font-sans text-sm text-sand/85">{map.address}</p>
                  <p className="font-serif italic text-xs text-mocha mt-1">{map.details}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={map.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-taupe/50 text-taupe hover:text-accent-contrast hover:bg-taupe hover:border-taupe transition-all duration-300 font-sans text-xs tracking-widest uppercase font-medium shadow-sm"
                  >
                    <span>{map.ctaLabel}</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
