import { createContext, useContext } from 'react';
import type { ColorMode } from '../types/cultural';

export interface ColorModeContextValue {
  mode: ColorMode;
  setMode: (next: ColorMode) => void;
  toggleMode: () => void;
}

export const ColorModeContext = createContext<ColorModeContextValue>({
  mode: 'dark',
  setMode: () => {},
  toggleMode: () => {},
});

/**
 * Returns the active color mode (`light` or `dark`) and setters.
 */
export function useColorMode(): ColorModeContextValue {
  return useContext(ColorModeContext);
}
