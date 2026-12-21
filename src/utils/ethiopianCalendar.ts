import type { ColorMode, LocaleCode } from '../types/cultural';

// #region Ethiopian Calendar Constants
const ETHIOPIAN_MONTHS_EN = [
  'Meskerem',
  'Tikimt',
  'Hidar',
  'Tahsas',
  'Tir',
  'Yekatit',
  'Megabit',
  'Miazia',
  'Ginbot',
  'Sene',
  'Hamle',
  'Nehase',
  'Pagume',
];

const ETHIOPIAN_MONTHS_AM = [
  'መስከረም',
  'ጥቅምት',
  'ኅዳር',
  'ታኅሣሥ',
  'ጥር',
  'የካቲት',
  'መጋቢት',
  'ሚያዝያ',
  'ግንቦት',
  'ሰኔ',
  'ሐምሌ',
  'ነሐሴ',
  'ጳጉሜን',
];

// Ethiopian epoch offset relative to Julian Day Number (August 29, 8 CE Julian)
const ETHIOPIAN_EPOCH_JDN = 1723856;
// #endregion

// #region Date Conversion Helpers
export interface EthiopianDateParts {
  year: number;
  monthIndex: number; // 0-indexed (0 = Meskerem, 12 = Pagume)
  day: number;
  monthNameEn: string;
  monthNameAm: string;
}

/**
 * Converts a Gregorian calendar date into its Julian Day Number using integer math.
 */
function gregorianToJdn(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/**
 * Converts an ISO date or Date instance to the exact Ethiopian calendar date
 * (including the 13th month, Pagume). Uses zero regex for security compliance.
 */
export function toEthiopianDate(input: string | Date): EthiopianDateParts {
  const date = typeof input === 'string' ? new Date(input) : input;
  const jdn = gregorianToJdn(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate()
  );
  const r = (jdn - ETHIOPIAN_EPOCH_JDN) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  const year =
    4 * Math.floor((jdn - ETHIOPIAN_EPOCH_JDN) / 1461) +
    Math.floor(r / 365) -
    Math.floor(r / 1460);
  const monthIndex = Math.floor(n / 30);
  const day = (n % 30) + 1;

  return {
    year,
    monthIndex,
    day,
    monthNameEn: ETHIOPIAN_MONTHS_EN[monthIndex] ?? 'Meskerem',
    monthNameAm: ETHIOPIAN_MONTHS_AM[monthIndex] ?? 'መስከረም',
  };
}

/**
 * Formats an ISO date in both Ethiopian and Gregorian calendars.
 */
export function formatDualDateLabel(isoDate: string, locale: LocaleCode): {
  gregorian: string;
  ethiopian: string;
} {
  const date = new Date(isoDate);
  const eth = toEthiopianDate(date);
  const gregorian = date.toLocaleDateString(
    locale === 'am' ? 'am-ET' : 'en-US',
    {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
  );
  const ethiopian =
    locale === 'am'
      ? `${eth.monthNameAm} ${eth.day}፣ ${eth.year} ዓ.ም.`
      : `${eth.monthNameEn} ${eth.day}, ${eth.year} E.C.`;
  return { gregorian, ethiopian };
}

/**
 * Formats an ISO timestamp for Addis Ababa (EAT) and the guest's local timezone.
 */
export function formatTimeZones(isoDate: string, locale: LocaleCode): {
  addisTime: string;
  localTime: string;
  localZone: string;
  isSameZone: boolean;
} {
  const date = new Date(isoDate);
  const formatLocale = locale === 'am' ? 'am-ET' : 'en-US';
  const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const isSameZone = localZone === 'Africa/Addis_Ababa';

  const addisTime = new Intl.DateTimeFormat(formatLocale, {
    timeZone: 'Africa/Addis_Ababa',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);

  const localTime = new Intl.DateTimeFormat(formatLocale, {
    timeZone: localZone,
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);

  return { addisTime, localTime, localZone, isSameZone };
}

/**
 * Computes remaining days, hours, minutes, and seconds until a target ISO date.
 */
export function getCountdownParts(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Sanitizes a display label into a safe lowercase filename slug without regex.
 */
export function toSafeSlug(value: string): string {
  const lower = value.toLowerCase();
  let result = '';
  let lastWasDash = true;

  for (let i = 0; i < lower.length; i++) {
    const ch = lower[i];
    const isAlphaNum =
      (ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9');
    if (isAlphaNum) {
      result += ch;
      lastWasDash = false;
    } else if (!lastWasDash) {
      result += '-';
      lastWasDash = true;
    }
  }

  if (result.endsWith('-')) {
    return result.slice(0, -1);
  }
  return result || 'wedding-invitation';
}
// #endregion

// #region Mode & Locale Preference Resolvers
/**
 * Reads initial Light/Dark mode from URL query, localStorage, or device preference.
 */
export function resolveInitialColorMode(
  storageKey: string,
  fallback: ColorMode = 'light'
): ColorMode {
  if (typeof window === 'undefined') return fallback;

  const queryMode = new URLSearchParams(window.location.search).get('mode');
  if (queryMode === 'light' || queryMode === 'dark') {
    return queryMode;
  }

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing modes
  }

  if (
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return fallback;
}

/**
 * Reads initial EN/AM locale from URL query, localStorage, or browser language.
 */
export function resolveInitialLocale(storageKey: string): LocaleCode {
  if (typeof window === 'undefined') return 'en';

  const queryLang = new URLSearchParams(window.location.search).get('lang');
  if (queryLang === 'en' || queryLang === 'am') {
    return queryLang;
  }

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === 'en' || saved === 'am') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing modes
  }

  const browserLang = (navigator.language || '').toLowerCase();
  if (browserLang.startsWith('am')) {
    return 'am';
  }
  return 'en';
}

/**
 * Picks localized copy without introducing branching complexity in UI components.
 */
export function tr(locale: LocaleCode, en: string, am: string): string {
  return locale === 'am' ? am : en;
}

/**
 * Persists user preference safely without throwing in restricted storage contexts.
 */
export function savePreference(storageKey: string, value: string): void {
  try {
    window.localStorage.setItem(storageKey, value);
  } catch {
    // Storage may be disabled or full
  }
}

/**
 * Updates a single URL query parameter in place so shared links preserve
 * the guest's active language, theme mode, or template without reloading.
 */
export function syncQueryParam(key: string, value: string): void {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set(key, value);
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API restrictions in embedded frames
  }
}

// #endregion
