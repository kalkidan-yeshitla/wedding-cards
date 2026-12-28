import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  resolveInitialLocale,
  savePreference,
  syncQueryParam,
} from '../utils/ethiopianCalendar';
import { LocaleContext } from './useLocale';
import type { LocaleCode } from '../types/cultural';

const APP_LOCALE_STORAGE_KEY = 'wedding-app-locale';

// #region Global Locale Provider
/**
 * Provides unified EN/AM localization state across every template, opening
 * reveal, and shared component without losing scroll position on switch.
 */
export default function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(() =>
    resolveInitialLocale(APP_LOCALE_STORAGE_KEY)
  );

  useEffect(() => {
    document.documentElement.setAttribute('lang', locale);
  }, [locale]);

  const setLocale = (next: LocaleCode) => {
    setLocaleState(next);
    savePreference(APP_LOCALE_STORAGE_KEY, next);
    syncQueryParam('lang', next);
  };

  const toggleLocale = () => {
    setLocaleState((prev) => {
      const next: LocaleCode = prev === 'en' ? 'am' : 'en';
      savePreference(APP_LOCALE_STORAGE_KEY, next);
      syncQueryParam('lang', next);
      return next;
    });
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}
// #endregion
