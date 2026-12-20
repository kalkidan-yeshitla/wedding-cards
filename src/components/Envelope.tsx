import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { ThemeConfig } from '../types/invitation';

interface EnvelopeProps {
  theme: ThemeConfig;
  hint?: string;
  onOpen: () => void;
  onStartPlay?: () => void;
}

export default function Envelope({
  theme,
  hint = 'Tap to Open',
  onOpen,
  onStartPlay,
}: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const { envelope } = theme;

  const handleOpen = () => {
    if (isOpening) return;
    onStartPlay?.();
    setIsOpening(true);

    setTimeout(() => {
      setIsVisible(false);
      onOpen();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          onClick={handleOpen}
        >
          {/* Atmospheric Backdrop matching active theme */}
          <motion.div
            className={`absolute inset-0 ${envelope.backdropClass} backdrop-blur-[6px]`}
            animate={isOpening ? { opacity: [0.95, 0.6, 0] } : { opacity: 0.95 }}
            transition={{ duration: 2.9, times: [0, 0.65, 1], ease: 'easeInOut' }}
          />

          {/* Gatefold Card Container */}
          <motion.div
            className="relative w-full h-full max-w-[440px] sm:h-[90vh] sm:max-h-[800px] sm:rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.85)] flex overflow-hidden [perspective:1400px]"
            animate={
              isOpening
                ? { scale: [1, 1.015, 1.03], opacity: [1, 1, 0] }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 2.9, times: [0, 0.75, 1], ease: 'easeInOut' }}
          >
            {/* LEFT GATEFOLD DOOR */}
            <motion.div
              className="relative w-1/2 h-full overflow-hidden shadow-[14px_0_35px_rgba(0,0,0,0.65)] origin-left z-20"
              animate={
                isOpening
                  ? { x: '-102%', rotateY: -8, opacity: [1, 1, 0.9] }
                  : { x: 0, rotateY: 0, opacity: 1 }
              }
              transition={{ duration: 1.75, delay: 1.05, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <img
                src={envelope.doorLeft}
                alt="Invitation Left Door"
                className="w-full h-full object-cover object-right pointer-events-none select-none"
              />

              <div
                className={`absolute top-1/2 -translate-y-1/2 inset-x-0 h-16 ${envelope.ribbonClass} shadow-[0_4px_16px_rgba(0,0,0,0.45)] border-y ${envelope.ribbonBorderClass} flex items-center justify-end overflow-hidden`}
              >
                <div className="absolute inset-x-0 top-[1.5px] h-[1px] bg-white/80" />
                <div className="absolute inset-x-0 bottom-[1.5px] h-[1px] bg-black/35" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] border-b border-dashed border-[#D4AF37]/50" />
              </div>

              <div
                className={`absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b ${envelope.seamGradient} opacity-95`}
              />
              <div className="absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/45 to-transparent pointer-events-none" />
            </motion.div>

            {/* RIGHT GATEFOLD DOOR */}
            <motion.div
              className="relative w-1/2 h-full overflow-hidden shadow-[-14px_0_35px_rgba(0,0,0,0.65)] origin-right z-20"
              animate={
                isOpening
                  ? { x: '102%', rotateY: 8, opacity: [1, 1, 0.9] }
                  : { x: 0, rotateY: 0, opacity: 1 }
              }
              transition={{ duration: 1.75, delay: 1.05, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <img
                src={envelope.doorRight}
                alt="Invitation Right Door"
                className="w-full h-full object-cover object-left pointer-events-none select-none"
              />

              <div
                className={`absolute top-1/2 -translate-y-1/2 inset-x-0 h-16 ${envelope.ribbonClass} shadow-[0_4px_16px_rgba(0,0,0,0.45)] border-y ${envelope.ribbonBorderClass} flex items-center justify-start overflow-hidden`}
              >
                <div className="absolute inset-x-0 top-[1.5px] h-[1px] bg-white/80" />
                <div className="absolute inset-x-0 bottom-[1.5px] h-[1px] bg-black/35" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] border-b border-dashed border-[#D4AF37]/50" />
              </div>

              <div
                className={`absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b ${envelope.seamGradient} opacity-95`}
              />
              <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 to-transparent pointer-events-none" />
            </motion.div>

            {/* SILK RIBBON BOW */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none w-72 h-80 sm:w-80 sm:h-92 flex items-center justify-center">
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={
                  isOpening
                    ? { x: [0, -40, -185], rotate: [0, -6, -18], opacity: [1, 1, 0], scale: [1, 1, 0.95] }
                    : { x: 0, rotate: [0, -1, 0, 1, 0], opacity: 1, scale: [1, 1.015, 1] }
                }
                transition={
                  isOpening
                    ? { duration: 1.9, times: [0, 0.45, 1], ease: [0.35, 0, 0.2, 1] }
                    : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <img
                  src={envelope.bowLeft}
                  alt="Silk Ribbon Bow Left"
                  className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                />
              </motion.div>

              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={
                  isOpening
                    ? { x: [0, 40, 185], rotate: [0, 6, 18], opacity: [1, 1, 0], scale: [1, 1, 0.95] }
                    : { x: 0, rotate: [0, 1, 0, -1, 0], opacity: 1, scale: [1, 1.015, 1] }
                }
                transition={
                  isOpening
                    ? { duration: 1.9, times: [0, 0.45, 1], ease: [0.35, 0, 0.2, 1] }
                    : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <img
                  src={envelope.bowRight}
                  alt="Silk Ribbon Bow Right"
                  className="w-full h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                />
              </motion.div>

              <motion.div
                className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none"
                animate={
                  isOpening
                    ? { scale: [1, 1.15, 0.6], opacity: [1, 0.9, 0] }
                    : { scale: 1, opacity: 1 }
                }
                transition={
                  isOpening
                    ? { duration: 1.2, times: [0, 0.5, 1], ease: [0.3, 0.8, 0.3, 1] }
                    : { duration: 0.4 }
                }
              >
                <img
                  src={envelope.bowKnot}
                  alt="Silk Ribbon Knot"
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                />
              </motion.div>
            </div>

            {/* Tap-to-Open Hint */}
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
              animate={isOpening ? { opacity: 0, y: 10 } : { opacity: [0.65, 1, 0.65] }}
              transition={
                isOpening
                  ? { duration: 0.4 }
                  : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <span className="inline-block rounded-full border border-taupe/40 bg-espresso/90 px-5 py-2 font-sans text-[11px] tracking-[0.28em] uppercase text-sand/95 backdrop-blur-md shadow-lg whitespace-nowrap">
                {hint}
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
