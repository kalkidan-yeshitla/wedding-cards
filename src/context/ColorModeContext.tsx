import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  resolveInitialColorMode,
  savePreference,
  syncQueryParam,
} from '../utils/ethiopianCalendar';
import { ColorModeContext } from './useColorMode';
import type { ColorMode } from '../types/cultural';

const APP_MODE_STORAGE_KEY = 'wedding-app-mode';

// #region Global Color Mode Provider
/**
 * Provides unified Light/Dark mode state across every template, opening
 * reveal, and shared component. Respects prefers-color-scheme on first visit
 * and persists the guest's choice in localStorage.
 */
export default function ColorModeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [mode, setModeState] = useState<ColorMode>(() =>
    resolveInitialColorMode(APP_MODE_STORAGE_KEY, 'light')
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  const setMode = (next: ColorMode) => {
    setModeState(next);
    savePreference(APP_MODE_STORAGE_KEY, next);
    syncQueryParam('mode', next);
  };

  const toggleMode = () => {
    setModeState((prev) => {
      const next: ColorMode = prev === 'light' ? 'dark' : 'light';
      savePreference(APP_MODE_STORAGE_KEY, next);
      syncQueryParam('mode', next);
      return next;
    });
  };

  return (
    <ColorModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </ColorModeContext.Provider>
  );
}
// #endregion
