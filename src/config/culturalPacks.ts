import { TILET_COPY_PACK } from './culturalTemplates';
import type { CulturalCopyPack } from '../types/cultural';
import type { TemplateId } from '../types/invitation';

// #region Helper to Merge Template-Specific Cultural Overrides
function createCopyPack(overrides: Partial<CulturalCopyPack>): CulturalCopyPack {
  return {
    ...TILET_COPY_PACK,
    ...overrides,
  };
}
// #endregion

// #region Per-Template Bilingual Copy Packs (Distinct Couples, Venues & Stories)
const MESKEL_COPY_PACK: CulturalCopyPack = createCopyPack({
  eyebrow: { en: 'Signature Bento Edition', am: 'ሲግኔቸር ቤንቶ እትም' },
  tagline: {
    en: 'Adey Abeba Season × Modern Highland Warmth',
    am: 'የአደይ አበባ ወቅት × ዘመናዊ የደጋ ውበት',
  },
  heroMessage: {
    en: 'As golden Adey Abeba daisies brighten Addis Ababa, join Rahel & Dawit for a sunlit afternoon ceremony and vibrant dinner under the stars.',
    am: 'አደይ አበባ አዲስ አበባን በሚያደምቅበት ወቅት፣ የራሄል እና ዳዊትን የሰርግ ሥርዓት እና የምሽት ግብዣ አብረው ያክብሩ።',
  },
  rsvpDeadline: {
    en: 'Kindly respond by Meskerem 1, 2020 E.C. / September 11, 2027',
    am: 'እባክዎ እስከ መስከረም 1፣ 2020 ዓ.ም. (September 11, 2027) ምላሽ ይስጡ',
  },
  thankYouMessage: {
    en: 'Thank you for blooming with us during Meskel season! Your warmth and joy made our bento celebration unforgettable.',
    am: 'በመስቀል ወቅት ደስታችንን ስለተጋሩ እጅግ እናመሰግናለን! መገኘትዎ በዓላችንን ልዩ አድርጎታል።',
  },
  subEvents: [
    {
      id: 'adey-welcome',
      title: { en: 'Adey Garden Welcome', am: 'የአደይ አበባ አቀባበል' },
      traditionTag: { en: 'Tea & Portraits', am: 'ሻይ እና ፎቶ' },
      dateIso: '2027-09-25T13:30:00+03:00',
      timeDisplay: { en: '1:30 PM EAT', am: 'ከቀኑ 7:30 ሰዓት' },
      venueName: { en: 'Highland Terrace Lawn', am: 'ሃይላንድ ቴራስ ሜዳ' },
      address: { en: 'Kazanchis, Addis Ababa', am: 'ካዛንቺስ፣ አዲስ አበባ' },
      dressHint: { en: 'Marigold, Terracotta & Linen', am: 'ቢጫ፣ ቴራኮታ እና ሊነን' },
      etiquetteNote: {
        en: 'Arrive early for fresh spiced tea, acoustic krar music, and golden-hour portraits among the meskel blooms.',
        am: 'በአደይ አበባዎች መካከል ትኩስ ሻይ፣ የክራር ሙዚቃ እና ፎቶዎችን ለማግኘት ቀደም ብለው ይገኙ።',
      },
    },
    {
      id: 'meskel-vows',
      title: { en: 'Terrace Vow Ceremony', am: 'የቃል ኪዳን ሥርዓት' },
      traditionTag: { en: 'Afternoon Vows', am: 'የከሰዓት ሥርዓት' },
      dateIso: '2027-09-25T15:00:00+03:00',
      timeDisplay: { en: '3:00 PM EAT', am: 'ከቀኑ 9:00 ሰዓት' },
      venueName: { en: 'Highland Terrace', am: 'ሃይላንድ ቴራስ' },
      address: { en: 'Kazanchis, Addis Ababa', am: 'ካዛንቺስ፣ አዲስ አበባ' },
      dressHint: { en: 'Modern Habesha / Garden Formal', am: 'ዘመናዊ ባህላዊ ወይም ጋርደን ፎርማል' },
      etiquetteNote: {
        en: 'Outdoor terrace seating with shade umbrellas. Please silence phones during the exchange of vows.',
        am: 'በውጭ ቴራስ ላይ ጥላ ያለው መቀመጫ ተዘጋጅቷል። በቃል ኪዳን ወቅት ስልክዎን ያጥፉ።',
      },
    },
    {
      id: 'meskel-dinner',
      title: { en: 'Sunset Feast & Dance', am: 'የምሽት እራት እና ጭፈራ' },
      traditionTag: { en: 'Dinner & DJ', am: 'እራት እና ሙዚቃ' },
      dateIso: '2027-09-25T18:30:00+03:00',
      timeDisplay: { en: '6:30 PM EAT', am: 'ከምሽቱ 12:30 ሰዓት' },
      venueName: { en: 'Kazanchis Atrium', am: 'ካዛንቺስ አትሪየም' },
      address: { en: 'Kazanchis, Addis Ababa', am: 'ካዛንቺስ፣ አዲስ አበባ' },
      dressHint: { en: 'Evening Warm Neutrals', am: 'ሞቅ ያለ የምሽት አለባበስ' },
      etiquetteNote: {
        en: 'Buffet features both signature Ethiopian dishes and fasting/vegan options, followed by live dancing.',
        am: 'ምርጥ የኢትዮጵያ ምግቦች እና የጾም ምርጫዎች ከቀጥታ ሙዚቃ ጋር ይቀርባሉ።',
      },
    },
  ],
  demoHouseholds: [
    {
      code: 'RAHEL',
      householdName: { en: 'Tadesse Family', am: 'የታደሰ ቤተሰብ' },
      maxGuests: 4,
      allowedEventIds: ['adey-welcome', 'meskel-vows', 'meskel-dinner'],
    },
    {
      code: 'DAWIT',
      householdName: { en: 'Selam & Brook', am: 'ሰላም እና ብሩክ' },
      maxGuests: 2,
      allowedEventIds: ['meskel-vows', 'meskel-dinner'],
    },
  ],
  dressSwatches: [
    { name: { en: 'Terracotta', am: 'ቴራኮታ' }, hex: '#b85036' },
    { name: { en: 'Adey Gold', am: 'አደይ ወርቅ' }, hex: '#d99b1e' },
    { name: { en: 'Teff Linen', am: 'ጤፍ ሊነን' }, hex: '#f4ead8' },
    { name: { en: 'Olive Sage', am: 'ወይራ ሴጅ' }, hex: '#536b55' },
    { name: { en: 'Bunna Bark', am: 'ቡና' }, hex: '#34241a' },
  ],
  story: [
    {
      year: '2021',
      title: { en: 'Meskel Market Encounter', am: 'በመስቀል ገበያ' },
      description: {
        en: 'We both reached for the last bouquet of fresh Adey Abeba along Bole Road and laughed all the way to coffee.',
        am: 'ቦሌ መንገድ ላይ የመጨረሻውን አደይ አበባ ስንገዛ ተገናኝተን ወደ ቡና ቤት በሳቅ ሄድን።',
      },
      image: '/demo/garden/g2.jpg',
    },
    {
      year: '2024',
      title: { en: 'Weekend Road Trips', am: 'የቅዳሜ ጉዞዎች' },
      description: {
        en: 'From Bishoftu crater lakes to quiet highland sunrises, every journey felt effortless side by side.',
        am: 'ከቢሾፍቱ ሐይቆች እስከ ደጋ ፀሐይ መውጫ፣ እያንዳንዱ ጉዞ አብረን ስንሆን ልዩ ነበር።',
      },
      image: '/demo/garden/g3.jpg',
    },
    {
      year: '2026',
      title: { en: 'The Terrace Yes', am: 'በቴራስ ላይ ቃል' },
      description: {
        en: 'Beneath glowing amber lights overlooking Kazanchis, Dawit asked and Rahel said yes immediately.',
        am: 'ካዛንቺስን በሚያሳየው ወርቃማ ብርሃን ሥር ዳዊት ጠይቆ ራሄል በደስታ ተቀበለች።',
      },
      image: '/demo/classic/g2.jpg',
    },
  ],
  gifts: [
    {
      id: 'ms-telebirr',
      region: 'local',
      label: { en: 'Telebirr (Demo)', am: 'ቴሌብር (ማሳያ)' },
      accountName: 'Rahel & Dawit Demo',
      accountValue: '+251 91 000 0001',
      currency: 'ETB',
      note: { en: 'Local instant gift', am: 'ፈጣን የሀገር ውስጥ ስጦታ' },
    },
    {
      id: 'ms-global',
      region: 'international',
      label: { en: 'Honeymoon Fund (Demo)', am: 'የጫጉላ ፈንድ (ማሳያ)' },
      accountName: 'Rahel & Dawit Global',
      accountValue: 'DEMO-MESKEL-2027',
      currency: 'USD / EUR',
      note: { en: 'Diaspora placeholder reference', am: 'ለዲያስፖራ ማሳያ' },
    },
  ],
  initialWishes: [
    {
      id: 'mw1',
      author: 'Hanna & Ermias',
      relation: { en: 'Friends • Addis Ababa', am: 'ጓደኞች • አዲስ አበባ' },
      message: {
        en: 'Wishing Rahel & Dawit a marriage as bright and joyful as Adey Abeba season!',
        am: 'ለራሄል እና ዳዊት እንደ አደይ አበባ የደመቀ ጋብቻ እንመኛለን!',
      },
      timestampLabel: { en: '1 day ago', am: 'ከ1 ቀን በፊት' },
    },
  ],
});

const JEBENA_COPY_PACK: CulturalCopyPack = createCopyPack({
  eyebrow: { en: 'Bunna & Linen Studio', am: 'ቡና እና ሊነን ስቱዲዮ' },
  tagline: {
    en: 'Warm Coffee-Ceremony Minimalism × Live Builder',
    am: 'የቡና ሥነ-ሥርዓት ሚኒማሊዝም × ቀጥታ ጥቅል መምረጫ',
  },
  heroMessage: {
    en: 'Rooted in warm Piassa coffee mornings and timeless simplicity, Liya & Natnael invite you to preview and tailor every section of this celebration suite.',
    am: 'በፒያሳ ሞቃት የቡና ጠዋቶች እና በቀላል ውበት የተቃኘ — ሊያ እና ናትናኤል የሰርጉን ጥቅል በቀጥታ እንዲያዩ ይጋብዛሉ።',
  },
  rsvpDeadline: {
    en: 'Kindly respond by Tahsas 1, 2020 E.C. / December 11, 2027',
    am: 'እባክዎ እስከ ታኅሣሥ 1፣ 2020 ዓ.ም. (December 11, 2027) ምላሽ ይስጡ',
  },
  thankYouMessage: {
    en: 'May our home always welcome you with warm roasted buna and genuine laughter. Thank you from Liya & Natnael.',
    am: 'ቤታችን ሁልጊዜ በሞቀ ቡና እና በፍቅር ይቀበላችኋል። ከሊያ እና ናትናኤል እናመሰግናለን።',
  },
  subEvents: [
    {
      id: 'buna-gathering',
      title: { en: 'Ceremonial Buna Welcome', am: 'የቡና ሥነ-ሥርዓት አቀባበል' },
      traditionTag: { en: 'Jebena Tradition', am: 'የጀበና ባህል' },
      dateIso: '2027-12-18T14:00:00+03:00',
      timeDisplay: { en: '2:00 PM EAT', am: 'ከቀኑ 8:00 ሰዓት' },
      venueName: { en: 'Piassa Courtyard Hall', am: 'ፒያሳ ኮርትያርድ ሆል' },
      address: { en: 'Piassa District, Addis Ababa', am: 'ፒያሳ፣ አዲስ አበባ' },
      dressHint: { en: 'Espresso, Cream & Gold', am: 'ቡና፣ ክሬም እና ወርቅ' },
      etiquetteNote: {
        en: 'Fresh green coffee beans are roasted over charcoal with frankincense and served in three traditional rounds (Abol, Tona, Baraka).',
        am: 'ትኩስ ቡና በዕጣን ሽታ ተቆልቶ በሦስቱ ባህላዊ ዙሮች (አቦል፣ ቶና፣ በረካ) ይቀርባል።',
      },
    },
    {
      id: 'buna-reception',
      title: { en: 'Modern Courtyard Dinner', am: 'ዘመናዊ የግቢ እራት' },
      traditionTag: { en: 'Family Feast', am: 'የቤተሰብ ግብዣ' },
      dateIso: '2027-12-18T17:30:00+03:00',
      timeDisplay: { en: '5:30 PM EAT', am: 'ከምሽቱ 11:30 ሰዓት' },
      venueName: { en: 'Piassa Courtyard Hall', am: 'ፒያሳ ኮርትያርድ ሆል' },
      address: { en: 'Piassa District, Addis Ababa', am: 'ፒያሳ፣ አዲስ አበባ' },
      dressHint: { en: 'Smart Linen / Habesha Kemis', am: 'ሊነን ወይም የሐበሻ ቀሚስ' },
      etiquetteNote: {
        en: 'Intimate family-style seating with warm jazz and classic Ethiopian oldies.',
        am: 'በሞቀ ጃዝ እና የድሮ የኢትዮጵያ ሙዚቃዎች የታጀበ የቤተሰብ እራት።',
      },
    },
  ],
  demoHouseholds: [
    {
      code: 'LIYA',
      householdName: { en: 'Mekonnen Family', am: 'የመኮንን ቤተሰብ' },
      maxGuests: 3,
      allowedEventIds: ['buna-gathering', 'buna-reception'],
    },
    {
      code: 'NATI',
      householdName: { en: 'Yohannes & Beth', am: 'ዮሐንስ እና ቤትልሔም' },
      maxGuests: 2,
      allowedEventIds: ['buna-gathering', 'buna-reception'],
    },
  ],
  dressSwatches: [
    { name: { en: 'Roasted Bunna', am: 'ቡና' }, hex: '#6e4124' },
    { name: { en: 'Warm Linen', am: 'ሊነን' }, hex: '#f6f0e6' },
    { name: { en: 'Sefied Gold', am: 'ሰፌድ ወርቅ' }, hex: '#b88928' },
    { name: { en: 'Caramel Clay', am: 'ካራሜል' }, hex: '#a6744c' },
    { name: { en: 'Espresso Ink', am: 'ጥቁር ቡና' }, hex: '#261e18' },
  ],
  gifts: [
    {
      id: 'jb-telebirr',
      region: 'local',
      label: { en: 'Telebirr (Demo)', am: 'ቴሌብር (ማሳያ)' },
      accountName: 'Liya & Natnael Demo',
      accountValue: '+251 92 000 0002',
      currency: 'ETB',
      note: { en: 'Instant local transfer', am: 'ፈጣን የሀገር ውስጥ ክፍያ' },
    },
    {
      id: 'jb-global',
      region: 'international',
      label: { en: 'Coffee Home Fund (Demo)', am: 'የቤት ፈንድ (ማሳያ)' },
      accountName: 'Liya & Natnael Global',
      accountValue: 'DEMO-JEBENA-2027',
      currency: 'USD',
      note: { en: 'International placeholder', am: 'ለውጭ ሀገር እንግዶች ማሳያ' },
    },
  ],
  initialWishes: [
    {
      id: 'jw1',
      author: 'Samson & Miki',
      relation: { en: 'Neighbors • Piassa', am: 'ጎረቤቶች • ፒያሳ' },
      message: {
        en: 'Three blessings for Liya & Natnael — Abol, Tona, Baraka!',
        am: 'ለሊያ እና ናትናኤል አቦል፣ ቶና፣ በረካ የሆነ የፍቅር ሕይወት!',
      },
      timestampLabel: { en: '3 days ago', am: 'ከ3 ቀናት በፊት' },
    },
  ],
});

const AXUM_COPY_PACK: CulturalCopyPack = createCopyPack({
  eyebrow: { en: 'Architectural Edition', am: 'ሥነ-ሕንጻዊ እትም' },
  tagline: {
    en: 'Axumite Stone Geometry × Calm Split-Rail Journal',
    am: 'የአክሱም ድንጋይ ሥነ-ሕንጻ × የተረጋጋ ጆርናል',
  },
  heroMessage: {
    en: 'Timeless stone lines and warm bronze accents frame the wedding journal of Mekdes & Abel in Bole, Addis Ababa.',
    am: 'ጊዜ የማይሽረው የድንጋይ ሥነ-ሕንጻ እና የነሐስ ቀለም የመቅደስ እና አቤልን የሰርግ ታሪክ ያስውባሉ።',
  },
  rsvpDeadline: {
    en: 'Kindly respond by Tikimt 25, 2020 E.C. / November 4, 2027',
    am: 'እባክዎ እስከ ጥቅምት 25፣ 2020 ዓ.ም. (November 4, 2027) ምላሽ ይስጡ',
  },
  subEvents: [
    {
      id: 'axum-ceremony',
      title: { en: 'Stone Hall Ceremony', am: 'የድንጋይ አዳራሽ ሥርዓት' },
      traditionTag: { en: 'Afternoon Vows', am: 'የከሰዓት ሥርዓት' },
      dateIso: '2027-11-14T15:00:00+03:00',
      timeDisplay: { en: '3:00 PM EAT', am: 'ከቀኑ 9:00 ሰዓት' },
      venueName: { en: 'Axumite Stone Hall', am: 'አክሱማይት ስቶን ሆል' },
      address: { en: 'Bole District, Addis Ababa', am: 'ቦሌ፣ አዲስ አበባ' },
      dressHint: { en: 'Sandstone, Bronze & Black-Tie', am: 'ሳንድስቶን፣ ነሐስ እና ፎርማል' },
      etiquetteNote: {
        en: 'Architectural courtyard ceremony; valet parking opens at 2:15 PM.',
        am: 'በሥነ-ሕንጻ ግቢ ውስጥ የሚካሄድ ሥርዓት፤ የመኪና ማቆሚያ ከቀኑ 8:15 ይከፈታል።',
      },
    },
    {
      id: 'axum-banquet',
      title: { en: 'Candlelit Bronze Banquet', am: 'የነሐስ ሻማ እራት' },
      traditionTag: { en: 'Evening Reception', am: 'የምሽት ግብዣ' },
      dateIso: '2027-11-14T18:30:00+03:00',
      timeDisplay: { en: '6:30 PM EAT', am: 'ከምሽቱ 12:30 ሰዓት' },
      venueName: { en: 'Axumite Pavilion', am: 'አክሱማይት ፓቪሊዮን' },
      address: { en: 'Bole District, Addis Ababa', am: 'ቦሌ፣ አዲስ አበባ' },
      dressHint: { en: 'Evening Formal', am: 'የምሽት ፎርማል' },
      etiquetteNote: {
        en: 'Seated multi-course dinner paired with acoustic brass and traditional eskista.',
        am: 'የተመረጠ እራት ከሙዚቃ እና ባህላዊ እስክስታ ጋር።',
      },
    },
    {
      id: 'axum-brunch',
      title: { en: 'Farewell Courtyard Brunch', am: 'የመሰነባበቻ ቁርስ' },
      traditionTag: { en: 'Next Morning', am: 'በማግሥቱ ጠዋት' },
      dateIso: '2027-11-15T10:30:00+03:00',
      timeDisplay: { en: '10:30 AM EAT', am: 'ከረፋዱ 4:30 ሰዓት' },
      venueName: { en: 'Bole Rooftop Lounge', am: 'ቦሌ ሩፍቶፕ ላውንጅ' },
      address: { en: 'Bole District, Addis Ababa', am: 'ቦሌ፣ አዲስ አበባ' },
      dressHint: { en: 'Smart Casual', am: 'ምቹ አለባበስ' },
      etiquetteNote: {
        en: 'A relaxed morning goodbye with fresh pastries, honey, and Ethiopian coffee.',
        am: 'ከትኩስ ዳቦ፣ ማር እና ቡና ጋር የመሰነባበቻ ስብስብ።',
      },
    },
  ],
  demoHouseholds: [
    {
      code: 'MEKDES',
      householdName: { en: 'Alemayehu Family', am: 'የዓለማየሁ ቤተሰብ' },
      maxGuests: 4,
      allowedEventIds: ['axum-ceremony', 'axum-banquet', 'axum-brunch'],
    },
    {
      code: 'ABEL',
      householdName: { en: 'Nahom & Ruth', am: 'ናሆም እና ሩት' },
      maxGuests: 2,
      allowedEventIds: ['axum-ceremony', 'axum-banquet'],
    },
  ],
  dressSwatches: [
    { name: { en: 'Sandstone', am: 'ሳንድስቶን' }, hex: '#f5f0e7' },
    { name: { en: 'Axum Bronze', am: 'ነሐስ' }, hex: '#9a6332' },
    { name: { en: 'Warm Clay', am: 'ሸክላ' }, hex: '#c7a480' },
    { name: { en: 'Basalt', am: 'ባዛልት' }, hex: '#26201a' },
    { name: { en: 'Sage Stone', am: 'ድንጋይ ሴጅ' }, hex: '#6f7363' },
  ],
  gifts: [
    {
      id: 'ax-bank',
      region: 'local',
      label: { en: 'Commercial Bank (Demo)', am: 'ንግድ ባንክ (ማሳያ)' },
      accountName: 'Mekdes & Abel Demo',
      accountValue: '1000-0000-0003-3',
      currency: 'ETB',
      note: { en: 'Domestic bank transfer', am: 'በባንክ ማስተላለፊያ' },
    },
    {
      id: 'ax-intl',
      region: 'international',
      label: { en: 'Global Registry (Demo)', am: 'ዓለም አቀፍ ስጦታ (ማሳያ)' },
      accountName: 'Mekdes & Abel Fund',
      accountValue: 'DEMO-AXUM-2027',
      currency: 'USD / EUR',
      note: { en: 'Diaspora placeholder', am: 'ለውጭ ሀገር እንግዶች ማሳያ' },
    },
  ],
});

const ZEMA_COPY_PACK: CulturalCopyPack = createCopyPack({
  eyebrow: { en: 'Interactive Chapter Deck', am: 'ምዕራፋዊ ካርድ ዴክ' },
  tagline: {
    en: 'Harmonic Indigo × Keepsake Stationery Cards',
    am: 'ኢንዲጎ ዜማ × የትዝታ ካርድ ዴክ',
  },
  heroMessage: {
    en: 'Inspired by evening melodies of the begena and krar, Tsion & Dawit welcome you to flip through each chapter of their October celebration.',
    am: 'በበገና እና ክራር የምሽት ዜማ የተነሳሳ — ጽዮን እና ዳዊት እያንዳንዱን የሰርግ ምዕራፍ እንዲገልብጡ ይጋብዛሉ።',
  },
  rsvpDeadline: {
    en: 'Kindly respond by Tikimt 2, 2020 E.C. / October 12, 2027',
    am: 'እባክዎ እስከ ጥቅምት 2፣ 2020 ዓ.ም. (October 12, 2027) ምላሽ ይስጡ',
  },
  subEvents: [
    {
      id: 'zema-prelude',
      title: { en: 'Acoustic String Prelude', am: 'የክራር እና በገና መክፈቻ' },
      traditionTag: { en: 'Opening Note', am: 'መክፈቻ ዜማ' },
      dateIso: '2027-10-23T15:30:00+03:00',
      timeDisplay: { en: '3:30 PM EAT', am: 'ከቀኑ 9:30 ሰዓት' },
      venueName: { en: 'Harmony Concert Hall Foyer', am: 'ሃርመኒ ኮንሰርት ሆል' },
      address: { en: 'Old Airport, Addis Ababa', am: 'ኦልድ ኤርፖርት፣ አዲስ አበባ' },
      dressHint: { en: 'Royal Indigo & Champagne', am: 'ኢንዲጎ እና ሻምፓኝ' },
      etiquetteNote: {
        en: 'Guests enjoy live harp and string melodies while signing the keepsake guestbook.',
        am: 'እንግዶች በቀጥታ የክራር ዜማ እየተዝናኑ በእንግዳ መዝገቡ ላይ ይፈርማሉ።',
      },
    },
    {
      id: 'zema-vows',
      title: { en: 'Candlelit Vows & Dinner', am: 'ቃል ኪዳን እና እራት' },
      traditionTag: { en: 'Evening Celebration', am: 'የምሽት በዓል' },
      dateIso: '2027-10-23T16:30:00+03:00',
      timeDisplay: { en: '4:30 PM EAT', am: 'ከምሽቱ 10:30 ሰዓት' },
      venueName: { en: 'Harmony Concert Hall', am: 'ሃርመኒ ኮንሰርት ሆል' },
      address: { en: 'Old Airport, Addis Ababa', am: 'ኦልድ ኤርፖርት፣ አዲስ አበባ' },
      dressHint: { en: 'Evening Formal', am: 'የምሽት ፎርማል' },
      etiquetteNote: {
        en: 'Dedicated live jazz band followed by DJ dance set until midnight.',
        am: 'የቀጥታ ጃዝ ባንድ እና ዘመናዊ ሙዚቃ እስከ እኩለ ሌሊት።',
      },
    },
  ],
  demoHouseholds: [
    {
      code: 'TSION',
      householdName: { en: 'Bekele Household', am: 'የበቀለ ቤተሰብ' },
      maxGuests: 3,
      allowedEventIds: ['zema-prelude', 'zema-vows'],
    },
    {
      code: 'ZEMA',
      householdName: { en: 'Marta & Eyob', am: 'ማርታ እና ኢዮብ' },
      maxGuests: 2,
      allowedEventIds: ['zema-prelude', 'zema-vows'],
    },
  ],
  gifts: [
    {
      id: 'zm-telebirr',
      region: 'local',
      label: { en: 'Telebirr (Demo)', am: 'ቴሌብር (ማሳያ)' },
      accountName: 'Tsion & Dawit Demo',
      accountValue: '+251 94 000 0004',
      currency: 'ETB',
      note: { en: 'Instant local contribution', am: 'ፈጣን የሀገር ውስጥ ስጦታ' },
    },
    {
      id: 'zm-bank',
      region: 'local',
      label: { en: 'Awash Bank (Demo)', am: 'አዋሽ ባንክ (ማሳያ)' },
      accountName: 'Tsion & Dawit Family',
      accountValue: '0130-0000-0004-4',
      currency: 'ETB',
      note: { en: 'Domestic bank transfer', am: 'በባንክ ማስተላለፊያ' },
    },
    {
      id: 'zm-intl',
      region: 'international',
      label: { en: 'Honeymoon Fund (Demo)', am: 'የጫጉላ ፈንድ (ማሳያ)' },
      accountName: 'Tsion & Dawit Global',
      accountValue: 'DEMO-ZEMA-2027',
      currency: 'USD / EUR',
      note: { en: 'Diaspora placeholder', am: 'ለውጭ ሀገር እንግዶች ማሳያ' },
    },
  ],
});

const LALIBELA_COPY_PACK: CulturalCopyPack = createCopyPack({
  eyebrow: { en: 'The Wedding Broadsheet', am: 'የሰርግ ብሮድሺት እትም' },
  tagline: {
    en: 'Carved Limestone Rose-Ochre × Triptych Courtyard',
    am: 'የድንጋይ ቅርስ ቀለም × አደባባይ ትሪፕቲክ',
  },
  heroMessage: {
    en: 'Inspired by timeless rock-hewn courtyards and joyful Ethiopian feasting, Kidist & Yared present their wedding edition.',
    am: 'በላሊበላ አደባባዮች ውበት እና በኢትዮጵያዊ እንግዳ ተቀባይነት የተዘጋጀ የቅድስት እና ያሬድ የሰርግ እትም።',
  },
  rsvpDeadline: {
    en: 'Kindly respond by Tahsas 15, 2020 E.C. / December 25, 2027',
    am: 'እባክዎ እስከ ታኅሣሥ 15፣ 2020 ዓ.ም. (December 25, 2027) ምላሽ ይስጡ',
  },
  thankYouMessage: {
    en: 'Thank you for filling our courtyard with prayer, song, and laughter. With love, Kidist & Yared.',
    am: 'አደባባያችንን በጸሎት፣ በመዝሙር እና በደስታ ስለሞሉ እጅግ እናመሰግናለን። ከቅድስት እና ያሬድ።',
  },
  subEvents: [
    {
      id: 'lali-morning',
      title: { en: 'Courtyard Blessing', am: 'የአደባባይ ምርቃት' },
      traditionTag: { en: 'Sacred Morning', am: 'የጠዋት ሥርዓት' },
      dateIso: '2028-01-08T11:00:00+03:00',
      timeDisplay: { en: '11:00 AM EAT', am: 'ከረፋዱ 5:00 ሰዓት' },
      venueName: { en: 'Courtyard Terracotta Hall', am: 'ኮርትያርድ ቴራኮታ ሆል' },
      address: { en: 'Kazanchis, Addis Ababa', am: 'ካዛንቺስ፣ አዲስ አበባ' },
      dressHint: { en: 'Traditional White Netela', am: 'ነጭ ነጠላ እና ባህላዊ ልብስ' },
      etiquetteNote: {
        en: 'Morning blessing with elders followed by traditional honey wine (Tej) toast.',
        am: 'በሽማግሌዎች ምርቃት ተጀምሮ በባህላዊ ጠጅ ይታጀባል።',
      },
    },
    {
      id: 'lali-feast',
      title: { en: 'Broadsheet Feast & Music', am: 'ታላቁ የቤተሰብ ግብዣ' },
      traditionTag: { en: 'Reception', am: 'ግብዣ' },
      dateIso: '2028-01-08T17:00:00+03:00',
      timeDisplay: { en: '5:00 PM EAT', am: 'ከምሽቱ 11:00 ሰዓት' },
      venueName: { en: 'Courtyard Terracotta Hall', am: 'ኮርትያርድ ቴራኮታ ሆል' },
      address: { en: 'Kazanchis, Addis Ababa', am: 'ካዛንቺስ፣ አዲስ አበባ' },
      dressHint: { en: 'Rose-Ochre, Olive & Gold', am: 'ሮዝ-ኦከር፣ ኦሊቭ እና ወርቅ' },
      etiquetteNote: {
        en: 'Grand Ethiopian dinner featuring vegetarian fasting stations and live traditional band.',
        am: 'የጾም እና የፍስክ ምግቦች ከቀጥታ ባህላዊ ባንድ ጋር።',
      },
    },
    {
      id: 'lali-coffee',
      title: { en: 'Sunday Buna & Dabo', am: 'የእሁድ ቡና እና ዳቦ' },
      traditionTag: { en: 'Homecoming', am: 'ምልስ' },
      dateIso: '2028-01-09T14:00:00+03:00',
      timeDisplay: { en: '2:00 PM EAT', am: 'ከቀኑ 8:00 ሰዓት' },
      venueName: { en: 'Family Garden Residence', am: 'የቤተሰብ አትክልት መኖሪያ' },
      address: { en: 'Old Airport, Addis Ababa', am: 'ኦልድ ኤርፖርት፣ አዲስ አበባ' },
      dressHint: { en: 'Relaxed Traditional', am: 'ምቹ ባህላዊ ልብስ' },
      etiquetteNote: {
        en: 'Warm family reunion with dabo kollo, roasted buna, and candid photo wall.',
        am: 'ዳቦ ቆሎ፣ ትኩስ ቡና እና የቤተሰብ ፎቶዎች።',
      },
    },
  ],
  demoHouseholds: [
    {
      code: 'KIDIST',
      householdName: { en: 'Yared & Family', am: 'የያሬድ ቤተሰብ' },
      maxGuests: 5,
      allowedEventIds: ['lali-morning', 'lali-feast', 'lali-coffee'],
    },
    {
      code: 'COURTYARD',
      householdName: { en: 'Elias & Frehiwot', am: 'ኤልያስ እና ፍሬሕይወት' },
      maxGuests: 2,
      allowedEventIds: ['lali-morning', 'lali-feast'],
    },
  ],
  dressSwatches: [
    { name: { en: 'Rose Ochre', am: 'ሮዝ ኦከር' }, hex: '#9e4b3c' },
    { name: { en: 'Limestone', am: 'ላይምስቶን' }, hex: '#f6eee8' },
    { name: { en: 'Antiqued Olive', am: 'ወይራ' }, hex: '#6e6847' },
    { name: { en: 'Gilded Sand', am: 'ወርቃማ አሸዋ' }, hex: '#d8be7d' },
    { name: { en: 'Canyon Umber', am: 'ጥቁር ሸክላ' }, hex: '#2b1d19' },
  ],
  gifts: [
    {
      id: 'll-telebirr',
      region: 'local',
      label: { en: 'Telebirr (Demo)', am: 'ቴሌብር (ማሳያ)' },
      accountName: 'Kidist & Yared Demo',
      accountValue: '+251 95 000 0005',
      currency: 'ETB',
      note: { en: 'Local instant gift', am: 'ፈጣን የሀገር ውስጥ ስጦታ' },
    },
    {
      id: 'll-intl',
      region: 'international',
      label: { en: 'Diaspora Blessing Fund (Demo)', am: 'የዲያስፖራ በረከት (ማሳያ)' },
      accountName: 'Kidist & Yared Global',
      accountValue: 'DEMO-LALIBELA-2028',
      currency: 'USD / EUR',
      note: { en: 'International placeholder', am: 'ለውጭ ሀገር እንግዶች ማሳያ' },
    },
  ],
  initialWishes: [
    {
      id: 'lw1',
      author: 'Alem & Petros',
      relation: { en: 'Elders • Addis Ababa', am: 'ሽማግሌዎች • አዲስ አበባ' },
      message: {
        en: 'May your marriage stand as enduring and sacred as Lalibela itself.',
        am: 'ጋብቻችሁ እንደ ላሊበላ ቅርስ ጽኑ እና የተባረከ ይሁን።',
      },
      timestampLabel: { en: '4 days ago', am: 'ከ4 ቀናት በፊት' },
    },
  ],
});

const COPY_PACK_MAP: Partial<Record<TemplateId, CulturalCopyPack>> = {
  tilet: TILET_COPY_PACK,
  meskel: MESKEL_COPY_PACK,
  jebena: JEBENA_COPY_PACK,
  axum: AXUM_COPY_PACK,
  zema: ZEMA_COPY_PACK,
  lalibela: LALIBELA_COPY_PACK,
};

/**
 * Returns the dedicated bilingual copy pack for a cultural template ID.
 */
export function getCopyPack(templateId?: TemplateId): CulturalCopyPack {
  return (templateId && COPY_PACK_MAP[templateId]) || TILET_COPY_PACK;
}
// #endregion
