// src/components/Hero.tsx
import { motion } from 'motion/react';

interface HeroProps {
  backgroundImage: string;
  heading?: string;
  eyebrow?: string;
  message: string;
  signature: string;
  isLightTheme?: boolean;
}

export default function Hero({
  backgroundImage,
  heading = "We're Getting Married",
  eyebrow,
  message,
  signature,
  isLightTheme = false,
}: HeroProps) {
  return (
    <section className="relative min-h-[92vh] md:min-h-screen flex items-end justify-center overflow-hidden">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundPosition: 'center 40%',
        }}
      />

      {/* Bottom gradient — blends photo smoothly into theme surface */}
      <div
        className={`absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-espresso ${
          isLightTheme ? 'via-espresso/85' : 'via-espresso/75'
        } to-transparent pointer-events-none`}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-2xl px-6 pb-6 sm:pb-8 text-center"
      >
        {eyebrow && (
          <p className="font-sans text-[11px] tracking-[0.35em] uppercase text-sand/85 mb-3">
            {eyebrow}
          </p>
        )}

        {/* Display Heading */}
        <h1
          className="text-6xl sm:text-7xl md:text-8xl text-taupe mb-5 leading-none drop-shadow-sm"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {heading}
        </h1>

        {/* Subtitle Message / Full Note */}
        <p className="text-cream/95 md:text-lg leading-relaxed max-w-md mx-auto mb-6 font-serif italic">
          {message}
        </p>

        {/* Signature flourish */}
        <svg
          viewBox="0 0 240 20"
          className="w-52 h-5 mx-auto mb-5 text-cream/70"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
        >
          <path d="M10 12 C 60 4, 100 16, 130 10 S 190 4, 230 12" />
        </svg>

        {/* Couple Names */}
        <p
          className="text-4xl sm:text-5xl md:text-6xl text-taupe uppercase tracking-widest font-light"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {signature}
        </p>
      </motion.div>
    </section>
  );
}
