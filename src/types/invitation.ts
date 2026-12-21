export type EventCategory =
  | 'wedding'
  | 'graduation'
  | 'bridal-shower'
  | 'birthday'
  | 'baby-shower'
  | 'confession'
  | 'proposal'
  | 'corporate';
export type ThemeId =
  | 'espresso' | 'ivory' | 'emerald' | 'editorial' | 'midnight'
  | 'tilet' | 'meskel' | 'jebena' | 'axum' | 'zema' | 'lalibela'
  | 'grad-classic' | 'grad-editorial' | 'grad-habesha' | 'grad-essential' | 'grad-premier' | 'grad-builder'
  | 'bs-classic' | 'bs-editorial' | 'bs-habesha' | 'bs-essential' | 'bs-premier' | 'bs-builder'
  | 'bday-classic' | 'bday-editorial' | 'bday-habesha' | 'bday-essential' | 'bday-premier' | 'bday-builder'
  | 'baby-classic' | 'baby-editorial' | 'baby-habesha' | 'baby-essential' | 'baby-premier' | 'baby-builder'
  | 'conf-classic' | 'conf-editorial' | 'conf-habesha' | 'conf-essential' | 'conf-premier' | 'conf-builder'
  | 'prop-classic' | 'prop-editorial' | 'prop-habesha' | 'prop-essential' | 'prop-premier' | 'prop-builder'
  | 'corp-classic' | 'corp-editorial' | 'corp-habesha' | 'corp-essential' | 'corp-premier' | 'corp-builder';
export type TemplateId =
  | 'classic' | 'garden' | 'editorial' | 'heritage' | 'savethedate'
  | 'tilet' | 'meskel' | 'jebena' | 'axum' | 'zema' | 'lalibela'
  | 'grad-classic' | 'grad-editorial' | 'grad-habesha' | 'grad-essential' | 'grad-premier' | 'grad-builder'
  | 'bs-classic' | 'bs-editorial' | 'bs-habesha' | 'bs-essential' | 'bs-premier' | 'bs-builder'
  | 'bday-classic' | 'bday-editorial' | 'bday-habesha' | 'bday-essential' | 'bday-premier' | 'bday-builder'
  | 'baby-classic' | 'baby-editorial' | 'baby-habesha' | 'baby-essential' | 'baby-premier' | 'baby-builder'
  | 'conf-classic' | 'conf-editorial' | 'conf-habesha' | 'conf-essential' | 'conf-premier' | 'conf-builder'
  | 'prop-classic' | 'prop-editorial' | 'prop-habesha' | 'prop-essential' | 'prop-premier' | 'prop-builder'
  | 'corp-classic' | 'corp-editorial' | 'corp-habesha' | 'corp-essential' | 'corp-premier' | 'corp-builder';
export type OpeningStyle =
  | 'envelope'
  | 'wax-seal'
  | 'curtain'
  | 'tibeb-gate'
  | 'editorial-magazine'
  | 'midnight-iris'
  | 'meskel-bloom'
  | 'jebena-steam'
  | 'axum-monolith'
  | 'zema-vinyl'
  | 'lalibela-arch'
  | 'tassel-turn'
  | 'editorial-year-wipe'
  | 'habesha-laurel-gate'
  | 'campus-pocket-slip'
  | 'honors-diploma-ribbon'
  | 'blueprint-fold'
  | 'champagne-pop'
  | 'linen-ribbon-fold'
  | 'shemma-circle-bloom'
  | 'tea-cup-lift'
  | 'silk-knot-part'
  | 'petal-grid-reveal'
  | 'sparkler-pop' | 'menu-accordion' | 'mesob-circle-lift' | 'ticket-tear' | 'spotlight-sweep' | 'balloon-drift'
  | 'cloud-part' | 'storybook-flip' | 'cross-halo-bloom' | 'stork-drop' | 'cradle-rock' | 'ribbon-weave'
  | 'stamp-peel' | 'zine-unfold' | 'wax-heart-glow' | 'cup-steam-fade' | 'keyhole-zoom' | 'polaroid-fan'
  | 'ring-box-open' | 'editorial-slide' | 'tilet-louver' | 'horizon-rise' | 'diamond-shutter' | 'scroll-reveal'
  | 'glass-wipe' | 'swiss-bands' | 'gold-divider-part' | 'shutter-drop' | 'badge-scan-wipe' | 'grid-matrix-dissolve'
  | 'none';
export type AmbientMood = 'romantic' | 'botanical' | 'regal';

export interface ThemeEnvelopeAssets {
  doorLeft: string;
  doorRight: string;
  bowLeft: string;
  bowRight: string;
  bowKnot: string;
  ribbonClass: string;
  ribbonBorderClass: string;
  seamGradient: string;
  backdropClass: string;
}

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  tagline: string;
  isLight: boolean;
  swatches: [string, string, string];
  mapFilter: string;
  fontDisplay?: 'script' | 'serif' | 'sans';
  envelope: ThemeEnvelopeAssets;
}

export interface PersonProfile {
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

export interface CeremonyEvent {
  title: string;
  dateDisplay: string;
  timeDisplay: string;
  venueName: string;
  address: string;
  note?: string;
  mapsUrl: string;
  ctaLabel?: string;
}

export interface GalleryItem {
  src: string;
  date: string;
  caption?: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
}

export interface StoryChapter {
  year: string;
  title: string;
  description: string;
  image: string;
}

export interface DressCodeSwatch {
  name: string;
  hex: string;
}

export interface DressCodeConfig {
  heading: string;
  subtitle: string;
  title: string;
  description: string;
  swatches: DressCodeSwatch[];
}

export interface RsvpConfig {
  heading: string;
  subtitle: string;
  deadline: string;
  mealOptions: string[];
  apiEndpoint: string;
}

export interface GiftDetail {
  label: string;
  accountName: string;
  accountNumber: string;
}

export interface GiftRegistryConfig {
  heading: string;
  subtitle: string;
  message: string;
  details: GiftDetail[];
}

export interface CalendarEventConfig {
  title: string;
  startIso: string;
  endIso: string;
  location: string;
  description: string;
  monthLabel: string;
  year: number;
  monthIndex: number; // 0-indexed (0 = Jan, 8 = Sep)
  highlightDay: number;
}

export interface FeatureFlags {
  envelope: boolean;
  music: boolean;
  countdown: boolean;
  couple: boolean;
  story?: boolean;
  schedule?: boolean;
  dressCode?: boolean;
  events: boolean;
  map: boolean;
  gallery: boolean;
  rsvp?: boolean;
  gifts?: boolean;
  calendar?: boolean;
  guestbook: boolean;
  guestbookPhotos?: boolean;
  localization?: boolean;
  themeToggle?: boolean;
  dualCalendar?: boolean;
  packageBuilder?: boolean;
  showDemoSwitcher: boolean;
}

export interface InvitationConfig {
  id?: TemplateId;
  category?: EventCategory;
  templateName?: string;
  packageLabel?: string;
  templateSummary?: string;
  highlights?: string[];
  defaultTheme: ThemeId;
  openingStyle?: OpeningStyle;
  meta: {
    title: string;
    description: string;
  };
  coupleLabel: string;
  monogram?: string;
  backgroundImage: string;
  backgroundPosition: string;
  music: {
    src?: string;
    title: string;
    volume?: number;
    ambientMood?: AmbientMood;
  };
  envelope: {
    hint: string;
    greeting?: string;
  };
  hero: {
    eyebrow?: string;
    heading: string;
    message: string;
    signature: string;
    dateLine?: string;
  };
  countdown: {
    heading: string;
    subtitle: string;
    targetDate: string;
    eventReminder: string;
  };
  couple: {
    heading: string;
    subtitle: string;
    groom: PersonProfile;
    bride: PersonProfile;
  };
  story?: {
    heading: string;
    subtitle: string;
    chapters: StoryChapter[];
  };
  schedule?: {
    heading: string;
    subtitle: string;
    items: ScheduleItem[];
  };
  dressCode?: DressCodeConfig;
  eventsSection: {
    heading: string;
    subtitle: string;
    events: CeremonyEvent[];
    map: {
      heading: string;
      subtitle: string;
      badge: string;
      venueName: string;
      address: string;
      details: string;
      embedUrl: string;
      directionsUrl: string;
      ctaLabel: string;
    };
  };
  gallery: {
    heading: string;
    subtitle: string;
    items: GalleryItem[];
  };
  rsvp?: RsvpConfig;
  gifts?: GiftRegistryConfig;
  calendarEvent?: CalendarEventConfig;
  guestbook: {
    heading: string;
    subtitle: string;
    deliveryLabel: string;
    quickWishes: string[];
    apiEndpoint: string;
    allowPhotos?: boolean;
  };
  footer: {
    message: string;
    tagline: string;
    brandName?: string;
    brandUrl?: string;
  };
  features: FeatureFlags;
}
