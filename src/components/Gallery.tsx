import { motion } from 'motion/react';
import type { GalleryItem } from '../types/invitation';

interface GalleryProps {
  heading?: string;
  subtitle?: string;
  items: GalleryItem[];
}

export default function Gallery({
  heading = 'Our Moments',
  subtitle = 'A glimpse into our journey',
  items,
}: GalleryProps) {
  if (!items.length) return null;

  return (
    <section className="pt-24 pb-6 md:pb-10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-12 px-6"
      >
        <h2
          className="text-5xl md:text-6xl text-taupe mb-4"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {heading}
        </h2>
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-sand/85">
          {subtitle}
        </p>
      </motion.div>

      {/* Horizontal Scroll Container */}
      <div className="relative w-full">
        {/* Soft edge fading gradients matching active theme background */}
        <div className="absolute inset-y-0 left-0 w-12 md:w-32 bg-gradient-to-r from-espresso via-espresso/60 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-12 md:w-32 bg-gradient-to-l from-espresso via-espresso/60 to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-x-auto gap-6 px-6 md:px-12 pb-8 snap-x snap-mandatory scrollbar-hide">
          {items.map((item, index) => (
            <motion.div
              key={`${item.src}-${index}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: Math.min(index * 0.08, 0.6) }}
              className="snap-center shrink-0 flex flex-col items-center group"
            >
              <div className="w-72 md:w-96 aspect-[3/4] relative overflow-hidden rounded-xl border border-taupe/30 shadow-[0_15px_35px_rgba(0,0,0,0.28)] transition-all duration-500 group-hover:border-taupe/60">
                <img
                  src={item.src}
                  alt={item.caption || `Wedding moment ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-espresso/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute inset-0 ring-1 ring-inset ring-taupe/20 pointer-events-none rounded-xl" />
              </div>

              {/* Date under each image */}
              <div className="mt-3.5 flex items-center gap-2.5 text-taupe/70">
                <span className="w-3 h-px bg-taupe/40" />
                <span className="font-serif italic text-sand/90 text-sm md:text-base tracking-wider">
                  {item.date}
                </span>
                <span className="w-3 h-px bg-taupe/40" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
