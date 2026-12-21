import type { LocalizedText } from './cultural';
import type { EventCategory, TemplateId } from './invitation';

// #region Universal Multi-Category Event Showcase Types
export type EventLayoutVariant =
  | 'arch-editorial'
  | 'split-magazine'
  | 'habesha-heritage'
  | 'minimal-card'
  | 'premier-suite'
  | 'interactive-studio';

export type EventRevealEffect =
  | 'sparkler-pop'
  | 'menu-accordion'
  | 'mesob-circle-lift'
  | 'ticket-tear'
  | 'spotlight-sweep'
  | 'balloon-drift'
  | 'cloud-part'
  | 'storybook-flip'
  | 'cross-halo-bloom'
  | 'stork-drop'
  | 'cradle-rock'
  | 'ribbon-weave'
  | 'stamp-peel'
  | 'zine-unfold'
  | 'wax-heart-glow'
  | 'cup-steam-fade'
  | 'keyhole-zoom'
  | 'polaroid-fan'
  | 'ring-box-open'
  | 'editorial-slide'
  | 'tilet-louver'
  | 'horizon-rise'
  | 'diamond-shutter'
  | 'scroll-reveal'
  | 'glass-wipe'
  | 'swiss-bands'
  | 'gold-divider-part'
  | 'shutter-drop'
  | 'badge-scan-wipe'
  | 'grid-matrix-dissolve';

export interface EventPalette {
  bgLight: string;
  surfaceLight: string;
  surfaceAltLight: string;
  inkLight: string;
  accentLight: string;
  accentInkLight: string;
  goldLight: string;
  bgDark: string;
  surfaceDark: string;
  surfaceAltDark: string;
  inkDark: string;
  accentDark: string;
  accentInkDark: string;
  goldDark: string;
}

export interface ShowcaseScheduleItem {
  id: string;
  time: LocalizedText;
  title: LocalizedText;
  venue: LocalizedText;
  note: LocalizedText;
}

export interface ShowcaseHighlight {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ShowcaseGiftItem {
  id: string;
  region: LocalizedText;
  label: LocalizedText;
  accountName: string;
  value: string;
}

export interface ShowcaseFaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export interface EventTemplatePack {
  id: TemplateId;
  category: EventCategory;
  layout: EventLayoutVariant;
  revealEffect: EventRevealEffect;
  templateName: LocalizedText;
  packageLabel: LocalizedText;
  summary: LocalizedText;
  honoreeName: LocalizedText;
  monogram: string;
  eyebrow: LocalizedText;
  tagline: LocalizedText;
  heroMessage: LocalizedText;
  hostNote: LocalizedText;
  greeting: LocalizedText;
  hint: LocalizedText;
  targetDate: string;
  eventReminder: LocalizedText;
  venueName: LocalizedText;
  venueAddress: LocalizedText;
  dressHint: LocalizedText;
  image: string;
  displayFont: 'serif' | 'fraunces';
  palette: EventPalette;
  highlights: ShowcaseHighlight[];
  schedule: ShowcaseScheduleItem[];
  gifts: ShowcaseGiftItem[];
  faqs: ShowcaseFaqItem[];
  wishes: { id: string; author: string; message: LocalizedText }[];
  interactiveMode: 'rsvp' | 'yes-prompt' | 'corporate-rsvp';
  promptQuestion?: LocalizedText;
  promptYesLabel?: LocalizedText;
  promptMaybeLabel?: LocalizedText;
  promptYesReply?: LocalizedText;
  rsvpTitle: LocalizedText;
  rsvpPlaceholder: LocalizedText;
  extraPromptLabel: LocalizedText;
  extraPromptPlaceholder: LocalizedText;
  footerMessage: LocalizedText;
  footerTagline: LocalizedText;
}
// #endregion
