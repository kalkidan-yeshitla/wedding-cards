import type { InvitationConfig } from '../../types/invitation';

/**
 * Original real client wedding invitation (preserved intact).
 * Preview directly at: ?client=ela-kal
 */
export const elaKalInvitation: InvitationConfig = {
  id: 'classic',
  templateName: 'Espresso & Gold Signature',
  defaultTheme: 'espresso',
  openingStyle: 'envelope',
  meta: {
    title: "Ela & Kal's Wedding",
    description: 'Together with our families, we joyfully invite you to celebrate our love.',
  },
  coupleLabel: 'Ela & Kal',
  monogram: 'E & K',
  backgroundImage: '/kal__1.jpg',
  backgroundPosition: 'center 45%',
  music: {
    src: '/mezmur.mp3',
    title: 'Mezmur',
    volume: 0.5,
  },
  envelope: {
    hint: 'Tap to Open',
  },
  hero: {
    heading: "We're Getting Married",
    message:
      'Together with our families, we joyfully invite you to celebrate our love and the beginning of our forever.',
    signature: 'Ela & Kal',
  },
  countdown: {
    heading: 'Save the Date',
    subtitle: 'The countdown to our special day begins!',
    targetDate: '2027-01-24T00:00:00',
    eventReminder: 'Sunday, January 24th, 2027 • Mekanissa Abo Church',
  },
  couple: {
    heading: 'The Groom & The Bride',
    subtitle: 'Two souls, one heart, a lifetime of love',
    groom: {
      name: 'Ela',
      role: 'The Groom',
      avatar: '/ela_avatar.jpg',
      quote:
        'Strength, devotion, and steadfast love — blessed and overjoyed to take her hand forever.',
    },
    bride: {
      name: 'Kal',
      role: 'The Bride',
      avatar: '/kal_avatar.jpg',
      quote:
        'A heart full of grace, joy, and beauty — ready to embark on this blessed lifetime together.',
    },
  },
  eventsSection: {
    heading: 'The Celebration',
    subtitle: 'Join us for our special day',
    events: [
      {
        title: 'The Ceremony',
        dateDisplay: 'Sunday, January 24th, 2027',
        timeDisplay: 'Morning at 5:00 LT',
        venueName: 'Mekanissa Abo Church',
        address: 'Lesotho St, Addis Ababa, Ethiopia',
        mapsUrl: 'https://maps.google.com/?q=Mekanissa+Abo+Church+Addis+Ababa',
        ctaLabel: 'Get Directions',
      },
    ],
    map: {
      heading: 'Location & Map',
      subtitle: 'Find your way to our celebration',
      badge: 'Mekanissa Abo Church',
      venueName: 'Mekanissa Abo Church',
      address: 'Lesotho St, Addis Ababa, Ethiopia',
      details: 'Ceremony begins at 5:00 LT • Sunday, Jan 24, 2027 • Parking on site',
      embedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.890942948286!2d38.72531801927029!3d8.982182088244734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b87007bb4ebed%3A0x956fef782d88f2ab!2sMekanissa%20Abo%20Church!5e0!3m2!1sen!2set!4v1793723864667!5m2!1sen!2set',
      directionsUrl: 'https://maps.google.com/?q=Mekanissa+Abo+Church+Addis+Ababa',
      ctaLabel: 'Open in Maps',
    },
  },
  gallery: {
    heading: 'Our Moments',
    subtitle: 'A glimpse into our journey',
    items: [
      { src: '/kal_14.jpg', date: 'April 2022' },
      { src: '/kal_15.jpg', date: 'July 2023' },
      { src: '/kal_17.jpg', date: 'October 2024' },
      { src: '/kal_12.jpg', date: 'February 2025' },
      { src: '/kal_11.jpg', date: 'May 2026' },
      { src: '/kal_10.JPG', date: 'May 2026' },
      { src: '/kal_13.JPG', date: 'May 2026' },
      { src: '/kal_18.JPG', date: 'September 2026' },
      { src: '/kal_8.jpg', date: 'January 2027' },
      { src: '/kal_16.jpg', date: 'January 2027' },
      { src: '/kal_9.jpg', date: 'January 2027' },
      { src: '/kal_3.jpg', date: 'January 2027' },
      { src: '/kal_4.jpg', date: 'January 2027' },
      { src: '/kal_5.jpg', date: 'January 2027' },
    ],
  },
  guestbook: {
    heading: 'The Guestbook',
    subtitle: 'Leave your warm wishes & moments for Ela & Kal',
    deliveryLabel: 'Delivered directly to Ela & Kal',
    quickWishes: [
      '✨ Wishing you eternal love & happiness!',
      '🥂 Cheers to a lifetime together!',
      '🕊️ May God richly bless your marriage!',
      '❤️ Heartfelt congratulations Ela & Kal!',
    ],
    apiEndpoint: import.meta.env.VITE_GUESTBOOK_API_URL || '/api/guestbook',
    allowPhotos: true,
  },
  footer: {
    message: "We can't wait to celebrate with you.",
    tagline: 'Made with love',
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
    showDemoSwitcher: false,
  },
};
