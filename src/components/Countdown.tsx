// src/components/Countdown.tsx
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useLocale } from '../context/useLocale';
import { UI_COPY, pickText } from '../config/locales/uiCopy';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownProps {
  targetDate: string;
  heading?: string;
  subtitle?: string;
  eventReminder?: string;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({
  targetDate,
  heading = 'Save the Date',
  subtitle = 'The countdown to our special day begins!',
  eventReminder,
}: CountdownProps) {
  const { locale } = useLocale();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft(targetDate)), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units: { label: string; value: number }[] = [
    { label: pickText(UI_COPY.countdown.days, locale), value: timeLeft.days },
    { label: pickText(UI_COPY.countdown.hours, locale), value: timeLeft.hours },
    { label: pickText(UI_COPY.countdown.minutes, locale), value: timeLeft.minutes },
    { label: pickText(UI_COPY.countdown.seconds, locale), value: timeLeft.seconds },
  ];

  return (
    <section className="py-24 md:py-20 px-6 max-w-4xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-2xl mx-auto border border-taupe/30 bg-espresso/65 backdrop-blur-md rounded-2xl p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.22)] relative overflow-hidden group hover:border-taupe/50 transition-all duration-500"
      >
        {/* Subtle top accent */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-taupe/50 to-transparent" />

        <h2
          className="text-4xl md:text-5xl text-taupe mb-2"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {heading}
        </h2>
        <p className="font-sans text-xs tracking-[0.25em] uppercase text-sand/85 mb-10 font-medium">
          {subtitle}
        </p>

        {/* 4-Column Balanced Countdown Grid */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto mb-8">
          {units.map((u) => (
            <div
              key={u.label}
              className="py-4 sm:py-6 px-1 sm:px-3 border border-taupe/25 rounded-xl bg-input-bg backdrop-blur-sm shadow-sm flex flex-col items-center justify-center transition-all duration-300 hover:border-taupe/50 hover:bg-input-bg-hover"
            >
              <div className="text-2xl sm:text-4xl md:text-5xl font-light text-taupe tracking-tight">
                {String(u.value).padStart(2, '0')}
              </div>
              <div className="font-sans text-[9px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.25em] uppercase text-sand/80 mt-2 font-medium">
                {u.label}
              </div>
            </div>
          ))}
        </div>

        {/* Target Date Reminder */}
        {eventReminder && (
          <p className="font-serif italic text-cream/85 text-sm tracking-wide">
            {eventReminder}
          </p>
        )}
      </motion.div>
    </section>
  );
}
