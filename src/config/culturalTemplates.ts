import type {
  BuilderAddonOption,
  BuilderSectionOption,
  BuilderTierConfig,
  CulturalCopyPack,
} from '../types/cultural';

// #region Bilingual Copy Pack for Tibeb & Habesha Modern (Premier Full Suite)
export const TILET_COPY_PACK: CulturalCopyPack = {
  locale: 'en',
  eyebrow: {
    en: 'Premier Multicultural Suite',
    am: 'ፕሪሚየር ባለብዙ ባህል ድግስ',
  },
  tagline: {
    en: 'Modern Editorial × Ethiopian Woven Heritage',
    am: 'ዘመናዊ ውበት × የኢትዮጵያ የጥበብ ቅርስ',
  },
  heroMessage: {
    en: 'With gratitude to God and the blessing of both families, we invite you to celebrate three joyful days of faith, tradition, and modern elegance in Addis Ababa.',
    am: 'ለፈጣሪ ምስጋና እና በሁለቱም ቤተሰቦች በረከት፣ በአዲስ አበባ የሚካሄደውን የእምነት፣ የባህል እና የዘመናዊ ውበት የሰርግ በዓላችንን አብረውን እንዲያከብሩ በአክብሮት ጋብዘንዎታል።',
  },
  countdownLabel: {
    en: 'Countdown to the Ceremony',
    am: 'እስከ ሠርጉ ቀን የቀረው ጊዜ',
  },
  eventsTitle: {
    en: 'Celebration Schedule',
    am: 'የበዓሉ መርሐ ግብር',
  },
  eventsSubtitle: {
    en: 'Three days of ceremonies, blessings, and music',
    am: 'የሥርዓተ ተክሊል፣ የምልስ እና የደስታ ቀናት',
  },
  etiquetteTitle: {
    en: 'Cultural Etiquette Guide',
    am: 'የባህል ሥርዓት መመሪያ',
  },
  dressCodeTitle: {
    en: 'Attire & Color Palette',
    am: 'የአለባበስ ሥርዓት እና ቀለማት',
  },
  dressCodeSubtitle: {
    en: 'Modern Formal & Habesha Kemis',
    am: 'ዘመናዊ ፎርማል እና የሀገር ባህል ልብስ',
  },
  dressCodeNote: {
    en: 'Handwoven white cotton with gold or crimson tilet borders, as well as earth-toned evening attire, are warmly encouraged.',
    am: 'በወርቅ ወይም በቀይ ጥለት ያጌጠ የሐበሻ ቀሚስ ወይም በሞቅ ያሉ የተፈጥሮ ቀለማት የተዘጋጀ ዘመናዊ ልብስ እንዲለብሱ በደስታ እንጋብዛለን።',
  },
  rsvpTitle: {
    en: 'Interactive RSVP',
    am: 'የመገኘት ማረጋገጫ (RSVP)',
  },
  rsvpSubtitle: {
    en: 'Select the events you will attend, meal choices & preferred reminder channel',
    am: 'የሚገኙባቸውን መርሐ ግብሮች፣ የምግብ ምርጫ እና የማስታወሻ መንገድ ይምረጡ',
  },
  rsvpDeadline: {
    en: 'Kindly respond by Tahsas 25, 2020 E.C. / January 3, 2028',
    am: 'እባክዎ እስከ ታኅሣሥ 25፣ 2020 ዓ.ም. (January 3, 2028) ድረስ ምላሽ ይስጡ',
  },
  guestInfoTitle: {
    en: 'Guest Guide & Hospitality',
    am: 'የእንግዶች መመሪያ እና መረጃ',
  },
  guestInfoSubtitle: {
    en: 'Our story, travel blocks, localized gifts, and quick answers',
    am: 'ታሪካችን፣ የሆቴል መረጃ፣ የስጦታ አማራጮች እና ተደጋጋሚ ጥያቄዎች',
  },
  postWeddingTitle: {
    en: 'Memories & Post-Wedding Hub',
    am: 'ትዝታዎች እና የእንግዳ መዝገብ',
  },
  postWeddingSubtitle: {
    en: 'Share your wishes, preview the guest photo wall, and view thank-you cards',
    am: 'ምኞትዎን ያጋሩ፣ የጋራ ፎቶ አልበም እና የምስጋና ካርድ ይመልከቱ',
  },
  thankYouTitle: {
    en: 'AmeSegenalehu — Thank You',
    am: 'እጅግ እናመሰግናለን',
  },
  thankYouMessage: {
    en: 'Your presence, prayers, and laughter made our celebration unforgettable. Our full photo gallery link will be shared here after the wedding.',
    am: 'መገኘትዎ፣ ጸሎትዎ እና ደስታዎ በዓላችንን የማይረሳ አድርጎታል። ሙሉ የሰርግ ፎቶ አልበም ከበዓሉ በኋላ እዚህ ይጋራል።',
  },
  subEvents: [
    {
      id: 'telosh',
      title: { en: 'Telosh Blessing', am: 'የጥሎሽ ሥርዓት' },
      traditionTag: { en: 'Traditional Evening', am: 'ባህላዊ ሥርዓት' },
      dateIso: '2028-01-21T17:00:00+03:00',
      timeDisplay: { en: '5:00 PM EAT', am: 'ከምሽቱ 11:00 ሰዓት' },
      venueName: { en: 'Entoto Heritage Residence', am: 'እንጦጦ የባህል መኖሪያ' },
      address: { en: 'Entoto Foothills, Addis Ababa', am: 'እንጦጦ፣ አዲስ አበባ' },
      dressHint: { en: 'Habesha Kemis or Smart Traditional', am: 'የሀገር ባህል ልብስ' },
      etiquetteNote: {
        en: 'An intimate blessing where the groom’s family presents symbolic gifts to honor the bride. Arrive 20 minutes early for coffee and elders’ prayers.',
        am: 'የሙሽራው ቤተሰብ ለሙሽሪት ክብር የሚሰጥበት እና የሽማግሌዎች ምርቃት የሚከናወንበት ሥርዓት ነው። ለቡና እና ለምርቃት 20 ደቂቃ ቀደም ብለው ይገኙ።',
      },
    },
    {
      id: 'ceremony',
      title: { en: 'Teklil Church Ceremony', am: 'ሥርዓተ ተክሊል' },
      traditionTag: { en: 'Sacred Vows', am: 'የቤተክርስቲያን ሥርዓት' },
      dateIso: '2028-01-22T10:30:00+03:00',
      timeDisplay: { en: '10:30 AM EAT', am: 'ከረፋዱ 4:30 ሰዓት' },
      venueName: { en: 'Holy Trinity Courtyard Pavilion', am: 'ቅድስት ሥላሴ ካቴድራል አደባባይ' },
      address: { en: 'Arat Kilo, Addis Ababa', am: 'አራት ኪሎ፣ አዲስ አበባ' },
      dressHint: { en: 'White Netela / Formal Modest Attire', am: 'ነጭ ነጠላ እና ጨዋ ፎርማል አለባበስ' },
      etiquetteNote: {
        en: 'Guests are warmly invited to bring a white netela shawl and silence phones during the sacred crowning ceremony.',
        am: 'እንግዶች ነጭ ነጠላ ይዘው እንዲመጡ እና በሥርዓተ ተክሊል ወቅት ስልክዎን እንዲዘጉ በትህትና እንጠይቃለን።',
      },
    },
    {
      id: 'reception',
      title: { en: 'Grand Reception Banquet', am: 'ታላቅ የሰርግ ግብዣ' },
      traditionTag: { en: 'Dinner & Eskista', am: 'እራት እና እስክስታ' },
      dateIso: '2028-01-22T18:00:00+03:00',
      timeDisplay: { en: '6:00 PM EAT', am: 'ከምሽቱ 12:00 ሰዓት' },
      venueName: { en: 'Shemma Glass Pavilion', am: 'ሸማ ግላስ ፓቪሊዮን' },
      address: { en: 'Bole Medhanialem, Addis Ababa', am: 'ቦሌ መድኃኔዓለም፣ አዲስ አበባ' },
      dressHint: { en: 'Black-Tie / Modern Habesha Couture', am: 'ዘመናዊ ፎርማል ወይም ጥበብ ልብስ' },
      etiquetteNote: {
        en: 'Candlelit dinner followed by live azmari band, modern DJ sets, and joyful family dances into the night.',
        am: 'በሻማ ብርሃን የተዋበ እራት፣ የቀጥታ አዝማሪ እና ዘመናዊ ሙዚቃ እንዲሁም የቤተሰብ እስክስታ ይኖራል።',
      },
    },
    {
      id: 'melse',
      title: { en: 'Melse Celebration & Buna', am: 'የምልስ በዓል እና ቡና' },
      traditionTag: { en: 'Cultural Homecoming', am: 'ባህላዊ ምልስ' },
      dateIso: '2028-01-23T14:00:00+03:00',
      timeDisplay: { en: '2:00 PM EAT', am: 'ከቀኑ 8:00 ሰዓት' },
      venueName: { en: 'Old Airport Garden Villa', am: 'ኦልድ ኤርፖርት የአትክልት ቪላ' },
      address: { en: 'Old Airport, Addis Ababa', am: 'ኦልድ ኤርፖርት፣ አዲስ አበባ' },
      dressHint: { en: 'Relaxed Traditional Kaba / Tilet', am: 'ምቹ ባህላዊ ልብስ ወይም ካባ' },
      etiquetteNote: {
        en: 'A relaxed post-wedding gathering hosted by the bride’s family with fresh roasted Ethiopian coffee ceremony, dabo, and music.',
        am: 'በሙሽሪት ቤተሰብ የሚዘጋጅ የምልስ ግብዣ፤ ትኩስ የኢትዮጵያ ቡና ሥነ ሥርዓት፣ ዳቦ እና ሙዚቃ ይኖረዋል።',
      },
    },
  ],
  mealOptions: [
    { id: 'traditional', label: { en: 'Traditional Doro & Kitfo Tasting', am: 'ባህላዊ የዶሮ እና ክትፎ ምግብ' } },
    { id: 'fasting', label: { en: 'Ethiopian Fasting / Vegan Beyaynetu', am: 'የጾም በያይነቱ (Vegan)' } },
    { id: 'continental', label: { en: 'Grilled Beef Filet & Herb Jus', am: 'የተጠበሰ ስጋ (Continental)' } },
  ],
  dietaryTags: [
    { id: 'vegan', label: { en: 'Fasting / Vegan', am: 'የጾም / ቪጋን' } },
    { id: 'halal', label: { en: 'Halal', am: 'ሀላል' } },
    { id: 'gluten-free', label: { en: 'Gluten-Free', am: 'ግሉተን የሌለው' } },
    { id: 'nut-allergy', label: { en: 'Nut Allergy', am: 'የለውዝ አለርጂ' } },
  ],
  demoHouseholds: [
    {
      code: 'ABEBE',
      householdName: { en: 'Abebe Family', am: 'የአበበ ቤተሰብ' },
      maxGuests: 4,
      allowedEventIds: ['telosh', 'ceremony', 'reception', 'melse'],
    },
    {
      code: 'DIASPORA',
      householdName: { en: 'Dawit & Hannah (Guest)', am: 'ዳዊት እና ሃና (እንግዳ)' },
      maxGuests: 2,
      allowedEventIds: ['ceremony', 'reception', 'melse'],
    },
    {
      code: 'FRIENDS',
      householdName: { en: 'Sara Tesfaye', am: 'ሳራ ተስፋዬ' },
      maxGuests: 1,
      allowedEventIds: ['ceremony', 'reception'],
    },
  ],
  dressSwatches: [
    { name: { en: 'Shemma Ivory', am: 'የሸማ ነጭ' }, hex: '#f2eadc' },
    { name: { en: 'Addis Crimson', am: 'ቀይ ጥለት' }, hex: '#8f2d27' },
    { name: { en: 'Meskel Gold', am: 'የመስቀል ወርቅ' }, hex: '#c9972c' },
    { name: { en: 'Roasted Bunna', am: 'የቡና ጥቁር' }, hex: '#3d2b22' },
    { name: { en: 'Highland Sage', am: 'አረንጓዴ ሣር' }, hex: '#586e56' },
  ],
  story: [
    {
      year: '2022',
      title: { en: 'A Rainy Buna in Piassa', am: 'በዝናብ ቀን ፒያሳ' },
      description: {
        en: 'We shared one last table inside a tiny coffee roastery during a July downpour and talked until sunset.',
        am: 'በሐምሌ ዝናብ አንዲት ትንሽ ቡና ቤት ውስጥ አንድ ጠረጴዛ ተጋርተን እስከ ምሽት ድረስ ተጫወትን።',
      },
      image: '/demo/editorial/s1.jpg',
    },
    {
      year: '2025',
      title: { en: 'Two Cities, One Promise', am: 'ሁለት ከተሞች፣ አንድ ቃል' },
      description: {
        en: 'Between Addis Ababa and diaspora flights, every video call ended with counting down to the next homecoming.',
        am: 'በአዲስ አበባ እና በባህር ማዶ መካከል እያንዳንዱ ጥሪ ወደ ቀጣዩ መገናኘት የሚቆጥር ነበር።',
      },
      image: '/demo/classic/g1.jpg',
    },
    {
      year: '2027',
      title: { en: 'Home Together', am: 'ዘላለማዊ ቤት' },
      description: {
        en: 'Surrounded by meskel blooms and family blessings, we said yes to building a life rooted in faith and joy.',
        am: 'በአደይ አበባ እና በቤተሰብ ምርቃት መካከል፣ በእምነትና በደስታ የተሞላ ሕይወት ለመመሥረት ቃል ተጋባን።',
      },
      image: '/demo/heritage/hero.jpg',
    },
  ],
  weddingParty: [
    { name: { en: 'Mahlet Bekele', am: 'ማህሌት በቀለ' }, role: { en: 'Maid of Honor', am: 'ሚዜ (ሴት)' }, side: 'bride' },
    { name: { en: 'Eden Girma', am: 'ኤደን ግርማ' }, role: { en: 'Bridesmaid', am: 'የሙሽሪት ጓደኛ' }, side: 'bride' },
    { name: { en: 'Nahom Alemu', am: 'ናሆም አለሙ' }, role: { en: 'Best Man', am: 'አጃቢ ሚዜ' }, side: 'groom' },
    { name: { en: 'Yonas Tadesse', am: 'ዮናስ ታደሰ' }, role: { en: 'Groomsman', am: 'የሙሽራው ጓደኛ' }, side: 'groom' },
    { name: { en: 'Ato Kebede & W/ro Tigist', am: 'አቶ ከበደ እና ወ/ሮ ትግስት' }, role: { en: 'Family Hosts', am: 'አዘጋጅ ቤተሰቦች' }, side: 'host' },
  ],
  travelBlocks: [
    {
      name: { en: 'Skylight Heritage Hotel (Demo)', am: 'ስካይላይት ሆቴል (ማሳያ)' },
      category: { en: 'Room Block • Near Bole', am: 'የሆቴል ቅናሽ • ቦሌ' },
      distanceNote: { en: '10 mins from reception & airport', am: 'ከአየር ማረፊያና ከግብዣው 10 ደቂቃ' },
      promoCode: 'WED2028',
      deadline: { en: 'Book by Dec 15, 2027', am: 'እስከ ታኅሣሥ 6፣ 2020 ይያዙ' },
      priceNote: { en: '$145/night (or ETB equivalent)', am: 'በሌሊት $145 (ወይም በብር)' },
      tip: {
        en: 'Complimentary airport shuttle included for international guests arriving Friday.',
        am: 'ዓርብ ለሚገቡ የውጭ እንግዶች ነፃ የአየር ማረፊያ ትራንስፖርት አለ።',
      },
    },
    {
      name: { en: 'Arrival & Visa Checklist', am: 'የመድረሻ እና ቪዛ መረጃ' },
      category: { en: 'International Travelers', am: 'ከውጭ ለሚመጡ እንግዶች' },
      distanceNote: { en: 'Bole International Airport (ADD)', am: 'ቦሌ ዓለም አቀፍ አየር ማረፊያ' },
      priceNote: { en: 'e-Visa recommended 7+ days prior', am: 'ኢ-ቪዛ ከ7 ቀን በፊት ይመከራል' },
      tip: {
        en: 'January in Addis Ababa is sunny by day (22°C) and crisp in the evenings (10°C) — bring a light shawl or coat.',
        am: 'ጥር ወር በአዲስ አበባ ቀን ሞቃት (22°C) ምሽት ቀዝቃዛ (10°C) ስለሆነ ቀላል ሻል ወይም ካፖርት ይያዙ።',
      },
    },
  ],
  gifts: [
    {
      id: 'telebirr',
      region: 'local',
      label: { en: 'Telebirr (Demo)', am: 'ቴሌብር (ማሳያ)' },
      accountName: 'Bilen & Luel Demo',
      accountValue: '+251 90 000 0000',
      currency: 'ETB',
      note: { en: 'Instant local transfer', am: 'ፈጣን የሀገር ውስጥ ክፍያ' },
    },
    {
      id: 'cbe',
      region: 'local',
      label: { en: 'Commercial Bank (Demo)', am: 'የኢትዮጵያ ንግድ ባንክ (ማሳያ)' },
      accountName: 'Bilen & Luel Family',
      accountValue: '1000-0000-0000-0',
      currency: 'ETB',
      note: { en: 'Domestic bank transfer', am: 'በባንክ ማስተላለፊያ' },
    },
    {
      id: 'honeymoon',
      region: 'international',
      label: { en: 'Diaspora Honeymoon Fund (Demo)', am: 'የጫጉላ ፈንድ (ማሳያ)' },
      accountName: 'Bilen & Luel Global Fund',
      accountValue: 'DEMO-USD-0000-2028',
      currency: 'USD / EUR',
      note: { en: 'Card & international transfer placeholder', am: 'ለውጭ ሀገር እንግዶች ማሳያ' },
    },
    {
      id: 'registry',
      region: 'international',
      label: { en: 'Global Home Registry (Demo)', am: 'ዓለም አቀፍ የቤት ስጦታ (ማሳያ)' },
      accountName: 'Bilen & Luel Wish List',
      accountValue: 'CODE: BL-HOME-2028',
      currency: 'USD',
      note: { en: 'Swap with your preferred registry reference', am: 'የሚፈልጉትን የስጦታ ዝርዝር መረጃ ያስገቡ' },
    },
  ],
  faqs: [
    {
      id: 'kids',
      question: { en: 'Are children invited to all events?', am: 'ልጆች በሁሉም መርሐ ግብሮች ይጋበዛሉ?' },
      answer: {
        en: 'Children are warmly welcome at the Teklil Ceremony and Sunday Melse. Saturday evening reception is adults preferred.',
        am: 'ልጆች በሥርዓተ ተክሊል እና በእሁዱ የምልስ ግብዣ በደስታ ይጋበዛሉ። የቅዳሜ ምሽት ግብዣ ግን ለአዋቂዎች ይመከራል።',
      },
    },
    {
      id: 'photos',
      question: { en: 'Can we take photos during the ceremony?', am: 'በሥርዓቱ ወቅት ፎቶ ማንሳት ይቻላል?' },
      answer: {
        en: 'We kindly ask for an unplugged ceremony during the vows so everyone stays present. Please capture freely at the reception and Melse!',
        am: 'በቃል ኪዳን ሰዓት ሁሉም በመንፈስ እንዲሳተፍ ስልክ እንዲቀንሱ እንጠይቃለን። በግብዣው እና በምልስ ላይ ግን በነፃነት ያንሱ!',
      },
    },
    {
      id: 'parking',
      question: { en: 'Is parking and shuttle service available?', am: 'የመኪና ማቆሚያ እና ትራንስፖርት አለ?' },
      answer: {
        en: 'Yes, complimentary valet parking is available at the Pavilion, and a group shuttle departs the hotel block at 5:15 PM.',
        am: 'አዎ፣ በፓቪሊዮኑ ነፃ የመኪና ማቆሚያ አለ፤ እንዲሁም ከሆቴሉ ከምሽቱ 11:15 ላይ የጋራ አውቶቡስ ይነሳል።',
      },
    },
    {
      id: 'fasting',
      question: { en: 'Will fasting / vegan dishes be served?', am: 'የጾም ምግብ ይኖራል?' },
      answer: {
        en: 'Absolutely. Every event features dedicated Ethiopian fasting/vegan dishes prepared separately from meat stations.',
        am: 'በእርግጥ። በሁሉም መርሐ ግብሮች ለብቻው የተዘጋጀ ጣፋጭ የጾም በያይነቱ ይቀርባል።',
      },
    },
  ],
  initialWishes: [
    {
      id: 'w1',
      author: 'Tigist & Dawit',
      relation: { en: 'Family Friends • London', am: 'የቤተሰብ ወዳጆች • ለንደን' },
      message: {
        en: 'May your home always smell of warm buna, peace, and endless laughter. Counting down to Addis!',
        am: 'ቤታችሁ ሁልጊዜ በሰላም፣ በፍቅርና በሞቀ ቡና መዓዛ የተሞላ ይሁን። ወደ አዲስ አበባ ለመምጣት ጓጉተናል!',
      },
      timestampLabel: { en: '2 days ago', am: 'ከ2 ቀናት በፊት' },
    },
    {
      id: 'w2',
      author: 'Meron Kebede',
      relation: { en: 'Cousin • Addis Ababa', am: 'ዘመድ • አዲስ አበባ' },
      message: {
        en: 'So proud to see two wonderful families unite. May God bless every chapter ahead.',
        am: 'ሁለት ድንቅ ቤተሰቦች ሲዋሃዱ ማየት ያስደስታል። እግዚአብሔር ቀጣዩን ሕይወታችሁን ይባርክ።',
      },
      timestampLabel: { en: '5 days ago', am: 'ከ5 ቀናት በፊት' },
    },
  ],
};
// #endregion

// #region Client Package Builder Metadata (Tiered Base + Modular Add-Ons)
export const BUILDER_TIERS: BuilderTierConfig[] = [
  {
    id: 'essential',
    name: { en: 'Essential', am: 'መሠረታዊ' },
    badge: { en: 'Digital Card', am: 'ዲጂታል ካርድ' },
    bestFor: { en: 'Intimate & quick-turnaround weddings', am: 'ለአነስተኛ እና ፈጣን ዝግጅት' },
    summary: {
      en: 'Cover reveal, event schedule, map link, dress code, countdown & rich share preview.',
      am: 'የመክፈቻ ካርድ፣ መርሐ ግብር፣ ካርታ፣ የአለባበስ ሥርዓት እና ቆጣሪ።',
    },
  },
  {
    id: 'signature',
    name: { en: 'Signature', am: 'ሲግኔቸር' },
    badge: { en: 'Most Popular', am: 'ተመራጭ' },
    bestFor: { en: 'Full modern wedding experience', am: 'ለሙሉ ዘመናዊ ሰርግ' },
    summary: {
      en: 'Adds Smart RSVP, meal/dietary options, Our Story, gallery, FAQ, calendar sync & Dark/Light mode.',
      am: 'RSVP፣ የምግብ ምርጫ፣ ታሪካችን፣ ፎቶ ጋለሪ፣ FAQ እና ብርሃን/ጨለማ ገጽታ።',
    },
  },
  {
    id: 'premier',
    name: { en: 'Premier', am: 'ፕሪሚየር' },
    badge: { en: 'Multicultural', am: 'ባለብዙ ባህል' },
    bestFor: { en: 'Bilingual, diaspora & multi-day celebrations', am: 'ለሁለት ቋንቋ እና ለብዙ ቀን ድግስ' },
    summary: {
      en: 'Adds EN/AM localization, dual calendars, Telebirr/Diaspora gifts, travel blocks, locked RSVP & post-wedding hub.',
      am: 'እንግሊዝኛ/አማርኛ፣ ድርብ ካሌንደር፣ የሀገር ውስጥ/ውጭ ስጦታ እና የእንግዳ መዝገብ።',
    },
  },
];

export const BUILDER_SECTIONS: BuilderSectionOption[] = [
  {
    id: 'cover',
    label: { en: 'Animated Cover & Countdown', am: 'የመክፈቻ ገጽ እና ቆጣሪ' },
    description: { en: 'Interactive opening with live timer', am: 'ማራኪ መክፈቻ እና ቀጥታ ቆጣሪ' },
    includedIn: ['essential', 'signature', 'premier'],
  },
  {
    id: 'schedule',
    label: { en: 'Event Schedule & Maps', am: 'መርሐ ግብር እና ካርታ' },
    description: { en: 'Ceremony details with one-tap navigation', am: 'የሥርዓት ጊዜና ቀጥታ አቅጣጫ' },
    includedIn: ['essential', 'signature', 'premier'],
  },
  {
    id: 'dressCode',
    label: { en: 'Dress Code & Palette', am: 'የአለባበስ ሥርዓት እና ቀለማት' },
    description: { en: 'Visual swatches for guests', am: 'የቀለም ምሳሌዎች ለእንግዶች' },
    includedIn: ['essential', 'signature', 'premier'],
  },
  {
    id: 'rsvp',
    label: { en: 'Interactive RSVP & Meals', am: 'RSVP እና የምግብ ምርጫ' },
    description: { en: 'Dietary tags, fasting/vegan & song requests', am: 'የጾም/ምግብ ምርጫ እና መልዕክት' },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'story',
    label: { en: 'Our Story & Gallery', am: 'ታሪካችን እና ጋለሪ' },
    description: { en: 'Couple timeline and engagement photos', am: 'የፍቅር ታሪክ እና ፎቶዎች' },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'faq',
    label: { en: 'FAQ & Calendar Sync', am: 'ተደጋጋሚ ጥያቄ እና ካሌንደር' },
    description: { en: 'Quick answers plus Google/Apple .ics', am: 'ፈጣን መልሶች እና .ics ማውረድ' },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'etiquette',
    label: { en: 'Cultural Ceremony Guide', am: 'የባህል ሥርዓት መመሪያ' },
    description: { en: 'Explain Telosh, Teklil & Melse for guests', am: 'ጥሎሽ፣ ተክሊል እና ምልስ ማብራሪያ' },
    includedIn: ['premier'],
  },
  {
    id: 'gifts',
    label: { en: 'Localized Gift Options', am: 'የስጦታ እና ክፍያ አማራጮች' },
    description: { en: 'Telebirr/Bank (ETB) & Diaspora (USD/EUR)', am: 'ቴሌብር/ባንክ እና የውጭ ፈንድ' },
    includedIn: ['premier'],
  },
  {
    id: 'guestbook',
    label: { en: 'Post-Wedding Guestbook & Album', am: 'የእንግዳ መዝገብ እና አልበም' },
    description: { en: 'Wishes wall, photo hub & thank-you card', am: 'ምኞቶች፣ ፎቶዎች እና ምስጋና' },
    includedIn: ['premier'],
  },
];

export const BUILDER_ADDONS: BuilderAddonOption[] = [
  {
    id: 'music',
    label: { en: 'Background Music / Intro', am: 'የዳራ ሙዚቃ / ኢንትሮ' },
    description: { en: 'Optional gentle soundtrack toggle', am: 'ከተከፈተ በኋላ የሚጫወት ሙዚቃ' },
  },
  {
    id: 'lockedList',
    label: { en: 'Locked Guest List Codes', am: 'የተቆለፈ የእንግዶች ኮድ' },
    description: { en: 'Restrict RSVP to approved households', am: 'የተጋበዙ እንግዶች ብቻ እንዲመዘገቡ' },
  },
  {
    id: 'passcode',
    label: { en: 'Private Passcode Gate', am: 'የግል ሚስጥር ቁልፍ' },
    description: { en: 'Keep photos & details private (noindex)', am: 'ፎቶ እና መረጃን በግል ለመጠበቅ' },
  },
  {
    id: 'customDomain',
    label: { en: 'Branded Domain & QR Pack', am: 'የራስ ዶሜይን እና QR ኮድ' },
    description: { en: 'Printable matching QR for cards & tables', am: 'ለታተሙ ካርዶች የሚሆን QR ኮድ' },
  },
  {
    id: 'reminders',
    label: { en: 'Telegram / WhatsApp / SMS Nudges', am: 'ቴሌግራም / ዋትስአፕ ማስታወሻ' },
    description: { en: 'Bilingual RSVP reminder workflow', am: 'በሁለት ቋንቋ የሚላክ ማስታወሻ' },
  },
];
// #endregion
