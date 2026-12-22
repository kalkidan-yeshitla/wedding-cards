import { motion, AnimatePresence } from 'motion/react';
import {
  AdeyAbebaBloom,
  AxumSteleMotif,
  JebenaIcon,
  LalibelaCrossMedallion,
  ZemaCadenceLines,
} from '../EthiopianMotifs';
import { useColorMode } from '../../context/useColorMode';
import { useRevealState, type RevealProps } from './useRevealState';

// #region 1. Magazine Cover Top-Hinge Flip (The Editorial Issue)
/**
 * 3D top-hinged Vogue cover flip: rotates backward along the top edge like
 * lifting a stiff glossy editorial cover up and out of view.
 */
export function EditorialMagazineReveal({
  coupleLabel,
  monogram = 'VOL. 01',
  greeting = 'The Wedding Issue',
  hint = 'Flip Cover Up',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    980,
    onOpen,
    onStartPlay
  );
  const bg = mode === 'dark' ? 'bg-[#1a1114] text-[#f7eee8]' : 'bg-[#fbf7f4] text-[#26181c]';
  const accent = mode === 'dark' ? 'text-[#d46d86]' : 'text-[#732236]';
  const bar = mode === 'dark' ? 'bg-[#d46d86]' : 'bg-[#732236]';

  return (
    <AnimatePresence>
      {isVisible && (
        <div
          className="fixed inset-0 z-[100] overflow-hidden"
          style={{ perspective: '1600px' }}
        >
          <motion.div
            className={`w-full h-full flex flex-col justify-between p-6 sm:p-12 select-none cursor-pointer ${bg}`}
            style={{ transformOrigin: 'top center' }}
            initial={{ rotateX: 0, opacity: 1 }}
            animate={
              isOpening
                ? { rotateX: 88, opacity: 0, y: -40 }
                : { rotateX: 0, opacity: 1, y: 0 }
            }
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            onClick={triggerOpen}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-label={hint}
          >
            <div className="flex items-center justify-between border-b border-current/20 pb-4 font-sans text-[10px] tracking-[0.28em] uppercase">
              <span>{greeting}</span>
              <span className={accent}>{monogram}</span>
            </div>

            <div className="my-auto py-8 text-center">
              <p className={`font-sans text-[10px] tracking-[0.34em] uppercase mb-5 ${accent}`}>
                Special Edition
              </p>
              <h2
                className="text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight leading-[0.95] mb-6"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {coupleLabel}
              </h2>
              <div className="mx-auto h-px w-28 bg-current/30 mb-8" />
              <motion.span
                className={`inline-flex items-center border border-current/45 px-7 py-2.5 font-sans text-[10px] font-semibold tracking-[0.28em] uppercase ${accent}`}
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.1, repeat: Infinity }}
              >
                {hint}
              </motion.span>
            </div>

            <div className="space-y-3">
              <div className={`h-1.5 w-full ${bar}`} />
              <div className="flex justify-between font-sans text-[10px] tracking-[0.22em] uppercase opacity-65">
                <span>Editorial Press</span>
                <span>Flip Top Edge</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 2. Stargaze Keyhole Zoom (Midnight Floral Save the Date)
/**
 * Celestial keyhole reveal: starlight rings burst rapidly toward the viewer
 * while the midnight sky zooms straight through into the invitation.
 */
export function MidnightIrisReveal({
  coupleLabel,
  monogram = '★',
  greeting = 'Save the Date',
  hint = 'Tap to Illuminate',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1080,
    onOpen,
    onStartPlay
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1322] text-[#f5f2eb] select-none cursor-pointer overflow-hidden"
          initial={{ scale: 1, opacity: 1 }}
          animate={
            isOpening
              ? { scale: 2.3, opacity: 0, filter: 'blur(12px)' }
              : { scale: 1, opacity: 1, filter: 'blur(0px)' }
          }
          transition={{ duration: 0.98, ease: [0.55, 0, 0.2, 1] }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <motion.div
            className="pointer-events-none absolute w-[min(86vw,520px)] h-[min(86vw,520px)] rounded-full border border-[#d8c3a5]/30"
            animate={{ rotate: isOpening ? 160 : 360, scale: isOpening ? 1.8 : 1 }}
            transition={{ duration: isOpening ? 0.9 : 48, repeat: isOpening ? 0 : Infinity, ease: 'linear' }}
          />
          <motion.div
            className="pointer-events-none absolute w-[min(60vw,360px)] h-[min(60vw,360px)] rounded-full border border-dashed border-[#d8c3a5]/45"
            animate={{ rotate: isOpening ? -160 : -360, scale: isOpening ? 2.1 : 1 }}
            transition={{ duration: isOpening ? 0.9 : 36, repeat: isOpening ? 0 : Infinity, ease: 'linear' }}
          />
          <div className="pointer-events-none absolute w-40 h-40 rounded-full bg-[#d8c3a5]/12 blur-2xl" />

          <div className="relative z-10 text-center px-6">
            <p className="font-sans text-[10px] tracking-[0.34em] uppercase text-[#d8c3a5] mb-4">
              {greeting}
            </p>
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d8c3a5]/65 text-lg text-[#d8c3a5] shadow-[0_0_50px_rgba(216,195,165,0.35)]">
              {monogram}
            </div>
            <h2
              className="text-4xl sm:text-6xl mb-7 tracking-wide"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {coupleLabel}
            </h2>
            <motion.span
              className="inline-block rounded-full border border-[#d8c3a5]/65 px-6 py-2 font-sans text-[10px] tracking-[0.26em] uppercase text-[#d8c3a5]"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              {hint}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 3. Staggered Venetian Louver Blinds (Adey Abeba Bento)
/**
 * Six tall terracotta & marigold vertical slats twist open in sequence
 * like sunlit wooden courtyard louvers revealing the bento grid behind.
 */
export function MeskelBloomReveal({
  coupleLabel,
  monogram = 'M & T',
  greeting = 'Meskel Celebration',
  hint = 'Open the Louvers',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1120,
    onOpen,
    onStartPlay
  );
  const slats = [0, 1, 2, 3, 4, 5];
  const colorA = mode === 'dark' ? 'bg-[#2a1b14]' : 'bg-[#fbf4e8]';
  const colorB = mode === 'dark' ? 'bg-[#3c2017]' : 'bg-[#f2dfca]';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer"
          style={{ perspective: '1200px' }}
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.3, delay: isOpening ? 0.8 : 0 }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <div className="absolute inset-0 grid grid-cols-6">
            {slats.map((index) => (
              <motion.div
                key={index}
                className={`h-full border-x border-[#d99b1e]/25 ${index % 2 === 0 ? colorA : colorB}`}
                style={{ transformOrigin: 'center center' }}
                animate={isOpening ? { rotateY: 92, opacity: 0.1 } : { rotateY: 0, opacity: 1 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.06,
                  ease: [0.55, 0, 0.25, 1],
                }}
              />
            ))}
          </div>

          <motion.div
            className="relative z-10 w-[86%] max-w-xs rounded-[2rem] border-2 border-[#d99b1e]/70 bg-[#b85036] px-7 py-10 text-center text-[#fbf6ee] shadow-2xl"
            animate={isOpening ? { scale: 0.82, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.42 }}
          >
            <AdeyAbebaBloom className="w-16 h-16 mx-auto text-[#f8d15c] mb-4" />
            <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#fce39c] mb-2">
              {greeting}
            </p>
            <h2
              className="text-3xl sm:text-4xl mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.22em] opacity-80 mb-6">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#f8d15c] px-6 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#2a1b14]">
              {hint}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 4. Rising Coffee-Steam Mist Dissolve (Bunna & Package Builder)
/**
 * Soft warm Ethiopian bunna ceremony dissolve: glowing incense/steam blur
 * drifts upward like jebena aroma clearing into the linen studio.
 */
export function JebenaSteamReveal({
  coupleLabel,
  monogram = 'L & N',
  greeting = 'Bunna & Celebration',
  hint = 'Tap to Clear the Mist',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1120,
    onOpen,
    onStartPlay
  );
  const baseBg =
    mode === 'dark'
      ? 'bg-gradient-to-t from-[#18100c] via-[#2b1b12] to-[#1d140e] text-[#f2e8da]'
      : 'bg-gradient-to-t from-[#5d3720] via-[#a77a52] to-[#f6f0e6] text-[#261810]';

  const steamWisps = [
    { left: '22%', delay: 0 },
    { left: '50%', delay: 0.1 },
    { left: '78%', delay: 0.18 },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer px-6 ${baseBg}`}
          initial={{ opacity: 1 }}
          animate={
            isOpening
              ? { y: '-22%', opacity: 0, filter: 'blur(26px)' }
              : { y: '0%', opacity: 1, filter: 'blur(0px)' }
          }
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          {steamWisps.map((wisp) => (
            <motion.div
              key={wisp.left}
              className="pointer-events-none absolute bottom-0 w-44 h-72 rounded-full bg-[#f8efe2]/25 blur-3xl"
              style={{ left: wisp.left, transform: 'translateX(-50%)' }}
              animate={
                isOpening
                  ? { y: '-140vh', scale: 2.2, opacity: 0 }
                  : { y: [-12, -52, -12], opacity: [0.25, 0.5, 0.25] }
              }
              transition={{
                duration: isOpening ? 0.95 : 4.2,
                delay: wisp.delay,
                repeat: isOpening ? 0 : Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          <div className="relative z-10 text-center max-w-sm rounded-3xl border border-[#f8efe2]/45 bg-[#f8efe2]/85 px-8 py-10 text-[#2b1a10] shadow-2xl backdrop-blur-md">
            <JebenaIcon className="w-16 h-16 mx-auto text-[#6e4124] mb-3" />
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9c6a1e] mb-2">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-5xl mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.28em] uppercase opacity-70 mb-6">
              {monogram}
            </p>
            <span className="inline-block rounded-full bg-[#6e4124] px-7 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f6f0e6]">
              {hint}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 5. Asymmetric 30/70 Architectural Rail Slide (Axum Sandstone Rail)
/**
 * Mirrors Axum's actual layout: narrow bronze-sandstone left rail slides left
 * while the wide cream journal panel glides smoothly to the right.
 */
export function AxumMonolithReveal({
  coupleLabel,
  monogram = 'M · A',
  greeting = 'Architectural Edition',
  hint = 'Slide the Rail Open',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1020,
    onOpen,
    onStartPlay
  );
  const rightBg = mode === 'dark' ? 'bg-[#1d1713] text-[#f5efe6]' : 'bg-[#f3ece0] text-[#26201a]';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex overflow-hidden select-none cursor-pointer"
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.3, delay: isOpening ? 0.72 : 0 }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          {/* Narrow 30% Sandstone Monolith Rail */}
          <motion.div
            className="w-[32%] sm:w-[28%] h-full bg-[#8f5b2e] border-r-2 border-[#d4b896]/60 flex flex-col items-center justify-center p-4 text-[#faf5ee]"
            animate={{ x: isOpening ? '-104%' : '0%' }}
            transition={{ duration: 0.88, ease: [0.65, 0, 0.35, 1] }}
          >
            <AxumSteleMotif className="w-10 h-28 sm:w-12 sm:h-36 text-[#f5e3c8]" />
            <span className="mt-4 font-sans text-[9px] tracking-[0.3em] uppercase opacity-85">
              {monogram}
            </span>
          </motion.div>

          {/* Wide 70% Journal Sheet */}
          <motion.div
            className={`flex-1 h-full flex flex-col justify-center items-start p-7 sm:p-16 ${rightBg}`}
            animate={{ x: isOpening ? '104%' : '0%' }}
            transition={{ duration: 0.88, ease: [0.65, 0, 0.35, 1] }}
          >
            <p className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase text-[#9a6332] mb-3">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-6xl leading-[1.04] mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <div className="h-px w-24 bg-[#9a6332]/50 mb-7" />
            <span className="inline-block bg-[#9a6332] text-[#faf5ee] px-6 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.24em]">
              {hint}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion

// #region 6. Zema Layered Card-Deck Fan Sweep (Zema Indigo Card Deck)
/**
 * Three stacked indigo & gold chapter cards fan outward and glide aside like sheet music.
 */
export function ZemaVinylReveal({
  coupleLabel,
  monogram = 'CH. 01',
  greeting = 'A Melody of Us',
  hint = 'Deal the First Card',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1080,
    onOpen,
    onStartPlay
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#151829]/96 overflow-hidden select-none cursor-pointer px-6"
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.4, delay: isOpening ? 0.68 : 0 }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <motion.div
            className="absolute w-72 h-96 rounded-3xl border border-[#e3c37f]/35 bg-[#232947] shadow-2xl"
            initial={{ rotate: -8, x: -18, y: 8 }}
            animate={
              isOpening
                ? { rotate: -28, x: '-145%', opacity: 0 }
                : { rotate: -8, x: -18, y: 8, opacity: 1 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="absolute w-72 h-96 rounded-3xl border border-[#e3c37f]/35 bg-[#2d355a] shadow-2xl"
            initial={{ rotate: 8, x: 18, y: 12 }}
            animate={
              isOpening
                ? { rotate: 28, x: '145%', opacity: 0 }
                : { rotate: 8, x: 18, y: 12, opacity: 1 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.div
            className="relative z-10 w-full max-w-xs rounded-3xl border border-[#e3c37f]/65 bg-[#f7f3f0] px-7 py-10 text-center text-[#1d2340] shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
            animate={
              isOpening
                ? { y: '-125%', rotate: 6, opacity: 0 }
                : { y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.82, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-[#36406b] mb-3">
              {monogram} • {greeting}
            </p>
            <ZemaCadenceLines className="w-36 h-6 mx-auto text-[#b9934c] mb-5" />
            <h2
              className="text-4xl mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <motion.span
              className="inline-block rounded-full bg-[#36406b] px-6 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f7f3f0]"
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.1, repeat: Infinity }}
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

// #region 7. Lalibela 3D Arched Courtyard Doors (Lalibela Broadsheet)
/**
 * Twin rock-hewn terracotta arched doors swing outward with 3D perspective.
 */
export function LalibelaArchReveal({
  coupleLabel,
  monogram = 'Q & Y',
  greeting = 'Sacred Courtyard Edition',
  hint = 'Open Courtyard Doors',
  onOpen,
  onStartPlay,
}: RevealProps) {
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1150,
    onOpen,
    onStartPlay
  );
  const frameBg = mode === 'dark' ? 'bg-[#1c1310]' : 'bg-[#ede0d3]';
  const doorBg = mode === 'dark' ? 'bg-[#4f261e]' : 'bg-[#9e4b3c]';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none cursor-pointer ${frameBg}`}
          style={{ perspective: '1400px' }}
          initial={{ opacity: 1 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.45, delay: isOpening ? 0.7 : 0 }}
          onClick={triggerOpen}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label={hint}
        >
          <motion.div
            className={`absolute inset-y-0 left-0 w-1/2 border-r-2 border-[#d8be7d]/60 ${doorBg}`}
            style={{ transformOrigin: 'left center' }}
            animate={{ rotateY: isOpening ? -105 : 0 }}
            transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="absolute inset-6 sm:inset-10 rounded-tl-full border border-[#d8be7d]/35 border-r-0" />
          </motion.div>
          <motion.div
            className={`absolute inset-y-0 right-0 w-1/2 border-l-2 border-[#d8be7d]/60 ${doorBg}`}
            style={{ transformOrigin: 'right center' }}
            animate={{ rotateY: isOpening ? 105 : 0 }}
            transition={{ duration: 1.0, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="absolute inset-6 sm:inset-10 rounded-tr-full border border-[#d8be7d]/35 border-l-0" />
          </motion.div>

          <motion.div
            className="relative z-10 text-center text-[#f9f1e7] px-6"
            animate={{ scale: isOpening ? 0.85 : 1, opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.45 }}
          >
            <LalibelaCrossMedallion className="w-16 h-16 mx-auto text-[#f0d895] mb-4" />
            <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#f0d895] mb-2">
              {greeting}
            </p>
            <h2
              className="text-4xl sm:text-5xl mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {coupleLabel}
            </h2>
            <p className="font-sans text-[10px] tracking-[0.26em] opacity-80 mb-6">
              {monogram}
            </p>
            <span className="inline-block rounded-full border border-[#f0d895]/75 bg-[#1c1310]/40 px-6 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.24em]">
              {hint}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// #endregion
