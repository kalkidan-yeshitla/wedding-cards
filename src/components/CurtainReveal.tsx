import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CurtainRevealProps {
  coupleLabel: string;
  monogram?: string;
  greeting?: string;
  hint?: string;
  onOpen: () => void;
  onStartPlay?: () => void;
}

export default function CurtainReveal({
  coupleLabel,
  monogram = 'S & Y',
  greeting = 'እንኳን ደስ አለዎት • Honored to Invite You',
  hint = 'Tap to Enter',
  onOpen,
  onStartPlay,
}: CurtainRevealProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const handleOpen = () => {
    if (isOpening) return;
    onStartPlay?.();
    setIsOpening(true);
    setTimeout(() => {
      setIsVisible(false);
      onOpen();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          onClick={handleOpen}
        >
          {/* Left emerald velvet panel */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 border-r border-[var(--h-gold,#d4af37)]/50"
            style={{
              background: 'linear-gradient(to right, var(--h-surface, #081612), var(--h-bg, #0f2620), var(--h-curtain-mid, #133229))',
            }}
            animate={isOpening ? { x: '-100%' } : { x: 0 }}
            transition={{ duration: 1.25, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-4 sm:inset-8 border border-[var(--h-gold,#d4af37)]/25 border-r-0 pointer-events-none" />
          </motion.div>

          {/* Right emerald velvet panel */}
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 border-l border-[var(--h-gold,#d4af37)]/50"
            style={{
              background: 'linear-gradient(to left, var(--h-surface, #081612), var(--h-bg, #0f2620), var(--h-curtain-mid, #133229))',
            }}
            animate={isOpening ? { x: '100%' } : { x: 0 }}
            transition={{ duration: 1.25, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-4 sm:inset-8 border border-[var(--h-gold,#d4af37)]/25 border-l-0 pointer-events-none" />
          </motion.div>

          {/* Center gold monogram emblem */}
          <motion.div
            className="relative z-20 flex flex-col items-center text-center px-6"
            animate={isOpening ? { scale: 1.08, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[var(--h-sand,#e3d6b8)]/85 mb-6">
              {greeting}
            </p>

            {/* Rotated diamond gold frame */}
            <div className="relative flex h-32 w-32 items-center justify-center mb-8">
              <div className="absolute inset-0 rotate-45 border-2 border-[var(--h-gold,#d4af37)]/75 bg-[var(--h-bg,#0f2620)]/95 shadow-[0_0_50px_rgba(212,175,55,0.22)]" />
              <div className="absolute inset-2.5 rotate-45 border border-[var(--h-gold,#d4af37)]/40" />
              <span
                className="relative z-10 text-2xl tracking-[0.15em] text-[var(--h-gold,#d4af37)]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {monogram}
              </span>
            </div>

            <h2
              className="text-4xl sm:text-5xl text-[var(--h-ink,#f8f2e4)] mb-6"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {coupleLabel}
            </h2>

            <motion.span
              className="inline-block border border-[var(--h-gold,#d4af37)]/60 bg-[var(--h-surface,#081612)]/85 px-6 py-2 font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--h-gold,#d4af37)]"
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
            >
              {hint}
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
