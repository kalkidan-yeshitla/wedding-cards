import { motion, AnimatePresence } from 'motion/react';
import { TiletBorder } from '../EthiopianMotifs';
import { useColorMode } from '../../context/useColorMode';
import { useLocale } from '../../context/useLocale';
import { useRevealState } from './useRevealState';
import type { EventRevealEffect, EventTemplatePack } from '../../types/eventPacks';

interface EventPackRevealProps {
  pack: EventTemplatePack;
  onOpen: () => void;
  onStartPlay?: () => void;
}

type RevealFamily =
  | 'split-curtain'
  | 'top-flip-3d'
  | 'left-page-turn'
  | 'diamond-iris'
  | 'zoom-through'
  | 'venetian-slats'
  | 'horizontal-strips'
  | 'checkered-grid'
  | 'scroll-rod-wipe'
  | 'gravity-drop'
  | 'envelope-flap-3d'
  | 'mist-rise';

// Map each of the 30 unique template reveal IDs to distinct physical mechanics
// so no two templates inside the same category share an animation family.
const EFFECT_FAMILY: Record<EventRevealEffect, RevealFamily> = {
  // Birthdays (6 distinct)
  'sparkler-pop': 'zoom-through',
  'menu-accordion': 'left-page-turn',
  'mesob-circle-lift': 'diamond-iris',
  'ticket-tear': 'gravity-drop',
  'spotlight-sweep': 'venetian-slats',
  'balloon-drift': 'mist-rise',
  // Baby Showers & Kiristina (6 distinct)
  'cloud-part': 'split-curtain',
  'storybook-flip': 'left-page-turn',
  'cross-halo-bloom': 'diamond-iris',
  'stork-drop': 'gravity-drop',
  'cradle-rock': 'top-flip-3d',
  'ribbon-weave': 'horizontal-strips',
  // Confessions (6 distinct)
  'stamp-peel': 'envelope-flap-3d',
  'zine-unfold': 'left-page-turn',
  'wax-heart-glow': 'diamond-iris',
  'cup-steam-fade': 'mist-rise',
  'keyhole-zoom': 'zoom-through',
  'polaroid-fan': 'venetian-slats',
  // Proposals (6 distinct)
  'ring-box-open': 'envelope-flap-3d',
  'editorial-slide': 'top-flip-3d',
  'tilet-louver': 'venetian-slats',
  'horizon-rise': 'mist-rise',
  'diamond-shutter': 'diamond-iris',
  'scroll-reveal': 'scroll-rod-wipe',
  // Corporate Events (6 distinct)
  'glass-wipe': 'scroll-rod-wipe',
  'swiss-bands': 'horizontal-strips',
  'gold-divider-part': 'split-curtain',
  'shutter-drop': 'gravity-drop',
  'badge-scan-wipe': 'top-flip-3d',
  'grid-matrix-dissolve': 'checkered-grid',
};

interface CardBadgeProps {
  greeting: string;
  title: string;
  monogram: string;
  hint: string;
  bg: string;
  ink: string;
  accent: string;
  accentInk: string;
  gold: string;
  displayFont: 'serif' | 'fraunces';
  isOpening: boolean;
}

// #region Center Reveal Card Badge
function RevealCenterCard({
  greeting,
  title,
  monogram,
  hint,
  bg,
  ink,
  accent,
  accentInk,
  gold,
  displayFont,
  isOpening,
}: CardBadgeProps) {
  const fontVar =
    displayFont === 'serif'
      ? "'Cormorant Garamond', 'Noto Serif Ethiopic', Georgia, serif"
      : "'Fraunces', 'Noto Serif Ethiopic', Georgia, serif";

  return (
    <motion.div
      className="relative z-10 w-[86%] max-w-sm rounded-3xl border px-7 py-10 text-center shadow-2xl"
      style={{
        backgroundColor: bg,
        color: ink,
        borderColor: `${gold}80`,
      }}
      animate={isOpening ? { scale: 0.86, opacity: 0 } : { scale: 1, opacity: 1 }}
      transition={{ duration: 0.42 }}
    >
      <p
        className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] mb-2"
        style={{ color: gold }}
      >
        {greeting}
      </p>
      <h2 className="text-4xl sm:text-5xl leading-[1.04] mb-2" style={{ fontFamily: fontVar }}>
        {title}
      </h2>
      <p className="font-sans text-[10px] tracking-[0.28em] uppercase opacity-70 mb-6">
        {monogram}
      </p>
      <span
        className="inline-block rounded-full px-7 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.2em]"
        style={{ backgroundColor: accent, color: accentInk }}
      >
        {hint}
      </span>
    </motion.div>
  );
}
// #endregion

// #region Specialized Multi-Panel Motion Renderers
function SplitPanels({ bg, altBg, gold, isOpening }: { bg: string; altBg: string; gold: string; isOpening: boolean }) {
  return (
    <>
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 border-r"
        style={{ backgroundColor: bg, borderColor: `${gold}55` }}
        animate={{ x: isOpening ? '-104%' : '0%' }}
        transition={{ duration: 0.88, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 border-l"
        style={{ backgroundColor: altBg, borderColor: `${gold}55` }}
        animate={{ x: isOpening ? '104%' : '0%' }}
        transition={{ duration: 0.88, ease: [0.65, 0, 0.35, 1] }}
      />
    </>
  );
}

function VenetianPanels({ bg, altBg, gold, isOpening }: { bg: string; altBg: string; gold: string; isOpening: boolean }) {
  return (
    <div className="absolute inset-0 grid grid-cols-6" style={{ perspective: '1200px' }}>
      {[0, 1, 2, 3, 4, 5].map((idx) => (
        <motion.div
          key={idx}
          className="h-full border-x"
          style={{
            backgroundColor: idx % 2 === 0 ? bg : altBg,
            borderColor: `${gold}35`,
          }}
          animate={isOpening ? { rotateY: 92, opacity: 0.1 } : { rotateY: 0, opacity: 1 }}
          transition={{ duration: 0.62, delay: idx * 0.06, ease: [0.55, 0, 0.25, 1] }}
        />
      ))}
    </div>
  );
}

function StripPanels({ bg, altBg, gold, isOpening }: { bg: string; altBg: string; gold: string; isOpening: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col">
      {[0, 1, 2, 3, 4].map((idx) => (
        <motion.div
          key={idx}
          className="flex-1 w-full border-y"
          style={{
            backgroundColor: idx % 2 === 0 ? bg : altBg,
            borderColor: `${gold}30`,
          }}
          animate={{ x: isOpening ? (idx % 2 === 0 ? '106%' : '-106%') : '0%' }}
          transition={{ duration: 0.68, delay: idx * 0.06, ease: [0.76, 0, 0.24, 1] }}
        />
      ))}
    </div>
  );
}

function GridPanels({ bg, altBg, gold, isOpening }: { bg: string; altBg: string; gold: string; isOpening: boolean }) {
  const cells = Array.from({ length: 16 }, (_, idx) => ({
    id: idx,
    delay: ((idx % 4) + Math.floor(idx / 4)) * 0.055,
    alt: ((idx % 4) + Math.floor(idx / 4)) % 2 === 0,
  }));
  return (
    <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
      {cells.map((cell) => (
        <motion.div
          key={cell.id}
          className="border"
          style={{
            backgroundColor: cell.alt ? bg : altBg,
            borderColor: `${gold}30`,
          }}
          animate={isOpening ? { scale: 0, rotate: 18, opacity: 0 } : { scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.44, delay: cell.delay, ease: [0.55, 0, 0.2, 1] }}
        />
      ))}
    </div>
  );
}
// #endregion

// #region Universal Multi-Category Unveiling Animation Component
export default function EventPackReveal({ pack, onOpen, onStartPlay }: EventPackRevealProps) {
  const { locale } = useLocale();
  const { mode } = useColorMode();
  const { isOpening, isVisible, triggerOpen, handleKeyDown } = useRevealState(
    1080,
    onOpen,
    onStartPlay
  );

  const family = EFFECT_FAMILY[pack.revealEffect];
  const isDark = mode === 'dark';
  const bg = isDark ? pack.palette.bgDark : pack.palette.bgLight;
  const altBg = isDark ? pack.palette.surfaceAltDark : pack.palette.surfaceAltLight;
  const surface = isDark ? pack.palette.surfaceDark : pack.palette.surfaceLight;
  const ink = isDark ? pack.palette.inkDark : pack.palette.inkLight;
  const accent = isDark ? pack.palette.accentDark : pack.palette.accentLight;
  const accentInk = isDark ? pack.palette.accentInkDark : pack.palette.accentInkLight;
  const gold = isDark ? pack.palette.goldDark : pack.palette.goldLight;

  const badgeProps: CardBadgeProps = {
    greeting: pack.greeting[locale],
    title: pack.honoreeName[locale],
    monogram: pack.monogram,
    hint: pack.hint[locale],
    bg: surface,
    ink,
    accent,
    accentInk,
    gold,
    displayFont: pack.displayFont,
    isOpening,
  };

  if (!isVisible) return null;

  const isMultiPanel =
    family === 'split-curtain' ||
    family === 'venetian-slats' ||
    family === 'horizontal-strips' ||
    family === 'checkered-grid' ||
    family === 'envelope-flap-3d';

  const singleMotion = getSingleContainerMotion(family, isOpening);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] overflow-hidden select-none cursor-pointer"
        style={{ perspective: '1500px' }}
        onClick={triggerOpen}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={pack.hint[locale]}
      >
        {isMultiPanel ? (
          <motion.div
            className="w-full h-full flex items-center justify-center relative"
            style={{ backgroundColor: family === 'envelope-flap-3d' ? altBg : 'transparent' }}
            animate={{ opacity: isOpening ? 0 : 1 }}
            transition={{ duration: 0.3, delay: isOpening ? 0.76 : 0 }}
          >
            {family === 'split-curtain' && <SplitPanels bg={bg} altBg={altBg} gold={gold} isOpening={isOpening} />}
            {family === 'venetian-slats' && <VenetianPanels bg={bg} altBg={altBg} gold={gold} isOpening={isOpening} />}
            {family === 'horizontal-strips' && <StripPanels bg={bg} altBg={altBg} gold={gold} isOpening={isOpening} />}
            {family === 'checkered-grid' && <GridPanels bg={bg} altBg={altBg} gold={gold} isOpening={isOpening} />}
            {family === 'envelope-flap-3d' && (
              <motion.div
                className="absolute inset-x-0 top-0 h-[56%] shadow-2xl"
                style={{
                  backgroundColor: accent,
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  transformOrigin: 'top center',
                }}
                animate={{ rotateX: isOpening ? 175 : 0 }}
                transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
              />
            )}
            <RevealCenterCard {...badgeProps} />
          </motion.div>
        ) : (
          <motion.div
            className="w-full h-full flex flex-col items-center justify-center relative px-6"
            style={{ backgroundColor: bg, transformOrigin: singleMotion.origin }}
            initial={singleMotion.initial}
            animate={singleMotion.animate}
            transition={{ duration: 0.94, ease: [0.65, 0, 0.35, 1] }}
          >
            {pack.layout === 'habesha-heritage' && (
              <div className="absolute inset-x-0 top-0 py-3">
                <TiletBorder accentClass="text-current" />
              </div>
            )}
            {family === 'scroll-rod-wipe' && (
              <motion.div
                className="pointer-events-none absolute inset-y-0 w-3 shadow-xl"
                style={{ backgroundColor: gold }}
                animate={{ left: isOpening ? '100%' : '0%', opacity: isOpening ? 1 : 0 }}
                transition={{ duration: 0.94, ease: [0.65, 0, 0.35, 1] }}
              />
            )}
            <RevealCenterCard {...badgeProps} />
          </motion.div>
        )}
      </div>
    </AnimatePresence>
  );
}

function getSingleContainerMotion(family: RevealFamily, isOpening: boolean) {
  if (family === 'top-flip-3d') {
    return {
      origin: 'top center',
      initial: { rotateX: 0, opacity: 1 },
      animate: isOpening ? { rotateX: 88, opacity: 0, y: -36 } : { rotateX: 0, opacity: 1, y: 0 },
    };
  }
  if (family === 'left-page-turn') {
    return {
      origin: 'left center',
      initial: { rotateY: 0, opacity: 1 },
      animate: isOpening ? { rotateY: -98, opacity: 0.1 } : { rotateY: 0, opacity: 1 },
    };
  }
  if (family === 'diamond-iris') {
    return {
      origin: 'center center',
      initial: { clipPath: 'polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)', opacity: 1 },
      animate: isOpening
        ? { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)', opacity: 0.1 }
        : { clipPath: 'polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)', opacity: 1 },
    };
  }
  if (family === 'zoom-through') {
    return {
      origin: 'center center',
      initial: { scale: 1, opacity: 1 },
      animate: isOpening
        ? { scale: 2.1, opacity: 0, filter: 'blur(12px)' }
        : { scale: 1, opacity: 1, filter: 'blur(0px)' },
    };
  }
  if (family === 'scroll-rod-wipe') {
    return {
      origin: 'center center',
      initial: { clipPath: 'inset(0 0% 0 0)', opacity: 1 },
      animate: isOpening
        ? { clipPath: 'inset(0 0% 0 100%)', opacity: 1 }
        : { clipPath: 'inset(0 0% 0 0)', opacity: 1 },
    };
  }
  if (family === 'gravity-drop') {
    return {
      origin: 'center center',
      initial: { y: '0%', rotate: 0, opacity: 1 },
      animate: isOpening ? { y: '108%', rotate: 7, opacity: 0.25 } : { y: '0%', rotate: 0, opacity: 1 },
    };
  }
  return {
    origin: 'center center',
    initial: { y: '0%', opacity: 1 },
    animate: isOpening
      ? { y: '-22%', opacity: 0, filter: 'blur(22px)' }
      : { y: '0%', opacity: 1, filter: 'blur(0px)' },
  };
}
// #endregion
