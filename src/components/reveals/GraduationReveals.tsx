import { motion, AnimatePresence } from 'motion/react';
import { GradCapCrest } from '../graduation/GraduationMotifs';
import { useColorMode } from '../../context/useColorMode';
import { useRevealState, type RevealProps } from './useRevealState';

// #region 1. Pendulum Tassel Swing & Crest Zoom-Through (Cap & Gold Honors)
/**
 * Obsidian navy & gold honors reveal: tapping swings the mortarboard tassel
 * like a pendulum, then the entire crest zooms right past the camera.
 */
export function TasselTurnReveal({
  coupleLabel,
  monogram = '2027',
  greeting = 'Class of 2027',
  hint = 'Turn the Tassel',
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f1729] text-[#f5f0e6] overflow-hidden select-none cursor-pointer px-6"
          initial={{ scale: 1, opacity: 1 }}
          animate={
            isOpening
              ? { scale: 1.85, opacity: 0, filter: 'blur(8px)' }
              : { scale: 1, opacity: 1, filter: 'blur(0px)' }
          }
          transition={{ duration: 0.72, delay: 0.34, ease: [0.55, 0, 0.2, 1] }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <div className="absolute inset-6 sm:inset-10 border border-[#d6b05e]/30 pointer-events-none" />
          <div className="relative z-10 text-center max-w-sm">
            <div className="relative mx-auto w-28 h-28 flex items-center justify-center mb-4">
              <GradCapCrest className="w-28 h-28 text-[#d6b05e]" />
              <motion.span
                className="absolute right-5 top-10 w-1.5 h-12 rounded-full bg-[#f0cf7d] origin-top shadow"
                animate={{ rotate: isOpening ? -58 : 22 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>

            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6b05e] mb-2">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-xs tracking-[0.3em] opacity-70 mb-6">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#d6b05e] px-6 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#0f1729]">
              {hint}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 2. Swiss Newsprint 5-Strip Kinetic Slide (Class of 2027 Magazine)
/**
 * Five crisp horizontal teal & alabaster typography strips shoot alternately
 * right and left in rapid Swiss magazine succession.
 */
export function EditorialYearWipeReveal({
  coupleLabel,
  monogram = '2027',
  greeting = 'Graduation Issue',
  hint = 'Open the Issue',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1080,
    onOpen,
    onStartPlay
  );
  const strips = [0, 1, 2, 3, 4];
  const colorA = mode === 'dark' ? 'bg-[#0f1b1d]' : 'bg-[#1d5b63]';
  const colorB = mode === 'dark' ? 'bg-[#1a2e32]' : 'bg-[#14434a]';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer"
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.28, delay: isOpening ? 0.78 : 0 }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <div className="absolute inset-0 flex flex-col">
            {strips.map((idx) => (
              <motion.div
                key={idx}
                className={`flex-1 w-full border-y border-[#e0ba67]/15 ${idx % 2 === 0 ? colorA : colorB}`}
                animate={{ x: isOpening ? (idx % 2 === 0 ? '105%' : '-105%') : '0%' }}
                transition={{ duration: 0.68, delay: idx * 0.06, ease: [0.76, 0, 0.24, 1] }}
              />
            ))}
          </div>

          <motion.div
            className="relative z-10 text-center px-6 text-[#f6f7f5]"
            animate={{ scale: isOpening ? 0.84 : 1, opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.35 }}
          >
            <div
              className="text-7xl sm:text-9xl font-semibold tracking-tight leading-none text-[#e0ba67]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {monogram}
            </div>
            <p className="mt-2 font-sans text-[10px] font-bold uppercase tracking-[0.34em]">
              {greeting}
            </p>
            <h2
              className="mt-3 text-3xl sm:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <div className="mt-6">
              <span className="inline-block border border-[#e0ba67] bg-[#0f2528]/70 px-6 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.24em]">
                {hint}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 3. Checkered Tilet Loom Unravel (Addis Scholar Modern)
/**
 * A 4×4 grid of emerald & gold woven loom tiles shrinks diagonally one by one,
 * echoing traditional Ethiopian weaving unraveling to reveal the portrait.
 */
export function HabeshaLaurelGateReveal({
  coupleLabel,
  monogram = 'M.D.',
  greeting = 'Honoring God & Family',
  hint = 'Tap to Unweave',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1140,
    onOpen,
    onStartPlay
  );
  const cells = Array.from({ length: 16 }, (_, idx) => ({
    id: idx,
    delay: ((idx % 4) + Math.floor(idx / 4)) * 0.06,
    isAlt: ((idx % 4) + Math.floor(idx / 4)) % 2 === 0,
  }));

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer"
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.25, delay: isOpening ? 0.88 : 0 }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
            {cells.map((cell) => (
              <motion.div
                key={cell.id}
                className={`border border-[#e0b454]/20 ${cell.isAlt ? 'bg-[#163026]' : 'bg-[#234a3a]'}`}
                animate={isOpening ? { scale: 0, rotate: 18, opacity: 0 } : { scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: cell.delay, ease: [0.55, 0, 0.2, 1] }}
              />
            ))}
          </div>

          <motion.div
            className="relative z-10 w-[86%] max-w-xs rounded-[2rem] border-2 border-[#e0b454] bg-[#f8f4eb] px-7 py-9 text-center text-[#182921] shadow-2xl"
            animate={{ scale: isOpening ? 0.8 : 1, opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.38 }}
          >
            <GradCapCrest className="w-14 h-14 mx-auto text-[#234a3a] mb-3" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a87b1e] mb-2">
              {greeting}
            </p>
            <h2
              className="text-3xl sm:text-4xl mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.26em] uppercase opacity-70 mb-6">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#234a3a] px-6 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f8f4eb]">
              {hint}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 4. Crisp Card Drop-Off (Campus Card Essential)
/**
 * Minimal tactile slate & brass card drops straight downward off the viewport
 * with a slight playful tilt — fast, clean, and unmistakably distinct.
 */
export function CampusPocketSlipReveal({
  coupleLabel,
  monogram = 'S · 27',
  greeting = 'Essential Digital Card',
  hint = 'Drop Card to Open',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    920,
    onOpen,
    onStartPlay
  );
  const bg = mode === 'dark' ? 'bg-[#121822] text-[#eef1f5]' : 'bg-[#e9edf2] text-[#1e293b]';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer px-6 ${bg}`}
          initial={{ y: '0%', rotate: 0, opacity: 1 }}
          animate={
            isOpening
              ? { y: '108%', rotate: 7, opacity: 0.25 }
              : { y: '0%', rotate: 0, opacity: 1 }
          }
          transition={{ duration: 0.85, ease: [0.55, 0, 0.9, 0.45] }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <div className="w-full max-w-sm rounded-3xl border-2 border-[#b48a3e]/55 bg-[#1e293b] text-[#f4f5f7] px-8 py-12 text-center shadow-2xl">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d4ab58] mb-3">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-xs tracking-[0.28em] uppercase opacity-70 mb-8">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#d4ab58] px-7 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#121822]">
              {hint}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 5. Parchment Diploma Scroll Wipe (Tibeb Honors Suite)
/**
 * An antique gold cylinder rod glides straight across from left to right,
 * unrolling the deep burgundy velvet cover via a clean horizontal clipPath wipe.
 */
export function HonorsDiplomaRibbonReveal({
  coupleLabel,
  monogram = 'M · 27',
  greeting = 'Premier Full Suite',
  hint = 'Unroll the Diploma',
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
        <div
          className="fixed inset-0 z-[100] overflow-hidden select-none cursor-pointer"
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          {/* Wiping velvet scroll body */}
          <motion.div
            className="absolute inset-0 bg-[#3a0f19] text-[#faf5f0] flex flex-col items-center justify-center px-6 text-center"
            initial={{ clipPath: 'inset(0 0% 0 0)' }}
            animate={{ clipPath: isOpening ? 'inset(0 0% 0 100%)' : 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.98, ease: [0.65, 0, 0.35, 1] }}
          >
            <GradCapCrest className="w-16 h-16 text-[#dfb551] mb-4" />
            <p className="font-sans text-[10px] font-semibold tracking-[0.28em] uppercase text-[#dfb551] mb-2">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-6xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-xs tracking-[0.26em] opacity-75 mb-7">
              {monogram}
            </p>
            <span className="inline-block rounded-full border border-[#dfb551] bg-[#dfb551] px-7 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#2b0b13]">
              {hint}
            </span>
          </motion.div>

          {/* Traveling gold cylinder rod edge */}
          <motion.div
            className="pointer-events-none absolute inset-y-0 w-4 bg-gradient-to-r from-[#8f6716] via-[#f4da90] to-[#8f6716] shadow-2xl"
            initial={{ left: '0%', opacity: 0 }}
            animate={
              isOpening
                ? { left: '100%', opacity: 1 }
                : { left: '0%', opacity: 0 }
            }
            transition={{ duration: 0.98, ease: [0.65, 0, 0.35, 1] }}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 6. Rotating Corner Blueprint Collapse (Graduation Studio Builder)
/**
 * Engineering drafting sheet swings 90° and neatly collapses toward the
 * bottom-left drafting corner like tucking blueprints onto a desk.
 */
export function BlueprintFoldReveal({
  coupleLabel,
  monogram = 'D · 27',
  greeting = 'Interactive Builder',
  hint = 'Swing Open Blueprint',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1020,
    onOpen,
    onStartPlay
  );
  const bg = mode === 'dark' ? 'bg-[#1c1510] text-[#f4ebe0]' : 'bg-[#f4ebe0] text-[#291d16]';
  const gridStyle = {
    backgroundImage:
      'linear-gradient(to right, rgba(125,62,40,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,62,40,0.16) 1px, transparent 1px)',
    backgroundSize: '28px 28px',
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer px-6 ${bg}`}
          style={{ ...gridStyle, transformOrigin: 'bottom left' }}
          initial={{ rotate: 0, scale: 1, opacity: 1 }}
          animate={
            isOpening
              ? { rotate: -92, scale: 0.25, opacity: 0 }
              : { rotate: 0, scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.92, ease: [0.65, 0, 0.35, 1] }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <div className="w-full max-w-xs rounded-2xl border-2 border-[#7d3e28] bg-[#7d3e28] px-7 py-10 text-center text-[#f7f1e8] shadow-2xl">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[#f0cb7a] mb-2">
              {greeting}
            </p>
            <h2
              className="text-4xl mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-mono text-[11px] opacity-80 mb-6">{monogram}</p>
            <span className="inline-block rounded-lg border border-[#f0cb7a]/80 bg-[#1c1510]/30 px-5 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f0cb7a]">
              {hint}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion
