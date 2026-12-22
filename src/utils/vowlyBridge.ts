import type { ColorMode, LocaleCode } from '../types/cultural';
import type {
  FeatureFlags,
  InvitationConfig,
  ThemeId,
} from '../types/invitation';
import { isThemeId } from '../config/themes';

// #region Bridge Types
export type VowlyFeatureKey =
  | 'envelope'
  | 'music'
  | 'countdown'
  | 'couple'
  | 'story'
  | 'schedule'
  | 'dressCode'
  | 'events'
  | 'map'
  | 'gallery'
  | 'rsvp'
  | 'gifts'
  | 'calendar'
  | 'guestbook'
  | 'guestbookPhotos'
  | 'localization'
  | 'themeToggle'
  | 'dualCalendar'
  | 'packageBuilder';

export type LanguagePreference = 'en' | 'am' | 'both';

export interface VowlyCustomPayload {
  theme?: ThemeId;
  locale?: LocaleCode;
  languageMode?: LanguagePreference;
  mode?: ColorMode;
  features?: Partial<Record<VowlyFeatureKey, boolean>>;
  coupleLabel?: string;
  monogram?: string;
  eyebrow?: string;
  heading?: string;
  message?: string;
  signature?: string;
  dateLine?: string;
  targetDate?: string;
  eventReminder?: string;
  groomName?: string;
  groomQuote?: string;
  brideName?: string;
  brideQuote?: string;
  venueName?: string;
  venueAddress?: string;
  eventDateDisplay?: string;
  eventTimeDisplay?: string;
  envelopeGreeting?: string;
  envelopeHint?: string;
  skipIntro?: boolean;
}

export interface VowlyReadyMessage {
  type: 'VOWLY_READY';
  templateId: string;
  templateName: string;
  defaultTheme: ThemeId;
  openingStyle: string;
  supportedFeatures: VowlyFeatureKey[];
  defaults: VowlyCustomPayload;
}
// #endregion

// #region Feature Mapping Constants
const FEATURE_KEYS: VowlyFeatureKey[] = [
  'envelope',
  'music',
  'countdown',
  'couple',
  'story',
  'schedule',
  'dressCode',
  'events',
  'map',
  'gallery',
  'rsvp',
  'gifts',
  'calendar',
  'guestbook',
  'guestbookPhotos',
  'localization',
  'themeToggle',
  'dualCalendar',
  'packageBuilder',
];

const MAX_TEXT_LENGTH = 500;
const MAX_CUSTOM_PARAM_LENGTH = 16000;
// #endregion

// #region Safe Parsing & Origin Helpers
/**
 * Strips trailing '=' padding without regex to keep URL decoding safe and simple.
 */
function padBase64(value: string): string {
  const normalized = value.replaceAll('-', '+').replaceAll('_', '/');
  const remainder = normalized.length % 4;
  if (remainder === 0) return normalized;
  return normalized + '='.repeat(4 - remainder);
}

function readSafeText(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  return value.slice(0, MAX_TEXT_LENGTH);
}

function readSafeFeatures(
  raw: unknown
): Partial<Record<VowlyFeatureKey, boolean>> | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const source = raw as Record<string, unknown>;
  const clean: Partial<Record<VowlyFeatureKey, boolean>> = {};
  for (const key of FEATURE_KEYS) {
    if (typeof source[key] === 'boolean') {
      clean[key] = source[key];
    }
  }
  return clean;
}

function assignTextFields(
  target: VowlyCustomPayload,
  source: Record<string, unknown>
): void {
  const textKeys: Array<keyof VowlyCustomPayload> = [
    'coupleLabel',
    'monogram',
    'eyebrow',
    'heading',
    'message',
    'signature',
    'dateLine',
    'targetDate',
    'eventReminder',
    'groomName',
    'groomQuote',
    'brideName',
    'brideQuote',
    'venueName',
    'venueAddress',
    'eventDateDisplay',
    'eventTimeDisplay',
    'envelopeGreeting',
    'envelopeHint',
  ];
  for (const key of textKeys) {
    const val = readSafeText(source[key]);
    if (val !== undefined) {
      (target as Record<string, unknown>)[key] = val;
    }
  }
}

function assignPreferences(
  target: VowlyCustomPayload,
  source: Record<string, unknown>
): void {
  if (typeof source.theme === 'string' && isThemeId(source.theme)) {
    target.theme = source.theme;
  }
  if (source.locale === 'en' || source.locale === 'am') {
    target.locale = source.locale;
  }
  if (
    source.languageMode === 'en' ||
    source.languageMode === 'am' ||
    source.languageMode === 'both'
  ) {
    target.languageMode = source.languageMode;
  }
  if (source.mode === 'light' || source.mode === 'dark') {
    target.mode = source.mode;
  }
  if (typeof source.skipIntro === 'boolean') {
    target.skipIntro = source.skipIntro;
  }
}

/**
 * Decodes a base64url-encoded Vowly customization payload from `?custom=`.
 * Returns null if missing, oversized, or malformed.
 */
export function decodeCustomPayload(encoded: string): VowlyCustomPayload | null {
  if (!encoded || encoded.length > MAX_CUSTOM_PARAM_LENGTH) return null;
  try {
    const binary = atob(padBase64(encoded));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    const source = parsed as Record<string, unknown>;
    const payload: VowlyCustomPayload = {};
    assignPreferences(payload, source);
    const features = readSafeFeatures(source.features);
    if (features) payload.features = features;
    assignTextFields(payload, source);
    return payload;
  } catch {
    return null;
  }
}

/**
 * Reads an optional `?custom=` payload from the current URL query string.
 */
export function readInitialCustomPayload(): VowlyCustomPayload | null {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('custom');
  if (!raw) return null;
  return decodeCustomPayload(raw);
}

/**
 * Returns true when this app is mounted inside the Vowly Self-Service iframe.
 */
export function isEmbedMode(): boolean {
  const params = new URLSearchParams(window.location.search);
  return params.get('embed') === 'true';
}

/**
 * Resolves the expected parent origin when embedded inside Vowly.
 * Prefers configured VITE_PARENT_ORIGIN, falling back to document.referrer origin.
 */
export function resolveAllowedParentOrigin(): string | null {
  const configured = (import.meta.env.VITE_PARENT_ORIGIN || '').trim();
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      return null;
    }
  }
  if (document.referrer) {
    try {
      return new URL(document.referrer).origin;
    } catch {
      return null;
    }
  }
  return null;
}

export function isTrustedParentOrigin(
  eventOrigin: string,
  allowedOrigin: string | null
): boolean {
  if (!eventOrigin) return false;
  if (eventOrigin === window.location.origin) return true;
  if (allowedOrigin) return eventOrigin === allowedOrigin;
  return false;
}
// #endregion

// #region Config Projection & Merging
/**
 * Extracts only the features enabled by default on the active template so
 * Vowly's checklist reflects the template's real capabilities.
 */
export function getSupportedFeatures(
  config: InvitationConfig
): VowlyFeatureKey[] {
  return FEATURE_KEYS.filter((key) => Boolean(config.features[key]));
}

/**
 * Builds the default editable payload sent to Vowly in `VOWLY_READY`.
 */
export function extractPayloadDefaults(
  config: InvitationConfig
): VowlyCustomPayload {
  const firstEvent = config.eventsSection.events[0];
  return {
    theme: config.defaultTheme,
    coupleLabel: config.coupleLabel,
    monogram: config.monogram,
    eyebrow: config.hero.eyebrow,
    heading: config.hero.heading,
    message: config.hero.message,
    signature: config.hero.signature,
    dateLine: config.hero.dateLine,
    targetDate: config.countdown.targetDate,
    eventReminder: config.countdown.eventReminder,
    groomName: config.couple.groom.name,
    groomQuote: config.couple.groom.quote,
    brideName: config.couple.bride.name,
    brideQuote: config.couple.bride.quote,
    venueName: firstEvent?.venueName ?? config.eventsSection.map.venueName,
    venueAddress: firstEvent?.address ?? config.eventsSection.map.address,
    eventDateDisplay: firstEvent?.dateDisplay,
    eventTimeDisplay: firstEvent?.timeDisplay,
    envelopeGreeting: config.envelope.greeting,
    envelopeHint: config.envelope.hint,
  };
}

/**
 * Merges feature toggles safely: callers may turn off supported sections,
 * but cannot enable sections that a template does not implement.
 */
function mergeFeatureFlags(
  base: FeatureFlags,
  overrides: Partial<Record<VowlyFeatureKey, boolean>> | undefined
): FeatureFlags {
  if (!overrides) return base;
  const next: FeatureFlags = { ...base };
  for (const key of FEATURE_KEYS) {
    if (base[key] && overrides[key] === false) {
      next[key] = false;
    }
  }
  return next;
}

function mergeEventsSection(
  base: InvitationConfig['eventsSection'],
  payload: VowlyCustomPayload
): InvitationConfig['eventsSection'] {
  const hasVenueUpdate =
    payload.venueName !== undefined ||
    payload.venueAddress !== undefined ||
    payload.eventDateDisplay !== undefined ||
    payload.eventTimeDisplay !== undefined;
  if (!hasVenueUpdate) return base;

  const events = base.events.map((evt, index) =>
    index === 0
      ? {
          ...evt,
          venueName: payload.venueName ?? evt.venueName,
          address: payload.venueAddress ?? evt.address,
          dateDisplay: payload.eventDateDisplay ?? evt.dateDisplay,
          timeDisplay: payload.eventTimeDisplay ?? evt.timeDisplay,
        }
      : evt
  );

  return {
    ...base,
    events,
    map: {
      ...base.map,
      venueName: payload.venueName ?? base.map.venueName,
      badge: payload.venueName ?? base.map.badge,
      address: payload.venueAddress ?? base.map.address,
    },
  };
}

/**
 * Applies a Vowly custom payload on top of the localized template config
 * without mutating the source template object.
 */
export function applyCustomPayload(
  base: InvitationConfig,
  payload: VowlyCustomPayload | null
): InvitationConfig {
  if (!payload) return base;
  return {
    ...base,
    coupleLabel: payload.coupleLabel ?? base.coupleLabel,
    monogram: payload.monogram ?? base.monogram,
    envelope: {
      ...base.envelope,
      greeting: payload.envelopeGreeting ?? base.envelope.greeting,
      hint: payload.envelopeHint ?? base.envelope.hint,
    },
    hero: {
      ...base.hero,
      eyebrow: payload.eyebrow ?? base.hero.eyebrow,
      heading: payload.heading ?? base.hero.heading,
      message: payload.message ?? base.hero.message,
      signature: payload.signature ?? base.hero.signature,
      dateLine: payload.dateLine ?? base.hero.dateLine,
    },
    countdown: {
      ...base.countdown,
      targetDate: payload.targetDate ?? base.countdown.targetDate,
      eventReminder: payload.eventReminder ?? base.countdown.eventReminder,
    },
    couple: {
      ...base.couple,
      groom: {
        ...base.couple.groom,
        name: payload.groomName ?? base.couple.groom.name,
        quote: payload.groomQuote ?? base.couple.groom.quote,
      },
      bride: {
        ...base.couple.bride,
        name: payload.brideName ?? base.couple.bride.name,
        quote: payload.brideQuote ?? base.couple.bride.quote,
      },
    },
    eventsSection: mergeEventsSection(base.eventsSection, payload),
    features: mergeFeatureFlags(base.features, payload.features),
  };
}

/**
 * Builds the `VOWLY_READY` handshake message for the active template.
 */
export function buildReadyMessage(
  templateId: string,
  config: InvitationConfig
): VowlyReadyMessage {
  return {
    type: 'VOWLY_READY',
    templateId,
    templateName: config.templateName ?? templateId,
    defaultTheme: config.defaultTheme,
    openingStyle: config.openingStyle ?? 'envelope',
    supportedFeatures: getSupportedFeatures(config),
    defaults: extractPayloadDefaults(config),
  };
}
// #endregion
