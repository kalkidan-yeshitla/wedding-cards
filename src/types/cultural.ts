// #region Core Localization & Mode Types
export type LocaleCode = 'en' | 'am';
export type ColorMode = 'light' | 'dark';
export type CalendarDisplayMode = 'dual' | 'gregorian' | 'ethiopian';
export type ReminderChannel = 'telegram' | 'whatsapp' | 'sms' | 'email';
export type GiftRegion = 'local' | 'international';
export type PackageTierId = 'essential' | 'signature' | 'premier';
// #endregion

// #region Bilingual Text Helper
export interface LocalizedText {
  en: string;
  am: string;
}
// #endregion

// #region Cultural Event & Guest Information Types
export interface CulturalSubEvent {
  id: string;
  title: LocalizedText;
  traditionTag?: LocalizedText;
  dateIso: string;
  timeDisplay: LocalizedText;
  venueName: LocalizedText;
  address: LocalizedText;
  dressHint: LocalizedText;
  etiquetteNote: LocalizedText;
  mapsQuery?: string;
}

export interface CulturalStoryEntry {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface CulturalPartyMember {
  name: LocalizedText;
  role: LocalizedText;
  side: 'bride' | 'groom' | 'host';
}

export interface CulturalTravelBlock {
  name: LocalizedText;
  category: LocalizedText;
  distanceNote: LocalizedText;
  promoCode?: string;
  deadline?: LocalizedText;
  priceNote: LocalizedText;
  tip: LocalizedText;
}

export interface CulturalGiftMethod {
  id: string;
  region: GiftRegion;
  label: LocalizedText;
  accountName: string;
  accountValue: string;
  currency: string;
  note: LocalizedText;
}

export interface CulturalFaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface CulturalGuestbookWish {
  id: string;
  author: string;
  relation: LocalizedText;
  message: LocalizedText;
  timestampLabel: LocalizedText;
}

export interface DemoHousehold {
  code: string;
  householdName: LocalizedText;
  maxGuests: number;
  allowedEventIds: string[];
}
// #endregion

// #region Smart RSVP & Cultural Showcase Bundle
export interface CulturalCopyPack {
  locale: LocaleCode;
  eyebrow: LocalizedText;
  tagline: LocalizedText;
  heroMessage: LocalizedText;
  countdownLabel: LocalizedText;
  eventsTitle: LocalizedText;
  eventsSubtitle: LocalizedText;
  etiquetteTitle: LocalizedText;
  dressCodeTitle: LocalizedText;
  dressCodeSubtitle: LocalizedText;
  dressCodeNote: LocalizedText;
  rsvpTitle: LocalizedText;
  rsvpSubtitle: LocalizedText;
  rsvpDeadline: LocalizedText;
  guestInfoTitle: LocalizedText;
  guestInfoSubtitle: LocalizedText;
  postWeddingTitle: LocalizedText;
  postWeddingSubtitle: LocalizedText;
  thankYouTitle: LocalizedText;
  thankYouMessage: LocalizedText;
  subEvents: CulturalSubEvent[];
  mealOptions: { id: string; label: LocalizedText }[];
  dietaryTags: { id: string; label: LocalizedText }[];
  demoHouseholds: DemoHousehold[];
  dressSwatches: { name: LocalizedText; hex: string }[];
  story: CulturalStoryEntry[];
  weddingParty: CulturalPartyMember[];
  travelBlocks: CulturalTravelBlock[];
  gifts: CulturalGiftMethod[];
  faqs: CulturalFaqItem[];
  initialWishes: CulturalGuestbookWish[];
}
// #endregion

// #region Client Package Builder Types
export interface BuilderSectionOption {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  includedIn: PackageTierId[];
}

export interface BuilderAddonOption {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
}

export interface BuilderTierConfig {
  id: PackageTierId;
  name: LocalizedText;
  badge: LocalizedText;
  bestFor: LocalizedText;
  summary: LocalizedText;
}
// #endregion
