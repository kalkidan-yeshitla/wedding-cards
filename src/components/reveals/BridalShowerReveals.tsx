import { motion, AnimatePresence } from 'motion/react';
import { TiletBorder } from '../EthiopianMotifs';
import {
  AterWefBirdMotif,
  ChampagneGlassCrest,
  FloralSprigDivider,
} from '../bridal/BridalMotifs';
import { useColorMode } from '../../context/useColorMode';
import { useRevealState, type RevealProps } from './useRevealState';

// #region 1. Effervescent Champagne Bubble Blur Dissolve (Blush & Champagne)
/**
 * Soft blush & gold effervescent reveal: floating champagne bubbles drift upward
 * as the warm translucent veil softly blurs and dissolves into the brunch hero.
 */
export function ChampagnePopReveal({
  coupleLabel,
  monogram = 'S · 27',
  greeting = 'Bridal Shower Toast',
  hint = 'Pop the Toast',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1120,
    onOpen,
    onStartPlay
  );
  const bubbles = [
    { left: '16%', size: 22, delay: 0 },
    { left: '30%', size: 14, delay: 0.08 },
    { left: '52%', size: 28, delay: 0.04 },
    { left: '68%', size: 18, delay: 0.12 },
    { left: '84%', size: 24, delay: 0.06 },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-b from-[#fcf5f3] via-[#f7e3e2] to-[#efd0cf] overflow-hidden select-none cursor-pointer px-6"
          initial={{ opacity: 1 }}
          animate={
            isOpening
              ? { opacity: 0, scale: 1.12, filter: 'blur(18px)' }
              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          transition={{ duration: 0.96, ease: [0.22, 1, 0.36, 1] }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          {bubbles.map((b) => (
            <motion.span
              key={b.left}
              className="pointer-events-none absolute -bottom-10 rounded-full border border-[#cfa35a]/65 bg-white/45"
              style={{ left: b.left, width: b.size, height: b.size }}
              animate={
                isOpening
                  ? { y: '-115vh', scale: 1.6, opacity: 0 }
                  : { y: [0, -240, 0], opacity: [0.35, 0.85, 0.35] }
              }
              transition={{
                duration: isOpening ? 0.9 : 5,
                delay: b.delay,
                repeat: isOpening ? 0 : Infinity,
                ease: 'easeOut',
              }}
            />
          ))}

          <div className="relative z-10 text-center text-[#3b1e26]">
            <ChampagneGlassCrest className="w-20 h-20 mx-auto text-[#b35c6e] mb-3" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a97f34] mb-2">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.26em] opacity-65 mb-6">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#b35c6e] px-7 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#fcf5f3]">
              {hint}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 2. 3D Booklet Menu Page Turn (Brunch & Linen Issue)
/**
 * Thick cotton brunch menu opens from its left spine with true 3D page-turn depth.
 */
export function LinenRibbonFoldReveal({
  coupleLabel,
  monogram = 'H · 27',
  greeting = 'Brunch & Linen Issue',
  hint = 'Turn the Menu',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1020,
    onOpen,
    onStartPlay
  );
  const bg = mode === 'dark' ? 'bg-[#17211a] text-[#f1f2ec]' : 'bg-[#f4f3ec] text-[#1f2a22]';
  const cardBg = mode === 'dark' ? 'bg-[#1f2c23]/80' : 'bg-[#ffffff]/80';

  return (
    <AnimatePresence>
      {isVisible && (
        <div
          className="fixed inset-0 z-[100] overflow-hidden"
          style={{ perspective: '1600px' }}
        >
          <motion.div
            className={`w-full h-full flex items-center justify-center select-none cursor-pointer px-6 ${bg}`}
            style={{ transformOrigin: 'left center' }}
            initial={{ rotateY: 0, opacity: 1 }}
            animate={
              isOpening
                ? { rotateY: -98, opacity: 0.1 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{ duration: 0.96, ease: [0.65, 0, 0.35, 1] }}
            onClick={triggerOpen}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-label={hint}
          >
            <div className="absolute inset-y-0 left-8 sm:left-16 w-px bg-[#5a7360]/30" />
            <div className={`w-full max-w-sm rounded-2xl border border-[#5a7360]/35 ${cardBg} p-8 text-center backdrop-blur-sm shadow-xl`}>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#5a7360] mb-3">
                {greeting} • {monogram}
              </p>
              <FloralSprigDivider className="w-40 h-5 mx-auto text-[#b58d52] mb-5" />
              <h2
                className="text-4xl sm:text-5xl mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {coupleLabel}
              </h2>
              <span className="inline-block border border-[#5a7360] px-7 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5a7360]">
                {hint}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 3. Soaring Songbird & Diamond Tibeb Bloom (የአጥር ወፍ አትስማሽ)
/**
 * The traditional golden songbird lifts skyward while a rotated diamond
 * polygon clipPath unfolds outward across the ivory & crimson tilet frame.
 */
export function ShemmaCircleBloomReveal({
  coupleLabel,
  monogram = 'የአጥር ወፍ',
  greeting = 'የአጥር ወፍ አትስማሽ',
  hint = 'ለመክፈት ይንኩ',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1120,
    onOpen,
    onStartPlay
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#faf4ec] text-[#2b1318] overflow-hidden select-none cursor-pointer"
          initial={{ clipPath: 'polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)', opacity: 1 }}
          animate={{
            clipPath: isOpening
              ? 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)'
              : 'polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)',
            opacity: isOpening ? 0.15 : 1,
          }}
          transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <div className="absolute inset-x-0 top-0 py-3 border-b border-[#9e2b3e]/20">
            <TiletBorder accentClass="text-[#9e2b3e]" />
          </div>
          <div className="absolute inset-x-0 bottom-0 py-3 border-t border-[#9e2b3e]/20">
            <TiletBorder accentClass="text-[#c9972c]" />
          </div>

          <div className="relative z-10 text-center px-6">
            <motion.div
              animate={isOpening ? { y: -120, x: 70, rotate: -18, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              <AterWefBirdMotif className="w-24 h-24 mx-auto text-[#9e2b3e] mb-3" />
            </motion.div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#a97c1f] mb-2">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-5xl leading-tight mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.24em] opacity-70 mb-6">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#9e2b3e] border border-[#e4ba58]/70 px-6 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#faf4ec]">
              {hint}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 4. Lavender Tea Ripple Diagonal Sweep (Bridal Tea Essential)
/**
 * Soft water-ripple rings expand across the lavender tea card as a clean
 * diagonal curtain sweeps smoothly from top-left down to bottom-right.
 */
export function TeaCupLiftReveal({
  coupleLabel,
  monogram = 'E · 27',
  greeting = 'Bridal Tea Party',
  hint = 'Ripple & Enter',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1040,
    onOpen,
    onStartPlay
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#f3eef8] overflow-hidden select-none cursor-pointer px-6"
          initial={{ clipPath: 'inset(0 0 0 0)' }}
          animate={{ clipPath: isOpening ? 'inset(100% 0 0 0)' : 'inset(0 0 0 0)' }}
          transition={{ duration: 0.92, delay: 0.08, ease: [0.65, 0, 0.35, 1] }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          {[0, 0.25, 0.5].map((d) => (
            <motion.span
              key={d}
              className="pointer-events-none absolute w-40 h-40 rounded-full border border-[#6e5888]/30"
              animate={
                isOpening
                  ? { scale: 5, opacity: 0 }
                  : { scale: [1, 2.8], opacity: [0.6, 0] }
              }
              transition={{
                duration: isOpening ? 0.85 : 3.4,
                delay: d,
                repeat: isOpening ? 0 : Infinity,
                ease: 'easeOut',
              }}
            />
          ))}

          <div className="relative z-10 text-center text-[#241b30]">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6e5888] mb-2">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <FloralSprigDivider className="w-36 h-5 mx-auto text-[#b98f4d] mb-2" />
            <p className="font-sans text-[10px] tracking-[0.26em] uppercase opacity-65 mb-6">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#6e5888] px-7 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f7f4fa]">
              {hint}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 5. 3D Origami Envelope Flap Open (Sisterhood Full Suite)
/**
 * Luxury dusty-terracotta folded flap lifts cleanly upward in 3D perspective
 * (rotateX: -180deg) revealing the gold monogram seal inside.
 */
export function SilkKnotPartReveal({
  coupleLabel,
  monogram = 'R · 27',
  greeting = 'Sisterhood Full Suite',
  hint = 'Lift the Folded Flap',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1120,
    onOpen,
    onStartPlay
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2f1519] overflow-hidden select-none cursor-pointer"
          style={{ perspective: '1500px' }}
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.4, delay: isOpening ? 0.72 : 0 }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          {/* Triangular top envelope flap rotating in 3D */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[56%] bg-[#7a313a] border-b border-[#e5be6a]/50 shadow-2xl"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transformOrigin: 'top center',
            }}
            animate={{ rotateX: isOpening ? 175 : 0 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
          />

          <motion.div
            className="relative z-10 w-[86%] max-w-xs rounded-[2rem] border-2 border-[#e5be6a]/75 bg-[#fbf4ef] px-7 py-9 text-center text-[#2b181b] shadow-2xl mt-12"
            animate={
              isOpening
                ? { scale: 0.9, y: 40, opacity: 0 }
                : { scale: 1, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.55, delay: 0.25 }}
          >
            <AterWefBirdMotif className="w-14 h-14 mx-auto text-[#a64d56] mb-3" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[#ab7b25] mb-1.5">
              {greeting}
            </p>
            <h2
              className="text-4xl leading-tight mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.24em] opacity-65 mb-5">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#6e2d35] px-6 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#fbf4ef]">
              {hint}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 6. Marigold Hanging Ribbon Festoons Lift (Bridal Shower Builder)
/**
 * Five vertical honey-marigold & cream stage ribbons lift upward at varied
 * staggered speeds like opening celebration drapery.
 */
export function PetalGridReveal({
  coupleLabel,
  monogram = 'B · 27',
  greeting = 'Bridal Shower Builder',
  hint = 'Raise the Ribbons',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1120,
    onOpen,
    onStartPlay
  );
  const ribbons = [
    { bg: 'bg-[#d9a648]', delay: 0.16 },
    { bg: 'bg-[#f4e5c8]', delay: 0.04 },
    { bg: 'bg-[#c48d2d]', delay: 0.2 },
    { bg: 'bg-[#f4e5c8]', delay: 0.08 },
    { bg: 'bg-[#d9a648]', delay: 0.12 },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer"
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.28, delay: isOpening ? 0.82 : 0 }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <div className="absolute inset-0 grid grid-cols-5">
            {ribbons.map((ribbon, idx) => (
              <motion.div
                key={idx}
                className={`h-full border-x border-[#5b3f2b]/15 ${ribbon.bg}`}
                animate={{ y: isOpening ? '-106%' : '0%' }}
                transition={{ duration: 0.72, delay: ribbon.delay, ease: [0.65, 0, 0.35, 1] }}
              />
            ))}
          </div>

          <motion.div
            className="relative z-10 w-[86%] max-w-xs rounded-2xl border-2 border-[#d4aa5a] bg-[#5b3f2b] px-7 py-9 text-center text-[#faf5ea] shadow-2xl"
            animate={{ scale: isOpening ? 0.84 : 1, opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.35 }}
          >
            <ChampagneGlassCrest className="w-14 h-14 mx-auto text-[#ecc264] mb-3" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[#ecc264] mb-1.5">
              {greeting}
            </p>
            <h2
              className="text-4xl mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.24em] opacity-80 mb-5">
              {monogram}
            </p>
            <span className="inline-block rounded-lg bg-[#ecc264] px-6 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#2c1f14]">
              {hint}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion
