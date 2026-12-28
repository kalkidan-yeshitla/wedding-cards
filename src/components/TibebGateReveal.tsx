import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LalibelaCrossMedallion, TiletBorder } from './EthiopianMotifs';
import { useColorMode } from '../context/useColorMode';

interface TibebGateRevealProps {
  coupleLabel: string;
  monogram?: string;
  greeting?: string;
  hint?: string;
  onOpen: () => void;
  onStartPlay?: () => void;
}

// #region Woven Tibeb Gate Opening Animation
/**
 * Modern Ethiopian geometric gate reveal inspired by handwoven Shemma cloth
 * and Lalibela rosette symmetry. Adapts seamlessly to Light and Dark modes.
 */
export default function TibebGateReveal({
  coupleLabel,
  monogram = 'B & L',
  greeting = 'እንኳን ደስ አለዎት',
  hint = 'Tap to Unveil',
  onOpen,
  onStartPlay,
}: TibebGateRevealProps) {
  const { mode } = useColorMode();
  const [isOpening, setIsOpening] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const panelBg = mode === 'dark' ? 'bg-[#1a1512]' : 'bg-[#f8f3ea]';
  const tiletColor = mode === 'dark' ? 'text-[#dfaf47]' : 'text-[#8f2d27]';

  const handleOpen = () => {
    if (isOpening) return;
    onStartPlay?.();
    setIsOpening(true);
    window.setTimeout(() => {
      setIsVisible(false);
      onOpen();
    }, 1050);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer"
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.45, delay: isOpening ? 0.65 : 0 }}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpen();
          }}
          aria-label={hint}
        >
          {/* Left woven cotton panel */}
          <motion.div
            className={`absolute inset-y-0 left-0 w-1/2 ${panelBg} border-r border-[#8f2d27]/25 shadow-2xl flex flex-col justify-between py-6 px-3`}
            animate={{ x: isOpening ? '-102%' : '0%' }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiletBorder accentClass={tiletColor} />
            <div className="flex-1 flex items-center justify-end pr-6 sm:pr-10">
              <div className="w-px h-44 bg-gradient-to-b from-transparent via-[#c9972c]/55 to-transparent" />
            </div>
            <TiletBorder accentClass="text-[#c9972c]" />
          </motion.div>

          {/* Right woven cotton panel */}
          <motion.div
            className={`absolute inset-y-0 right-0 w-1/2 ${panelBg} border-l border-[#8f2d27]/25 shadow-2xl flex flex-col justify-between py-6 px-3`}
            animate={{ x: isOpening ? '102%' : '0%' }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiletBorder accentClass={tiletColor} />
            <div className="flex-1 flex items-center justify-start pl-6 sm:pl-10">
              <div className="w-px h-44 bg-gradient-to-b from-transparent via-[#c9972c]/55 to-transparent" />
            </div>
            <TiletBorder accentClass="text-[#c9972c]" />
          </motion.div>

          {/* Central medallion card */}
          <motion.div
            className="relative z-10 w-[86%] max-w-xs sm:max-w-sm rounded-3xl border border-[#c9972c]/45 bg-[#1c1614] px-7 py-10 text-center text-[#f6efe4] shadow-[0_28px_80px_rgba(20,16,12,0.45)]"
            animate={
              isOpening
                ? { scale: 0.9, opacity: 0, y: -16 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <LalibelaCrossMedallion className="w-16 h-16 mx-auto text-[#dfaf47] mb-5" />
            <p className="text-xs tracking-[0.2em] text-[#dfaf47] mb-3">
              {greeting}
            </p>
            <h2
              className="text-3xl sm:text-4xl tracking-wide mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#c9bba8] mb-7">
              {monogram}
            </p>
            <motion.span
              className="inline-flex items-center justify-center rounded-full border border-[#dfaf47]/65 bg-[#8f2d27] px-6 py-2.5 font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#f8f3ea]"
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {hint}
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion
