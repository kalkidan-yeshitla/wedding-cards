import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { OpeningStyle } from '../../types/invitation';

export const CUSTOM_REVEAL_STYLES = new Set<OpeningStyle>([
  'editorial-magazine',
  'midnight-iris',
  'meskel-bloom',
  'jebena-steam',
  'axum-monolith',
  'zema-vinyl',
  'lalibela-arch',
  'tassel-turn',
  'editorial-year-wipe',
  'habesha-laurel-gate',
  'campus-pocket-slip',
  'honors-diploma-ribbon',
  'blueprint-fold',
  'champagne-pop',
  'linen-ribbon-fold',
  'shemma-circle-bloom',
  'tea-cup-lift',
  'silk-knot-part',
  'petal-grid-reveal',
]);

export function isCustomRevealStyle(style: OpeningStyle | undefined): boolean {
  return Boolean(style && CUSTOM_REVEAL_STYLES.has(style));
}

export interface RevealProps {
  coupleLabel: string;
  monogram?: string;
  greeting?: string;
  hint?: string;
  onOpen: () => void;
  onStartPlay?: () => void;
}

// #region Shared Opening Animation Lifecycle Hook
/**
 * Manages single-shot opening animation timing, keyboard activation, and
 * safe unmount timer cleanup so switching templates mid-reveal never leaks.
 */
export function useRevealState(
  durationMs: number,
  onOpen: () => void,
  onStartPlay?: () => void
) {
  const [isOpening, setIsOpening] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerOpen = () => {
    if (isOpening) return;
    onStartPlay?.();
    setIsOpening(true);
    timerRef.current = window.setTimeout(() => {
      setIsVisible(false);
      onOpen();
    }, durationMs);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      triggerOpen();
    }
  };

  return { isOpening, isVisible, triggerOpen, handleKeyDown };
}
// #endregion
