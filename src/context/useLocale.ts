import { createContext, useContext } from 'react';
import type { LocaleCode } from '../types/cultural';

export interface LocaleContextValue {
  locale: LocaleCode;
  setLocale: (next: LocaleCode) => void;
  toggleLocale: () => void;
}

export const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  toggleLocale: () => {},
});

/**
 * Returns the active locale and setters for switching languages in place.
 */
export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
