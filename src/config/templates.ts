import type { InvitationConfig, TemplateId } from '../types/invitation';

const DEFAULT_MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.890942948286!2d38.72531801927029!3d8.982182088244734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b87007bb4ebed%3A0x956fef782d88f2ab!2sMekanissa%20Abo%20Church!5e0!3m2!1sen!2set!4v1793723864667!5m2!1sen!2set';

/**
 * 1. CLASSIC SIGNATURE (Existing Espresso & Gold layout — Full Package)
 * Includes: Ribbon Envelope, Music, Countdown, Couple Bios, Event+Map, Horizontal Gallery, Photo Guestbook
 */
export const classicDemoTemplate: InvitationConfig = {
  id: 'classic',
  templateName: 'Espresso & Gold Signature',
  packageLabel: 'All-In-One',
  templateSummary: 'Full luxury suite: envelope, music, countdown, couple, map, gallery & photo guestbook.',
  defaultTheme: 'espresso',
  openingStyle: 'envelope',
  meta: {
    title: 'Hannah & Daniel — Wedding Invitation Demo',
    description: 'Full luxury candlelit wedding invitation template with animated envelope and photo guestbook.',
  },
  coupleLabel: 'Hannah & Daniel',
  monogram: 'H & D',
  backgroundImage: '/demo/classic/hero.jpg',
  backgroundPosition: 'center 30%',
  music: {
    src: '/demo/audio/classic.mp3',
    title: 'Evening Waltz',
    volume: 0.4,
    ambientMood: 'romantic',
  },
  envelope: {
    hint: 'Tap to Open',
  },
  hero: {
    heading: "We're Getting Married",
    message:
      'Together with our families, we joyfully invite you to celebrate our love and the beginning of our forever.',
    signature: 'Hannah & Daniel',
  },
  countdown: {
    heading: 'Save the Date',
    subtitle: 'The countdown to our special day begins!',
    targetDate: '2027-06-19T16:00:00',
    eventReminder: 'Saturday, June 19th, 2027 • Grand Ballroom Pavilion',
  },
  couple: {
    heading: 'The Groom & The Bride',
    subtitle: 'Two souls, one heart, a lifetime of love',
    groom: {
      name: 'Daniel',
      role: 'The Groom',
      avatar: '/demo/classic/groom.jpg',
      quote:
        'Strength, kindness, and steady devotion — grateful to begin forever beside my best friend.',
    },
    bride: {
      name: 'Hannah',
      role: 'The Bride',
      avatar: '/demo/classic/bride.jpg',
      quote:
        'Grace, laughter, and an open heart — counting every moment until we say I do.',
    },
  },
  eventsSection: {
    heading: 'The Celebration',
    subtitle: 'Join us for our evening affair',
    events: [
      {
        title: 'The Ceremony',
        dateDisplay: 'Saturday, June 19th, 2027',
        timeDisplay: 'Evening at 4:00 PM',
        venueName: 'Grand Ballroom Pavilion',
        address: 'Bole Road, Addis Ababa, Ethiopia',
        mapsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
        ctaLabel: 'Get Directions',
      },
    ],
    map: {
      heading: 'Location & Map',
      subtitle: 'Find your way to our celebration',
      badge: 'Grand Ballroom Pavilion',
      venueName: 'Grand Ballroom Pavilion',
      address: 'Bole Road, Addis Ababa, Ethiopia',
      details: 'Ceremony begins at 4:00 PM • Black-tie evening • Valet parking available',
      embedUrl: DEFAULT_MAP_EMBED,
      directionsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
      ctaLabel: 'Open in Maps',
    },
  },
  gallery: {
    heading: 'Our Moments',
    subtitle: 'A glimpse into our journey',
    items: [
      { src: '/demo/classic/g1.jpg', date: 'Golden Hour • 2025' },
      { src: '/demo/classic/g2.jpg', date: 'The Promise • 2026' },
      { src: '/demo/classic/hero.jpg', date: 'Forever Begins • 2027' },
    ],
  },
  guestbook: {
    heading: 'The Guestbook',
    subtitle: 'Leave your warm wishes & candid photos for Hannah & Daniel',
    deliveryLabel: 'Delivered directly to the couple',
    quickWishes: [
      '✨ Wishing you eternal love & joy!',
      '🥂 Cheers to your forever together!',
      '🕊️ May your home be filled with blessings!',
      '❤️ Congratulations Hannah & Daniel!',
    ],
    apiEndpoint: import.meta.env.VITE_GUESTBOOK_API_URL || '/api/guestbook',
    allowPhotos: true,
  },
  footer: {
    message: "We can't wait to celebrate with you.",
    tagline: 'Espresso & Gold Signature Template',
    brandName: 'Your Invitation Studio',
  },
  features: {
    envelope: true,
    music: true,
    countdown: true,
    couple: true,
    events: true,
    map: true,
    gallery: true,
    guestbook: true,
    guestbookPhotos: true,
    showDemoSwitcher: true,
  },
};

/**
 * 2. GARDEN ROMANCE (Ivory & Sage — Distinct Light Layout)
 * Added: Wax-Seal Reveal, Arch Hero, Schedule Timeline, Dress Code Palette, Polaroid Grid
 * Removed: Embedded Map, Couple Bios, Guestbook
 */
export const gardenDemoTemplate: InvitationConfig = {
  id: 'garden',
  templateName: 'Garden Romance',
  packageLabel: 'Mid-Tier',
  templateSummary: 'Wax seal intro, arch hero, schedule timeline, dress code & polaroid grid. No guestbook/map.',
  defaultTheme: 'ivory',
  openingStyle: 'wax-seal',
  meta: {
    title: 'Maya & Liam — Garden Romance Demo',
    description: 'Light botanical wedding invitation template with wax seal reveal, schedule timeline, and dress code.',
  },
  coupleLabel: 'Maya & Liam',
  monogram: 'M & L',
  backgroundImage: '/demo/garden/hero.jpg',
  backgroundPosition: 'center center',
  music: {
    src: '/demo/audio/garden.mp3',
    title: 'Sunlit Garden',
    volume: 0.35,
    ambientMood: 'botanical',
  },
  envelope: {
    greeting: 'You Are Cordially Invited',
    hint: 'Press Seal to Open',
  },
  hero: {
    eyebrow: 'Together With Their Families',
    heading: 'Maya & Liam',
    signature: 'Maya & Liam',
    dateLine: 'Saturday, August 14th, 2027 • Olive Grove Estate',
    message:
      'Surrounded by white roses, warm sunlight, and the people we love most, we warmly invite you to share in the joy of our wedding day.',
  },
  countdown: {
    heading: 'Counting Down',
    subtitle: 'Until our vows in the garden',
    targetDate: '2027-08-14T15:00:00',
    eventReminder: 'August 14th, 2027 • Olive Grove Estate',
  },
  couple: {
    heading: '',
    subtitle: '',
    groom: { name: 'Liam', role: 'Groom', avatar: '/demo/garden/hero.jpg', quote: '' },
    bride: { name: 'Maya', role: 'Bride', avatar: '/demo/garden/hero.jpg', quote: '' },
  },
  schedule: {
    heading: 'Order of the Day',
    subtitle: 'Every moment planned with love',
    items: [
      {
        time: '2:30 PM',
        title: 'Guest Arrival & Welcome Tea',
        description: 'Gather beneath the olive trees with refreshing citrus and herbal infusions.',
      },
      {
        time: '3:30 PM',
        title: 'Garden Ceremony',
        description: 'Exchange of vows beneath the white rose and eucalyptus arch.',
      },
      {
        time: '5:00 PM',
        title: 'Golden Hour Cocktails',
        description: 'Canapés, music, and lawn portraits as the sun dips low.',
      },
      {
        time: '6:30 PM',
        title: 'Al Fresco Dinner & Dancing',
        description: 'Candlelit long-table dinner followed by toasts and celebration.',
      },
    ],
  },
  dressCode: {
    heading: 'Dress Code',
    subtitle: 'Suggested Attire & Palette',
    title: 'Garden Formal & Soft Neutrals',
    description:
      'Flowing midi/maxi dresses and lightweight suits are warmly encouraged. Inspired by our estate palette below:',
    swatches: [
      { name: 'Sage', hex: '#7f927a' },
      { name: 'Ivory', hex: '#f4efe6' },
      { name: 'Sand', hex: '#d8cbb8' },
      { name: 'Olive', hex: '#4f5d49' },
      { name: 'Champagne', hex: '#c8b69e' },
    ],
  },
  eventsSection: {
    heading: 'Where & When',
    subtitle: 'Two gatherings, one garden',
    events: [
      {
        title: 'The Ceremony',
        dateDisplay: 'Saturday, August 14th, 2027',
        timeDisplay: '3:30 PM in the Rose Courtyard',
        venueName: 'Olive Grove Estate',
        address: 'Garden Terrace, Entoto Hills',
        mapsUrl: 'https://maps.google.com/?q=Entoto+Addis+Ababa',
        ctaLabel: 'View Location',
      },
      {
        title: 'The Reception',
        dateDisplay: 'Saturday, August 14th, 2027',
        timeDisplay: '6:30 PM Under the Conservatory',
        venueName: 'The Glass Pavilion',
        address: 'East Lawn, Olive Grove Estate',
        mapsUrl: 'https://maps.google.com/?q=Entoto+Addis+Ababa',
        ctaLabel: 'View Location',
      },
    ],
    map: {
      heading: '',
      subtitle: '',
      badge: '',
      venueName: '',
      address: '',
      details: '',
      embedUrl: DEFAULT_MAP_EMBED,
      directionsUrl: 'https://maps.google.com/?q=Entoto+Addis+Ababa',
      ctaLabel: 'Open Map',
    },
  },
  gallery: {
    heading: 'In Bloom',
    subtitle: 'Captured memories & inspiration',
    items: [
      { src: '/demo/garden/g1.jpg', date: 'Summer 2026', caption: 'A quiet walk together' },
      { src: '/demo/garden/g2.jpg', date: 'August 2027', caption: 'White peonies & sage silk' },
      { src: '/demo/garden/g3.jpg', date: 'The Table', caption: 'Long-table candlelight' },
      { src: '/demo/garden/hero.jpg', date: 'Forever', caption: 'Under the garden arch' },
    ],
  },
  guestbook: {
    heading: '',
    subtitle: '',
    deliveryLabel: '',
    quickWishes: [],
    apiEndpoint: '/api/guestbook',
    allowPhotos: false,
  },
  footer: {
    message: 'Love grows best when shared with you.',
    tagline: 'Garden Romance Template',
    brandName: 'Your Invitation Studio',
  },
  features: {
    envelope: true,
    music: true,
    countdown: true,
    couple: false,
    schedule: true,
    dressCode: true,
    events: true,
    map: false,
    gallery: true,
    guestbook: false,
    showDemoSwitcher: true,
  },
};

/**
 * 3. THE EDITORIAL ISSUE (Burgundy & Cream — Vogue Magazine Layout)
 * Added: Split-Screen Cover, Our Love Story Chapters, Editorial Spread, Interactive RSVP Form
 * Removed: Envelope, Music Player, Countdown, Guestbook
 */
export const editorialDemoTemplate: InvitationConfig = {
  id: 'editorial',
  templateName: 'The Editorial Issue',
  packageLabel: 'Modern Minimal',
  templateSummary: 'No envelope or music. Split-screen Vogue cover, Love Story chapters, spread gallery & RSVP form.',
  defaultTheme: 'editorial',
  openingStyle: 'none',
  meta: {
    title: 'Nadia & Samuel — The Editorial Issue',
    description: 'High-contrast magazine wedding invitation with love story timeline and interactive RSVP.',
  },
  coupleLabel: 'Nadia & Samuel',
  monogram: 'N & S',
  backgroundImage: '/demo/editorial/hero.jpg',
  backgroundPosition: 'center center',
  music: {
    title: '',
    volume: 0,
  },
  envelope: {
    hint: '',
  },
  hero: {
    eyebrow: 'You Are Invited To The Wedding Of',
    heading: 'Nadia & Samuel',
    signature: 'Nadia & Samuel',
    dateLine: 'OCT 2027',
    message:
      'An intimate celebration of modern romance, timeless architecture, fine dining, and the beginning of a new chapter.',
  },
  countdown: {
    heading: '',
    subtitle: '',
    targetDate: '2027-10-09T17:00:00',
    eventReminder: 'October 9, 2027 • The Marble Gallery',
  },
  couple: {
    heading: '',
    subtitle: '',
    groom: { name: 'Samuel', role: 'Groom', avatar: '/demo/editorial/hero.jpg', quote: '' },
    bride: { name: 'Nadia', role: 'Bride', avatar: '/demo/editorial/hero.jpg', quote: '' },
  },
  story: {
    heading: 'Our Story',
    subtitle: 'Chapters In Brief',
    chapters: [
      {
        year: '2022',
        title: 'Coffee & Conversation',
        description:
          'What began as a quick afternoon espresso turned into four effortless hours of laughter and stories.',
        image: '/demo/editorial/s1.jpg',
      },
      {
        year: '2024',
        title: 'Golden Dusk Walks',
        description:
          'Through quiet colonnades and busy city evenings, every ordinary day started feeling extraordinary.',
        image: '/demo/editorial/s2.jpg',
      },
      {
        year: '2026',
        title: 'The Question',
        description:
          'On marble stairs beneath warm afternoon light, we promised to write every future issue together.',
        image: '/demo/editorial/hero.jpg',
      },
    ],
  },
  eventsSection: {
    heading: 'The Itinerary',
    subtitle: 'Date, Time & Venue',
    events: [
      {
        title: 'Ceremony',
        dateDisplay: 'Saturday, October 9, 2027',
        timeDisplay: '5:00 PM Sharp',
        venueName: 'The Marble Gallery',
        address: 'Kazanchis Arts District',
        mapsUrl: 'https://maps.google.com/?q=Kazanchis+Addis+Ababa',
        ctaLabel: 'Get Directions',
      },
      {
        title: 'Dinner & Afterparty',
        dateDisplay: 'Saturday, October 9, 2027',
        timeDisplay: '7:30 PM Late',
        venueName: 'Atrium Terrace',
        address: 'Main Courtyard, Kazanchis',
        mapsUrl: 'https://maps.google.com/?q=Kazanchis+Addis+Ababa',
        ctaLabel: 'Get Directions',
      },
    ],
    map: {
      heading: 'Location',
      subtitle: 'Find the venue',
      badge: 'The Marble Gallery',
      venueName: 'The Marble Gallery',
      address: 'Kazanchis Arts District',
      details: 'Evening formal attire • Valet at entrance',
      embedUrl: DEFAULT_MAP_EMBED,
      directionsUrl: 'https://maps.google.com/?q=Kazanchis+Addis+Ababa',
      ctaLabel: 'Open Map',
    },
  },
  gallery: {
    heading: 'The Spread',
    subtitle: 'Selected Details',
    items: [
      { src: '/demo/editorial/g1.jpg', date: 'Cake & Figs', caption: 'Sweet minimalist centerpiece' },
      { src: '/demo/editorial/s2.jpg', date: 'Monochrome', caption: 'Timeless city frames' },
    ],
  },
  rsvp: {
    heading: 'R.S.V.P.',
    subtitle: 'Kindly Respond',
    deadline: 'Please confirm your attendance by September 15, 2027.',
    mealOptions: ['Classic Beef Filet', 'Herb Roasted Chicken', 'Seasonal Vegetarian'],
    apiEndpoint: import.meta.env.VITE_GUESTBOOK_API_URL || '/api/guestbook',
  },
  guestbook: {
    heading: '',
    subtitle: '',
    deliveryLabel: '',
    quickWishes: [],
    apiEndpoint: '/api/guestbook',
    allowPhotos: false,
  },
  footer: {
    message: 'See you on the dance floor.',
    tagline: 'The Editorial Issue Template',
    brandName: 'Your Invitation Studio',
  },
  features: {
    envelope: false,
    music: false,
    countdown: false,
    couple: false,
    story: true,
    events: true,
    map: true,
    gallery: true,
    rsvp: true,
    guestbook: false,
    showDemoSwitcher: true,
  },
};

/**
 * 4. HERITAGE EDITION (Royal Emerald & Gold — Cultural Formal Stationery)
 * Added: Gold Monogram Curtain Reveal, Oval Framed Portrait, Amharic Greeting, Diamond Countdown, Gift Registry Card, Text-Only Guestbook
 * Removed: Couple Bio Cards, Photo Gallery, Guestbook Photo Upload
 */
export const heritageDemoTemplate: InvitationConfig = {
  id: 'heritage',
  templateName: 'Royal Heritage Edition',
  packageLabel: 'Cultural Edition',
  templateSummary: 'Gold curtain intro, bilingual greeting, diamond countdown, copyable gift card & text wishes. No gallery.',
  defaultTheme: 'emerald',
  openingStyle: 'curtain',
  meta: {
    title: 'Selam & Yosef — Royal Heritage Invitation',
    description: 'Formal emerald & gold cultural wedding invitation with gift details and bilingual greeting.',
  },
  coupleLabel: 'Selam & Yosef',
  monogram: 'S & Y',
  backgroundImage: '/demo/heritage/hero.jpg',
  backgroundPosition: 'center top',
  music: {
    src: '/demo/audio/heritage.mp3',
    title: 'Royal Processional',
    volume: 0.4,
    ambientMood: 'regal',
  },
  envelope: {
    greeting: 'እንኳን ደስ አለዎት • Honored to Invite You',
    hint: 'Tap to Enter',
  },
  hero: {
    eyebrow: 'እንኳን ደስ አለዎት',
    heading: 'Selam & Yosef',
    signature: 'Selam & Yosef',
    message:
      'With gratitude and joy, our families cordially request the honor of your presence as we unite in marriage.',
  },
  countdown: {
    heading: 'Until We Unite',
    subtitle: 'Counting every blessing',
    targetDate: '2027-11-28T11:00:00',
    eventReminder: 'Sunday, November 28th, 2027 • Unity Hall',
  },
  couple: {
    heading: '',
    subtitle: '',
    groom: { name: 'Yosef', role: 'Groom', avatar: '/demo/heritage/hero.jpg', quote: '' },
    bride: { name: 'Selam', role: 'Bride', avatar: '/demo/heritage/hero.jpg', quote: '' },
  },
  eventsSection: {
    heading: 'The Celebration',
    subtitle: 'Ceremony & Reception',
    events: [
      {
        title: 'Blessing Ceremony',
        dateDisplay: 'Sunday, November 28th, 2027',
        timeDisplay: 'Morning at 11:00 AM',
        venueName: 'St. Gabriel Cathedral',
        address: 'Addis Ababa, Ethiopia',
        mapsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
        ctaLabel: 'Get Directions',
      },
      {
        title: 'Evening Banquet',
        dateDisplay: 'Sunday, November 28th, 2027',
        timeDisplay: 'Evening at 6:00 PM',
        venueName: 'Unity Grand Hall',
        address: 'Old Airport, Addis Ababa',
        note: 'Traditional & formal attire welcomed',
        mapsUrl: 'https://maps.google.com/?q=Old+Airport+Addis+Ababa',
        ctaLabel: 'Get Directions',
      },
    ],
    map: {
      heading: 'Location & Map',
      subtitle: 'Directions to the banquet',
      badge: 'Unity Grand Hall',
      venueName: 'Unity Grand Hall',
      address: 'Old Airport, Addis Ababa, Ethiopia',
      details: 'Traditional ceremony & evening reception • Complimentary parking',
      embedUrl: DEFAULT_MAP_EMBED,
      directionsUrl: 'https://maps.google.com/?q=Old+Airport+Addis+Ababa',
      ctaLabel: 'Open in Maps',
    },
  },
  gallery: {
    heading: '',
    subtitle: '',
    items: [],
  },
  gifts: {
    heading: 'Blessings & Gifts',
    subtitle: 'Your Presence Is Our Greatest Gift',
    message:
      'Having you celebrate with us is truly enough. For those who have kindly asked how to send a blessing from afar:',
    details: [
      {
        label: 'Commercial Bank (Demo)',
        accountName: 'Selam & Yosef Family Account',
        accountNumber: '1000-0000-0000-0',
      },
      {
        label: 'Mobile Wallet (Demo)',
        accountName: 'Selam & Yosef',
        accountNumber: '+251 90 000 0000',
      },
    ],
  },
  guestbook: {
    heading: 'Send Your Blessings',
    subtitle: 'Leave a warm prayer or note for Selam & Yosef',
    deliveryLabel: 'Sent directly to the couple',
    quickWishes: [
      '🕊️ May your marriage be endlessly blessed!',
      '✨ Wishing you peace, love, and prosperity!',
      '❤️ Congratulations Selam & Yosef!',
    ],
    apiEndpoint: import.meta.env.VITE_GUESTBOOK_API_URL || '/api/guestbook',
    allowPhotos: false,
  },
  footer: {
    message: 'With love, gratitude, and warm blessings.',
    tagline: 'Royal Heritage Edition Template',
    brandName: 'Your Invitation Studio',
  },
  features: {
    envelope: true,
    music: true,
    countdown: true,
    couple: false,
    events: true,
    map: true,
    gallery: false,
    gifts: true,
    guestbook: true,
    guestbookPhotos: false,
    showDemoSwitcher: true,
  },
};

/**
 * 5. MIDNIGHT SAVE THE DATE (Navy & Champagne — Minimal Calendar Starter)
 * Added: Rendered Monthly Calendar Grid, Save to Google Calendar button, Apple/Outlook .ics download, Share button
 * Removed: Envelope, Music, Gallery, Couple Bios, Guestbook, Embedded Map
 */
export const saveTheDateDemoTemplate: InvitationConfig = {
  id: 'savethedate',
  templateName: 'Midnight Floral Save the Date',
  packageLabel: 'Starter',
  templateSummary: 'Floral midnight hero, Google Calendar save, .ics download, countdown & venue link.',
  defaultTheme: 'midnight',
  openingStyle: 'none',
  meta: {
    title: 'Sarah & Jonah — Floral Save the Date',
    description: 'Floral midnight digital Save the Date with one-tap Google Calendar and .ics download.',
  },
  coupleLabel: 'Sarah & Jonah',
  monogram: 'S & J',
  backgroundImage: '/demo/classic/g2.jpg',
  backgroundPosition: 'center center',
  music: {
    title: '',
    volume: 0,
  },
  envelope: {
    hint: '',
  },
  hero: {
    eyebrow: 'Save The Date',
    heading: 'Sarah & Jonah',
    signature: 'Sarah & Jonah',
    message:
      'We are tying the knot! Mark your calendar and get ready to celebrate with us.',
  },
  countdown: {
    heading: 'Countdown',
    subtitle: 'Until our big day',
    targetDate: '2027-09-18T15:00:00',
    eventReminder: 'Saturday, September 18th, 2027 • Skylight Terrace',
  },
  couple: {
    heading: '',
    subtitle: '',
    groom: { name: 'Jonah', role: 'Groom', avatar: '', quote: '' },
    bride: { name: 'Sarah', role: 'Bride', avatar: '', quote: '' },
  },
  calendarEvent: {
    title: 'Sarah & Jonah — Wedding Celebration',
    startIso: '2027-09-18T12:00:00Z',
    endIso: '2027-09-18T19:00:00Z',
    location: 'Skylight Terrace, Bole, Addis Ababa, Ethiopia',
    description:
      'Save the date for the wedding celebration of Sarah & Jonah! Formal invitation with full details to follow.',
    monthLabel: 'September',
    year: 2027,
    monthIndex: 8,
    highlightDay: 18,
  },
  eventsSection: {
    heading: 'The Venue',
    subtitle: 'Where we will celebrate',
    events: [
      {
        title: 'Wedding Celebration',
        dateDisplay: 'Saturday, Sep 18, 2027',
        timeDisplay: '3:00 PM',
        venueName: 'Skylight Terrace',
        address: 'Bole District, Addis Ababa, Ethiopia',
        mapsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
        ctaLabel: 'Location',
      },
    ],
    map: {
      heading: '',
      subtitle: '',
      badge: '',
      venueName: '',
      address: '',
      details: '',
      embedUrl: DEFAULT_MAP_EMBED,
      directionsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
      ctaLabel: 'Open Map',
    },
  },
  gallery: {
    heading: '',
    subtitle: '',
    items: [],
  },
  guestbook: {
    heading: '',
    subtitle: '',
    deliveryLabel: '',
    quickWishes: [],
    apiEndpoint: '/api/guestbook',
    allowPhotos: false,
  },
  footer: {
    message: 'Save the date — formal invitation to follow.',
    tagline: 'Midnight Save the Date Template',
    brandName: 'Your Invitation Studio',
  },
  features: {
    envelope: false,
    music: false,
    countdown: true,
    couple: false,
    events: true,
    map: false,
    gallery: false,
    calendar: true,
    guestbook: false,
    showDemoSwitcher: true,
  },
};

export const tiletDemoTemplate: InvitationConfig = {
  id: 'tilet',
  templateName: 'Tibeb & Habesha Modern',
  packageLabel: 'Premier',
  templateSummary: 'Full bilingual EN/AM suite, Light/Dark mode, dual Ethiopian/Gregorian calendar, Tilet gate, RSVP, gifts & guestbook.',
  defaultTheme: 'tilet',
  openingStyle: 'tibeb-gate',
  meta: {
    title: 'Bilen & Luel — Tibeb & Habesha Modern Demo',
    description: 'Premier multicultural Ethiopian-modern wedding invitation with localization, dark/light mode, and smart RSVP.',
  },
  coupleLabel: 'Bilen & Luel',
  monogram: 'B & L',
  backgroundImage: '/demo/heritage/hero.jpg',
  backgroundPosition: 'center top',
  music: {
    title: 'Tizita Acoustic',
    volume: 0.35,
    ambientMood: 'regal',
  },
  envelope: {
    greeting: 'እንኳን ደስ አለዎት • Welcome',
    hint: 'Tap to Unveil',
  },
  hero: {
    eyebrow: 'Premier Multicultural Suite',
    heading: 'Bilen & Luel',
    signature: 'Bilen & Luel',
    message: 'Celebrate three joyful days of faith, tradition, and modern elegance in Addis Ababa.',
  },
  countdown: {
    heading: 'Countdown',
    subtitle: 'Until our wedding weekend',
    targetDate: '2028-01-22T10:30:00+03:00',
    eventReminder: 'Tir 13, 2020 E.C. • January 22, 2028 • Addis Ababa',
  },
  couple: {
    heading: '',
    subtitle: '',
    groom: { name: 'Luel', role: 'Groom', avatar: '/demo/heritage/hero.jpg', quote: '' },
    bride: { name: 'Bilen', role: 'Bride', avatar: '/demo/heritage/hero.jpg', quote: '' },
  },
  calendarEvent: {
    title: 'Bilen & Luel — Wedding Celebration',
    startIso: '2028-01-22T07:30:00Z',
    endIso: '2028-01-22T20:00:00Z',
    location: 'Shemma Glass Pavilion, Bole Medhanialem, Addis Ababa',
    description: 'Teklil ceremony and evening banquet with bilingual schedule and cultural guide.',
    monthLabel: 'January',
    year: 2028,
    monthIndex: 0,
    highlightDay: 22,
  },
  eventsSection: {
    heading: 'Celebration Schedule',
    subtitle: 'Three days in Addis Ababa',
    events: [
      {
        title: 'Teklil Church Ceremony',
        dateDisplay: 'Saturday, Jan 22, 2028',
        timeDisplay: '10:30 AM EAT',
        venueName: 'Holy Trinity Courtyard Pavilion',
        address: 'Arat Kilo, Addis Ababa',
        mapsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
        ctaLabel: 'Open Map',
      },
    ],
    map: {
      heading: 'Location',
      subtitle: 'Find the celebration',
      badge: 'Shemma Glass Pavilion',
      venueName: 'Shemma Glass Pavilion',
      address: 'Bole Medhanialem, Addis Ababa',
      details: 'Traditional & modern attire • Valet & shuttle available',
      embedUrl: DEFAULT_MAP_EMBED,
      directionsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
      ctaLabel: 'Open Map',
    },
  },
  gallery: { heading: '', subtitle: '', items: [] },
  guestbook: {
    heading: '',
    subtitle: '',
    deliveryLabel: '',
    quickWishes: [],
    apiEndpoint: import.meta.env.VITE_GUESTBOOK_API_URL || '/api/guestbook',
    allowPhotos: false,
  },
  footer: {
    message: 'With gratitude, joy, and warm Ethiopian hospitality.',
    tagline: 'Tibeb & Habesha Modern Template',
    brandName: 'Your Invitation Studio',
  },
  features: {
    envelope: true,
    music: true,
    countdown: true,
    couple: false,
    events: true,
    map: true,
    gallery: false,
    rsvp: true,
    gifts: true,
    calendar: true,
    guestbook: true,
    localization: true,
    themeToggle: true,
    dualCalendar: true,
    showDemoSwitcher: true,
  },
};

export const meskelDemoTemplate: InvitationConfig = {
  id: 'meskel',
  templateName: 'Adey Abeba Bento',
  packageLabel: 'Signature',
  templateSummary: 'Modern bento-grid app with Meskel daisy motifs, EN/AM toggle, Light/Dark mode, dual dates, map & Smart RSVP.',
  defaultTheme: 'meskel',
  openingStyle: 'none',
  meta: {
    title: 'Rahel & Dawit — Adey Abeba Bento Demo',
    description: 'Modern bento-grid Ethiopian wedding website with bilingual toggle and dark/light mode.',
  },
  coupleLabel: 'Rahel & Dawit',
  monogram: 'R & D',
  backgroundImage: '/demo/classic/g2.jpg',
  backgroundPosition: 'center center',
  music: { title: '', volume: 0 },
  envelope: { hint: '' },
  hero: {
    eyebrow: 'Signature Bento Edition',
    heading: 'Rahel & Dawit',
    signature: 'Rahel & Dawit',
    message: 'Warm highland hospitality meets modern minimalist bento design.',
  },
  countdown: {
    heading: 'Countdown',
    subtitle: 'Until our celebration',
    targetDate: '2027-09-25T15:00:00+03:00',
    eventReminder: 'Meskerem 14, 2020 E.C. • Sep 25, 2027',
  },
  couple: {
    heading: '',
    subtitle: '',
    groom: { name: 'Dawit', role: 'Groom', avatar: '', quote: '' },
    bride: { name: 'Rahel', role: 'Bride', avatar: '', quote: '' },
  },
  calendarEvent: {
    title: 'Rahel & Dawit — Wedding Celebration',
    startIso: '2027-09-25T12:00:00Z',
    endIso: '2027-09-25T20:00:00Z',
    location: 'Highland Terrace, Kazanchis, Addis Ababa',
    description: 'Celebrate with Rahel & Dawit during Adey Abeba season.',
    monthLabel: 'September',
    year: 2027,
    monthIndex: 8,
    highlightDay: 25,
  },
  eventsSection: {
    heading: 'Celebration Schedule',
    subtitle: 'One unforgettable day',
    events: [
      {
        title: 'Garden Ceremony',
        dateDisplay: 'Saturday, Sep 25, 2027',
        timeDisplay: '3:00 PM EAT',
        venueName: 'Highland Terrace',
        address: 'Kazanchis, Addis Ababa',
        mapsUrl: 'https://maps.google.com/?q=Kazanchis+Addis+Ababa',
        ctaLabel: 'Open Map',
      },
    ],
    map: {
      heading: 'Location',
      subtitle: 'Directions',
      badge: 'Highland Terrace',
      venueName: 'Highland Terrace',
      address: 'Kazanchis, Addis Ababa',
      details: 'Terracotta, marigold & linen dress palette',
      embedUrl: DEFAULT_MAP_EMBED,
      directionsUrl: 'https://maps.google.com/?q=Kazanchis+Addis+Ababa',
      ctaLabel: 'Open Map',
    },
  },
  gallery: { heading: '', subtitle: '', items: [] },
  guestbook: {
    heading: '',
    subtitle: '',
    deliveryLabel: '',
    quickWishes: [],
    apiEndpoint: import.meta.env.VITE_GUESTBOOK_API_URL || '/api/guestbook',
    allowPhotos: false,
  },
  footer: {
    message: 'Celebrating love in full bloom.',
    tagline: 'Adey Abeba Bento Template',
    brandName: 'Your Invitation Studio',
  },
  features: {
    envelope: false,
    music: false,
    countdown: true,
    couple: false,
    events: true,
    map: true,
    gallery: false,
    rsvp: true,
    calendar: true,
    guestbook: false,
    localization: true,
    themeToggle: true,
    dualCalendar: true,
    showDemoSwitcher: true,
  },
};

export const jebenaDemoTemplate: InvitationConfig = {
  id: 'jebena',
  templateName: 'Bunna & Package Builder',
  packageLabel: 'Builder',
  templateSummary: 'Jebena & Sefied minimalist card with live 5-step Essential / Signature / Premier package selector.',
  defaultTheme: 'jebena',
  openingStyle: 'none',
  meta: {
    title: 'Liya & Natnael — Bunna & Package Studio Demo',
    description: 'Interactive Ethiopian wedding package builder letting clients choose tiers, sections, language, and theme.',
  },
  coupleLabel: 'Liya & Natnael',
  monogram: 'L & N',
  backgroundImage: '/demo/editorial/hero.jpg',
  backgroundPosition: 'center center',
  music: { title: '', volume: 0 },
  envelope: { hint: '' },
  hero: {
    eyebrow: 'Bunna & Linen Studio',
    heading: 'Liya & Natnael',
    signature: 'Liya & Natnael',
    message: 'Customize your wedding package live from Essential card to Premier suite.',
  },
  countdown: {
    heading: 'Countdown',
    subtitle: 'Until our ceremony',
    targetDate: '2027-12-18T14:00:00+03:00',
    eventReminder: 'Tahsas 8, 2020 E.C. • Dec 18, 2027',
  },
  couple: {
    heading: '',
    subtitle: '',
    groom: { name: 'Natnael', role: 'Groom', avatar: '', quote: '' },
    bride: { name: 'Liya', role: 'Bride', avatar: '', quote: '' },
  },
  calendarEvent: {
    title: 'Liya & Natnael — Wedding Celebration',
    startIso: '2027-12-18T11:00:00Z',
    endIso: '2027-12-18T19:00:00Z',
    location: 'Piassa Courtyard Hall, Addis Ababa',
    description: 'Wedding celebration and coffee ceremony preview.',
    monthLabel: 'December',
    year: 2027,
    monthIndex: 11,
    highlightDay: 18,
  },
  eventsSection: {
    heading: 'Venue & Schedule',
    subtitle: 'Save the date',
    events: [
      {
        title: 'Wedding & Buna Ceremony',
        dateDisplay: 'Saturday, Dec 18, 2027',
        timeDisplay: '2:00 PM EAT',
        venueName: 'Piassa Courtyard Hall',
        address: 'Piassa District, Addis Ababa',
        mapsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
        ctaLabel: 'Open Map',
      },
    ],
    map: {
      heading: 'Location',
      subtitle: 'Directions',
      badge: 'Piassa Courtyard Hall',
      venueName: 'Piassa Courtyard Hall',
      address: 'Piassa District, Addis Ababa',
      details: 'Coffee ceremony & modern reception',
      embedUrl: DEFAULT_MAP_EMBED,
      directionsUrl: 'https://maps.google.com/?q=Addis+Ababa+Ethiopia',
      ctaLabel: 'Open Map',
    },
  },
  gallery: { heading: '', subtitle: '', items: [] },
  guestbook: {
    heading: '',
    subtitle: '',
    deliveryLabel: '',
    quickWishes: [],
    apiEndpoint: import.meta.env.VITE_GUESTBOOK_API_URL || '/api/guestbook',
    allowPhotos: false,
  },
  footer: {
    message: 'Tailored to your celebration — from simple card to full suite.',
    tagline: 'Bunna & Linen Package Builder',
    brandName: 'Your Invitation Studio',
  },
  features: {
    envelope: false,
    music: false,
    countdown: true,
    couple: false,
    events: true,
    map: false,
    gallery: false,
    calendar: true,
    guestbook: false,
    localization: true,
    themeToggle: true,
    dualCalendar: true,
    packageBuilder: true,
    showDemoSwitcher: true,
  },
};

export const TEMPLATE_MAP: Record<TemplateId, InvitationConfig> = {
  classic: classicDemoTemplate,
  garden: gardenDemoTemplate,
  editorial: editorialDemoTemplate,
  heritage: heritageDemoTemplate,
  savethedate: saveTheDateDemoTemplate,
  tilet: tiletDemoTemplate,
  meskel: meskelDemoTemplate,
  jebena: jebenaDemoTemplate,
};

export const DEMO_TEMPLATES: InvitationConfig[] = [
  classicDemoTemplate,
  gardenDemoTemplate,
  editorialDemoTemplate,
  heritageDemoTemplate,
  saveTheDateDemoTemplate,
  tiletDemoTemplate,
  meskelDemoTemplate,
  jebenaDemoTemplate,
];

export function isTemplateId(value: string | null | undefined): value is TemplateId {
  return Boolean(value && value in TEMPLATE_MAP);
}
