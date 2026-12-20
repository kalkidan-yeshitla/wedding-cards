// src/components/Couple.tsx
import { motion } from 'motion/react';
import { FaHeart } from 'react-icons/fa';
import type { PersonProfile } from '../types/invitation';

interface CoupleProps {
  heading?: string;
  subtitle?: string;
  groom: PersonProfile;
  bride: PersonProfile;
}

function ProfileCard({ person, direction, delay }: { person: PersonProfile; direction: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: direction * 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay }}
      className="flex-1 w-full max-w-sm border border-taupe/30 bg-espresso/65 backdrop-blur-md rounded-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.22)] relative overflow-hidden group hover:border-taupe/60 transition-all duration-500"
    >
      {/* Top ambient line */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-taupe/50 to-transparent" />

      {/* Circular Avatar */}
      <div className="relative w-44 h-44 sm:w-48 sm:h-48 mx-auto mb-6 rounded-full overflow-hidden border-2 border-taupe/50 ring-4 ring-taupe/20 shadow-[0_15px_35px_rgba(0,0,0,0.3)] bg-espresso">
        <img
          src={person.avatar}
          alt={`${person.name} - ${person.role}`}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-taupe/30 rounded-full pointer-events-none" />
      </div>

      {/* Name & Role */}
      <h3
        className="text-4xl text-taupe mb-2"
        style={{ fontFamily: 'var(--font-script)' }}
      >
        {person.name}
      </h3>
      <p className="font-sans text-xs tracking-[0.3em] uppercase text-sand/85 font-medium mb-4">
        {person.role}
      </p>
      <p className="font-serif italic text-cream/90 text-base leading-relaxed">
        &ldquo;{person.quote}&rdquo;
      </p>
    </motion.div>
  );
}

export default function Couple({
  heading = 'The Groom & The Bride',
  subtitle = 'Two souls, one heart, a lifetime of love',
  groom,
  bride,
}: CoupleProps) {
  return (
    <section className="pt-16 md:pt-12 pb-24 px-6 max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Section Heading */}
        <h2
          className="text-5xl md:text-6xl text-taupe mb-4"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {heading}
        </h2>
        <p className="font-sans text-xs tracking-[0.25em] uppercase text-sand/85 mb-16">
          {subtitle}
        </p>

        {/* Avatars Container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14 max-w-4xl mx-auto">
          <ProfileCard person={groom} direction={1} delay={0.2} />

          {/* Center Connector / Ampersand */}
          <div className="flex flex-col items-center justify-center my-[-10px] md:my-0 text-taupe">
            <span
              className="text-5xl md:text-6xl text-taupe/75 drop-shadow-sm select-none"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              &amp;
            </span>
            <FaHeart className="text-xs text-taupe/55 mt-1" />
          </div>

          <ProfileCard person={bride} direction={-1} delay={0.1} />
        </div>
      </motion.div>
    </section>
  );
}
