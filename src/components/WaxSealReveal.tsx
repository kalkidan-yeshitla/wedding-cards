import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocale } from '../context/useLocale';
import { UI_COPY, pickText } from '../config/locales/uiCopy';

interface WaxSealRevealProps {
  coupleLabel: string;
  monogram?: string;
  greeting?: string;
  hint?: string;
  onOpen: () => void;
  onStartPlay?: () => void;
}

export default function WaxSealReveal({
  coupleLabel,
  monogram = 'M & L',
  greeting = 'You Are Cordially Invited',
  hint = 'Press Seal to Open',
  onOpen,
  onStartPlay,
}: WaxSealRevealProps) {
  const { locale } = useLocale();
  const [isOpening, setIsOpening] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const handleOpen = () => {
    if (isOpening) return;
    onStartPlay?.();
    setIsOpening(true);
    setTimeout(() => {
      setIsVisible(false);
      onOpen();
    }, 1150);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--g-seal-bg,#f2ede4)] px-6 cursor-pointer select-none overflow-hidden transition-colors duration-300"
          initial={{ opacity: 1 }}
          animate={isOpening ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleOpen}
        >
          {/* Subtle paper corner botanical arcs */}
          <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[var(--g-accent,#5c7056)]/25 rounded-[2.5rem]" />
          <div className="pointer-events-none absolute inset-6 sm:inset-10 border border-[var(--g-accent,#5c7056)]/15 rounded-[2rem]" />

          <motion.div
            className="relative w-full max-w-sm bg-[var(--g-seal-card,#faf7f1)] border border-[var(--g-accent,#5c7056)]/25 rounded-[2.5rem] px-8 py-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.2)]"
            animate={isOpening ? { scale: 1.04, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
          >
            {/* Fine arch accent */}
            <div className="mx-auto mb-8 w-20 h-px bg-[var(--g-accent,#5c7056)]/40" />

            <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-[var(--g-accent,#5c7056)] mb-4">
              {greeting}
            </p>

            <h2
              className="text-4xl sm:text-5xl text-[var(--g-ink,#273028)] font-normal tracking-wide mb-3"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {coupleLabel}
            </h2>

            <p className="font-serif italic text-sm text-[var(--g-muted,#6f7c70)] mb-10">
              {pickText(UI_COPY.waxSeal.subtitle, locale)}
            </p>

            {/* Circular botanical wax seal button */}
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#74876e] via-[#5c7056] to-[#445440] text-[#f6f2ea] shadow-[0_14px_30px_rgba(68,84,64,0.38)] ring-4 ring-[var(--g-accent,#5c7056)]/20 cursor-pointer"
              aria-label={hint}
            >
              <span className="absolute inset-2 rounded-full border border-[#f6f2ea]/35" />
              <span
                className="text-base tracking-[0.12em] uppercase"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {monogram}
              </span>
            </motion.button>

            <motion.p
              className="mt-8 font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--g-accent,#5c7056)]/85"
              animate={isOpening ? { opacity: 0 } : { opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {hint}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
