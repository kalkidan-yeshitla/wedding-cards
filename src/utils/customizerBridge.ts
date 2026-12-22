import { isThemeId } from '../config/themes';
import type {
  FeatureFlags,
  InvitationConfig,
  TemplateId,
  ThemeId,
} from '../types/invitation';
import type { ColorMode, LocaleCode } from '../types/cultural';

export type WeddingFeatureKey =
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

export const ALL_FEATURE_KEYS: WeddingFeatureKey[] = [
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

export interface WeddingCustomPayload {
  theme?: ThemeId;
  locale?: LocaleCode;
  mode?: ColorMode;
  features?: Partial<Record<WeddingFeatureKey, boolean>>;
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
  templateId: TemplateId;
  templateName: string;
  defaultTheme: ThemeId;
  openingStyle: string;
  supportedFeatures: WeddingFeatureKey[];
  defaults: WeddingCustomPayload;
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' ? value.slice(0, 1200) : undefined;
}

function sanitizeFeatures(
  value: unknown,
): Partial<Record<WeddingFeatureKey, boolean>> | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const src = value as Record<string, unknown>;
  const out: Partial<Record<WeddingFeatureKey, boolean>> = {};
  for (const key of ALL_FEATURE_KEYS) {
    if (typeof src[key] === 'boolean') {
      out[key] = src[key];
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

export function sanitizeCustomPayload(raw: unknown): WeddingCustomPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const src = raw as Record<string, unknown>;
  const payload: WeddingCustomPayload = {};

  if (typeof src.theme === 'string' && isThemeId(src.theme)) {
    payload.theme = src.theme;
  }
  if (src.locale === 'en' || src.locale === 'am') {
    payload.locale = src.locale;
  }
  if (src.mode === 'light' || src.mode === 'dark') {
    payload.mode = src.mode;
  }
  const features = sanitizeFeatures(src.features);
  if (features) payload.features = features;

  const stringFields = [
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
  ] as const;

  for (const field of stringFields) {
    const val = asString(src[field]);
    if (val !== undefined) payload[field] = val;
  }

  if (typeof src.skipIntro === 'boolean') {
    payload.skipIntro = src.skipIntro;
  }

  return payload;
}

export function decodeCustomFromUrl(): WeddingCustomPayload | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('custom');
    if (!encoded) return null;
    let b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);
    return sanitizeCustomPayload(JSON.parse(json));
  } catch {
    return null;
  }
}

export function getSupportedFeatures(config: InvitationConfig): WeddingFeatureKey[] {
  return ALL_FEATURE_KEYS.filter((key) => Boolean(config.features[key]));
}

export function extractTemplateDefaults(
  config: InvitationConfig,
  locale: LocaleCode,
  mode: ColorMode,
): WeddingCustomPayload {
  const firstEvent = config.eventsSection.events[0];
  const features: Partial<Record<WeddingFeatureKey, boolean>> = {};
  for (const key of getSupportedFeatures(config)) {
    features[key] = true;
  }

  return {
    theme: config.defaultTheme,
    locale,
    mode,
    features,
    coupleLabel: config.coupleLabel,
    monogram: config.monogram ?? '',
    eyebrow: config.hero.eyebrow ?? '',
    heading: config.hero.heading,
    message: config.hero.message,
    signature: config.hero.signature,
    dateLine: config.hero.dateLine ?? '',
    targetDate: config.countdown.targetDate,
    eventReminder: config.countdown.eventReminder,
    groomName: config.couple.groom.name,
    groomQuote: config.couple.groom.quote,
    brideName: config.couple.bride.name,
    brideQuote: config.couple.bride.quote,
    venueName: firstEvent?.venueName ?? config.eventsSection.map.venueName,
    venueAddress: firstEvent?.address ?? config.eventsSection.map.address,
    eventDateDisplay: firstEvent?.dateDisplay ?? '',
    eventTimeDisplay: firstEvent?.timeDisplay ?? '',
    envelopeGreeting: config.envelope.greeting ?? '',
    envelopeHint: config.envelope.hint,
  };
}

export function applyCustomOverrides(
  base: InvitationConfig,
  custom: WeddingCustomPayload | null,
): InvitationConfig {
  if (!custom) return base;

  const nextFeatures: FeatureFlags = { ...base.features };
  if (custom.features) {
    for (const key of ALL_FEATURE_KEYS) {
      if (typeof custom.features[key] === 'boolean') {
        // Only allow toggling features that actually exist on this template
        nextFeatures[key] = Boolean(base.features[key]) && Boolean(custom.features[key]);
      }
    }
  }

  const nextEvents = base.eventsSection.events.map((event, idx) => {
    if (idx !== 0) return event;
    return {
      ...event,
      venueName: custom.venueName !== undefined ? custom.venueName : event.venueName,
      address: custom.venueAddress !== undefined ? custom.venueAddress : event.address,
      dateDisplay:
        custom.eventDateDisplay !== undefined
          ? custom.eventDateDisplay
          : event.dateDisplay,
      timeDisplay:
        custom.eventTimeDisplay !== undefined
          ? custom.eventTimeDisplay
          : event.timeDisplay,
    };
  });

  const targetDate =
    custom.targetDate !== undefined && custom.targetDate.trim() !== ''
      ? custom.targetDate
      : base.countdown.targetDate;

  const coupleLabel =
    custom.coupleLabel !== undefined && custom.coupleLabel.trim() !== ''
      ? custom.coupleLabel
      : base.coupleLabel;

  return {
    ...base,
    coupleLabel,
    monogram:
      custom.monogram !== undefined && custom.monogram.trim() !== ''
        ? custom.monogram
        : base.monogram,
    meta: {
      ...base.meta,
      title: coupleLabel ? `${coupleLabel} — Wedding Invitation` : base.meta.title,
    },
    envelope: {
      ...base.envelope,
      greeting:
        custom.envelopeGreeting !== undefined
          ? custom.envelopeGreeting
          : base.envelope.greeting,
      hint:
        custom.envelopeHint !== undefined && custom.envelopeHint.trim() !== ''
          ? custom.envelopeHint
          : base.envelope.hint,
    },
    hero: {
      ...base.hero,
      eyebrow: custom.eyebrow !== undefined ? custom.eyebrow : base.hero.eyebrow,
      heading:
        custom.heading !== undefined && custom.heading.trim() !== ''
          ? custom.heading
          : base.hero.heading,
      message: custom.message !== undefined ? custom.message : base.hero.message,
      signature:
        custom.signature !== undefined ? custom.signature : base.hero.signature,
      dateLine: custom.dateLine !== undefined ? custom.dateLine : base.hero.dateLine,
    },
    countdown: {
      ...base.countdown,
      targetDate,
      eventReminder:
        custom.eventReminder !== undefined
          ? custom.eventReminder
          : base.countdown.eventReminder,
    },
    couple: {
      ...base.couple,
      groom: {
        ...base.couple.groom,
        name:
          custom.groomName !== undefined && custom.groomName.trim() !== ''
            ? custom.groomName
            : base.couple.groom.name,
        quote:
          custom.groomQuote !== undefined
            ? custom.groomQuote
            : base.couple.groom.quote,
      },
      bride: {
        ...base.couple.bride,
        name:
          custom.brideName !== undefined && custom.brideName.trim() !== ''
            ? custom.brideName
            : base.couple.bride.name,
        quote:
          custom.brideQuote !== undefined
            ? custom.brideQuote
            : base.couple.bride.quote,
      },
    },
    eventsSection: {
      ...base.eventsSection,
      events: nextEvents,
      map: {
        ...base.eventsSection.map,
        venueName:
          custom.venueName !== undefined
            ? custom.venueName
            : base.eventsSection.map.venueName,
        address:
          custom.venueAddress !== undefined
            ? custom.venueAddress
            : base.eventsSection.map.address,
      },
    },
    features: nextFeatures,
  };
}
