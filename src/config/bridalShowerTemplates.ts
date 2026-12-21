import type {
  BuilderAddonOption,
  BuilderSectionOption,
  BuilderTierConfig,
  LocalizedText,
} from '../types/cultural';

// #region Bridal Shower  Content Types
export interface BridalEventItem {
  id: string;
  title: LocalizedText;
  timeDisplay: LocalizedText;
  venue: LocalizedText;
  note: LocalizedText;
}

export interface BridalDataPack {
  eyebrowLabel: LocalizedText;
  hostNote: LocalizedText;
  tagline: LocalizedText;
  heroMessage: LocalizedText;
  highlights: { title: LocalizedText; description: LocalizedText }[];
  events: BridalEventItem[];
  wishes: { id: string; author: string; message: LocalizedText }[];
  giftLabel: LocalizedText;
  giftAccountName: string;
  giftValue: string;
  dressHint: LocalizedText;
  advicePrompt: LocalizedText;
}

export interface BridalPremierExtra {
  traditionByEvent: Record<string, LocalizedText>;
  travelItems: { title: LocalizedText; detail: LocalizedText }[];
  giftMethods: {
    id: string;
    region: LocalizedText;
    label: LocalizedText;
    accountName: string;
    value: string;
  }[];
  faqs: { q: LocalizedText; a: LocalizedText }[];
  thankYouTitle: LocalizedText;
  thankYouMessage: LocalizedText;
}
// #endregion

// #region 6 Bilingual Bridal Shower  Data Packs
export const BS_CLASSIC_DATA: BridalDataPack = {
  eyebrowLabel: { en: 'Bridal Shower Celebration', am: 'ብራይዳል ሻወር' },
  hostNote: {
    en: 'Hosted with love by her sisters & closest friends.',
    am: 'በእህቶቿ እና በቅርብ ጓደኞቿ በፍቅር የተዘጋጀ።',
  },
  tagline: { en: 'Blush, Champagne & Laughter', am: 'ፍቅር፣ ደስታ እና የጓደኝነት ድግስ' },
  heroMessage: {
    en: 'Join us as we toast, laugh, and shower our bride-to-be with blessings before she walks down the aisle.',
    am: 'ሙሽሪታችንን በምርቃት፣ በሳቅ እና በፍቅር የምንሸኝበት ብራይዳል ሻወር በዓል ላይ አብራችሁን ተገኙ።',
  },
  highlights: [
    {
      title: { en: 'Welcome Toast', am: 'የእንኳን ደህና መጡ ቶስት' },
      description: {
        en: 'Chilled sparkling mocktails, roses, and Polaroid welcome shots.',
        am: 'ቀዝቃዛ መጠጦች፣ ጽጌረዳ እና የትዝታ ፎቶዎች።',
      },
    },
    {
      title: { en: 'Games & Stories', am: 'ጨዋታዎች እና ትዝታዎች' },
      description: {
        en: 'Fun trivia, advice cards, and heartfelt laughter with the bride.',
        am: 'አስደሳች ጨዋታዎች፣ የምክር ካርዶች እና የጋራ ሳቅ።',
      },
    },
    {
      title: { en: 'Gifts & Blessings', am: 'ስጦታ እና ምርቃት' },
      description: {
        en: 'Sharing sweet wishes and gifts to bless their new home.',
        am: 'ለአዲሱ ጎጆዋ መልካም ምኞት እና ስጦታ የምንሰጥበት።',
      },
    },
  ],
  events: [
    {
      id: 'bsc-brunch',
      title: { en: 'Garden Brunch & Toast', am: 'የአትክልት ብራንች እና ቶስት' },
      timeDisplay: { en: '11:00 AM EAT', am: 'ከረፋዱ 5:00 ሰዓት' },
      venue: { en: 'Rose Garden Conservatory, Bole', am: 'ሮዝ ጋርደን፣ ቦሌ' },
      note: { en: 'Welcome drinks, pastries & group photos', am: 'መጠጦች፣ ጣፋጮች እና የጋራ ፎቶ' },
    },
    {
      id: 'bsc-games',
      title: { en: 'Shower Games & Gift Opening', am: 'ጨዋታዎች እና ስጦታ' },
      timeDisplay: { en: '1:30 PM EAT', am: 'ከቀኑ 7:30 ሰዓት' },
      venue: { en: 'Champagne Terrace', am: 'ሻምፔን ቴራስ' },
      note: { en: 'Write your best marriage advice card!', am: 'ለሙሽሪት የፍቅር ምክር ይጻፉ!' },
    },
  ],
  wishes: [
    {
      id: 'bsw1',
      author: 'Bethlehem & Friends',
      message: {
        en: 'Cannot wait to celebrate your love story and dance all afternoon!',
        am: 'ፍቅርሽን ለማክበር እና ከሰዓት በኋላ አብረን ለመደሰት በጉጉት እንጠብቃለን!',
      },
    },
  ],
  giftLabel: { en: 'Telebirr Bridal Gift (Demo)', am: 'ቴሌብር ስጦታ (ማሳያ)' },
  giftAccountName: 'Selamawit Girma (Demo)',
  giftValue: '+251 91 111 2027',
  dressHint: { en: 'Blush Rose, Ivory & Champagne Gold', am: 'ሮዝ፣ አይቮሪ እና ሻምፔን ወርቅ' },
  advicePrompt: { en: 'Share one piece of advice for the bride...', am: 'ለሙሽሪት አንድ ጣፋጭ ምክር ያጋሩ...' },
};

export const BS_EDITORIAL_DATA: BridalDataPack = {
  eyebrowLabel: { en: 'Bridal Brunch Edition', am: 'የብራይዳል ብራንች እትም' },
  hostNote: {
    en: 'Curated by the Bridesmaids Club.',
    am: 'በሚዜዎች እና በቅርብ ጓደኞች የተዘጋጀ።',
  },
  tagline: { en: 'Linen, Sage & Morning Coffee', am: 'ሊነን፣ አረንጓዴ እና የጠዋት ቡና' },
  heroMessage: {
    en: 'Slow sunlit mornings, fresh eucalyptus, and a modern table set to celebrate our favorite bride-to-be.',
    am: 'በፀሐይ ብርሃን፣ በሚያምር ድባብ እና በሙቅ ቡና ተወዳጇን ሙሽሪታችንን አብረን እናክብር።',
  },
  highlights: [
    {
      title: { en: 'Espresso Bar', am: 'የቡና እና ብራንች' },
      description: {
        en: 'Artisan lattes, sourdough grazing boards & fresh berries.',
        am: 'ልዩ ቡና፣ ዳቦ እና ትኩስ ፍራፍሬዎች።',
      },
    },
    {
      title: { en: 'Floral Station', am: 'የአበባ ዝግጅት' },
      description: {
        en: 'Build a mini eucalyptus & rose bouquet to take home.',
        am: 'አነስ ያለ የአበባ እቅፍ አብራችሁ ሥሩ።',
      },
    },
    {
      title: { en: 'Letters to the Bride', am: 'ለሙሽሪት ደብዳቤ' },
      description: {
        en: 'Sign the keepsake linen book with your warmest memories.',
        am: 'በትዝታ መዝገቡ ላይ ጣፋጭ መልዕክት ይተዉ።',
      },
    },
  ],
  events: [
    {
      id: 'bse-table',
      title: { en: 'Linen Brunch Table', am: 'የሊነን ብራንች' },
      timeDisplay: { en: '10:30 AM EAT', am: 'ከረፋዱ 4:30 ሰዓት' },
      venue: { en: 'Sage Atelier Café, Kazanchis', am: 'ሴጅ አቴሊየር፣ ካዛንቺስ' },
      note: { en: 'Seated brunch & welcome iced drinks', am: 'ምግብ እና ቀዝቃዛ መጠጦች' },
    },
    {
      id: 'bse-flowers',
      title: { en: 'Bouquet Bar & Wishes', am: 'አበባ እና ምኞት' },
      timeDisplay: { en: '1:00 PM EAT', am: 'ከቀኑ 7:00 ሰዓት' },
      venue: { en: 'Courtyard Glasshouse', am: 'ኮርትያርድ ግላስሃውስ' },
      note: { en: 'Music, cake & heartfelt toasts', am: 'ሙዚቃ፣ ኬክ እና ቶስት' },
    },
  ],
  wishes: [
    {
      id: 'bsew1',
      author: 'Saron & Miriam',
      message: {
        en: 'So chic, so joyful — just like you Hanna! Cheers to forever.',
        am: 'እንደ አንቺ ሁልጊዜ ውብ እና ደስተኛ! ለዘላለማዊ ፍቅርሽ መልካም ምኞት።',
      },
    },
  ],
  giftLabel: { en: 'Bridal Shower Fund (Demo)', am: 'የስጦታ ድጋፍ (ማሳያ)' },
  giftAccountName: 'Hanna Yohannes (Demo)',
  giftValue: '1000-0000-3030-1',
  dressHint: { en: 'Sage Green, Cream Linen & Gold', am: 'አረንጓዴ፣ ክሬም ሊነን እና ወርቅ' },
  advicePrompt: { en: 'Date-night idea or note for Hanna...', am: 'ለሐና የፍቅር ምክር ወይም መልዕክት...' },
};

export const BS_HABESHA_DATA: BridalDataPack = {
  eyebrowLabel: { en: 'ብራይዳል ሻወር • Traditional Shower', am: 'ብራይዳል ሻወር' },
  hostNote: {
    en: 'Warmly hosted by sisters, aunts & the bride’s circle.',
    am: 'በእህቶች፣ በአክስቶች እና በጓደኞቿ በክብር የተዘጋጀ።',
  },
  tagline: { en: 'Shemma, Roses, Buna & Song', am: 'ሸማ፣ ጽጌረዳ፣ ቡና እና ጨዋታ' },
  heroMessage: {
    en: 'As the traditional bird song blesses the bride-to-be, come gather with coffee, singing, advice, and sisterhood before the wedding day.',
    am: 'ሙሽሪታችንን በባህላዊው ብራይዳል ሻወር ጨዋታ፣ በቡና፣ በምርቃት እና በእህትማማችነት ፍቅር እንድንሸኝ በደስታ ጋብዘንዎታል።',
  },
  highlights: [
    {
      title: { en: 'Buna & Kolo Welcome', am: 'ቡና እና ቆሎ' },
      description: {
        en: 'Traditional jebena coffee ceremony with popcorn, kolo & sweet incense.',
        am: 'በጀበና ቡና፣ ፈንዲሻ፣ ቆሎ እና እጣን ሞቅ ያለ አቀባበል።',
      },
    },
    {
      title: { en: 'ብራይዳል ሻወር Song & Dance', am: 'ብራይዳል ሻወር ጨዋታ' },
      description: {
        en: 'Heartfelt songs, clapping rhythms, eskista, and elders’ blessings.',
        am: 'ባህላዊ ዘፈኖች፣ እስክስታ እና የታላላቆች ምርቃት።',
      },
    },
    {
      title: { en: 'Mesob Gift Blessing', am: 'የመሶብ ስጦታ እና ምርቃት' },
      description: {
        en: 'Presenting household treasures and blessings for a joyful home.',
        am: 'ለአዲሱ ቤቷ በረከት እና ስጦታ የሚበረከትበት ሥርዓት።',
      },
    },
  ],
  events: [
    {
      id: 'bsh-buna',
      title: { en: 'Buna & Sisters’ Gathering', am: 'የቡና እና እህቶች ቆይታ' },
      timeDisplay: { en: '1:00 PM EAT', am: 'ከቀኑ 7:00 ሰዓት' },
      venue: { en: 'Tadesse Family Garden, Old Airport', am: 'ታደሰ ቤተሰብ ግቢ፣ ኦልድ ኤርፖርት' },
      note: { en: 'Habesha Kemis with rose/gold tibeb encouraged', am: 'የሐበሻ ቀሚስ በወርቅ ወይም ቀይ ጥለት' },
    },
    {
      id: 'bsh-song',
      title: { en: 'ብራይዳል ሻወር Celebration & Feast', am: 'ብራይዳል ሻወር ጨዋታ እና ግብዣ' },
      timeDisplay: { en: '3:30 PM EAT', am: 'ከቀኑ 9:30 ሰዓት' },
      venue: { en: 'Decorated Courtyard Tent', am: 'የአደባባይ ድንኳን' },
      note: { en: 'Traditional songs, doro/fasting buffet & cake', am: 'ባህላዊ ጨዋታ፣ እራት እና ኬክ' },
    },
  ],
  wishes: [
    {
      id: 'bshw1',
      author: 'Tigist & Sisters',
      message: {
        en: 'May your home be filled with peace, coffee, laughter, and endless blessings!',
        am: 'ጎጆሽ በሰላም፣ በበረከት፣ በሳቅ እና በዘላለማዊ ፍቅር ይሞላ!',
      },
    },
  ],
  giftLabel: { en: 'Telebirr Gift Blessing (Demo)', am: 'ቴሌብር ስጦታ (ማሳያ)' },
  giftAccountName: 'Tsedenia Tadesse (Demo)',
  giftValue: '+251 93 222 2027',
  dressHint: { en: 'White Habesha Kemis, Crimson Rose & Gold', am: 'ነጭ የሐበሻ ቀሚስ፣ ቀይ ሮዝ እና ወርቅ' },
  advicePrompt: { en: 'Leave a blessing or song request...', am: 'ምርቃት ወይም የጨዋታ/ዘፈን ጥያቄ ይተዉ...' },
};

export const BS_ESSENTIAL_DATA: BridalDataPack = {
  eyebrowLabel: { en: 'Essential Bridal Tea Card', am: 'ቀላል የሻይ ግብዣ ካርድ' },
  hostNote: {
    en: 'An intimate afternoon tea for Eyerusalem.',
    am: 'ለኢየሩሳሌም የተዘጋጀ ጣፋጭ የሻይ ቆይታ።',
  },
  tagline: { en: 'Lavender, Tea & Sweet Wishes', am: 'ላቬንደር፣ ሻይ እና መልካም ምኞት' },
  heroMessage: {
    en: 'Save the afternoon for tea, sweet pastries, and celebrating our bride-to-be in bloom.',
    am: 'ቀኑን ይያዙ! ለኢየሩሳሌም በተዘጋጀው የሻይ፣ የጣፋጭ እና የደስታ ቆይታ ላይ አብራችሁን ተገኙ።',
  },
  highlights: [
    {
      title: { en: 'Afternoon Tea', am: 'የከሰዓት ሻይ' },
      description: {
        en: 'Warm tea blends, scones, and floral pastries.',
        am: 'ጣፋጭ ሻይ እና ብስኩቶች።',
      },
    },
  ],
  events: [
    {
      id: 'bses-tea',
      title: { en: 'Garden Tea Party', am: 'የአትክልት ሻይ ግብዣ' },
      timeDisplay: { en: '2:00 PM EAT', am: 'ከቀኑ 8:00 ሰዓት' },
      venue: { en: 'Lavender Courtyard Café, Bole', am: 'ላቬንደር ካፌ፣ ቦሌ' },
      note: { en: 'Tea, cakes & Polaroid corner', am: 'ሻይ፣ ኬክ እና ፎቶ' },
    },
    {
      id: 'bses-toast',
      title: { en: 'Bride’s Blessing Circle', am: 'የምርቃት ጊዜ' },
      timeDisplay: { en: '4:00 PM EAT', am: 'ከቀኑ 10:00 ሰዓት' },
      venue: { en: 'Main Gazebo', am: 'ዋና ጋዜቦ' },
      note: { en: 'Share wishes & photos', am: 'ምኞት እና ፎቶ ማጋራት' },
    },
  ],
  wishes: [],
  giftLabel: { en: 'Telebirr (Optional)', am: 'ቴሌብር (አማራጭ)' },
  giftAccountName: 'Eyerusalem Abebe (Demo)',
  giftValue: '+251 94 333 2027',
  dressHint: { en: 'Soft Lavender, White or Bronze', am: 'ላቬንደር፣ ነጭ ወይም ብሮንዝ' },
  advicePrompt: { en: 'Warm wish for Eyerusalem...', am: 'ለኢየሩሳሌም መልካም ምኞት...' },
};

export const BS_PREMIER_DATA: BridalDataPack = {
  eyebrowLabel: { en: 'Premier • ብራይዳል ሻወር Full Suite', am: 'ፕሪሚየር • ብራይዳል ሻወር ሙሉ ጥቅል' },
  hostNote: {
    en: 'Presented lovingly by Rahel’s sisters, family & bridal squad.',
    am: 'በራሄል እህቶች፣ ቤተሰቦች እና ሚዜዎች በፍቅር የተዘጋጀ።',
  },
  tagline: { en: 'Twilight Roses, Sisterhood & Tradition', am: 'የምሽት ጽጌረዳ፣ እህትማማችነት እና ባህል' },
  heroMessage: {
    en: 'A two-part celebration blending modern candlelit elegance with beloved Ethiopian ብራይዳል ሻወር blessings, songs, games, and shared memories.',
    am: 'ዘመናዊ የምሽት ውበትን እና የኢትዮጵያን ባህላዊ ብራይዳል ሻወር፣ ጨዋታ እና ቡና ያዋሐደ ሙሉ የብራይዳል ሻወር በዓል።',
  },
  highlights: [
    {
      title: { en: 'Candlelit Dinner', am: 'የሻማ እራት' },
      description: {
        en: 'Full tasting menu, mocktails & fairy-lit floral arches.',
        am: 'ልዩ ምግብ፣ መጠጥ እና በአበባ ያጌጠ ድባብ።',
      },
    },
    {
      title: { en: 'ብራይዳል ሻወር Traditions', am: 'ብራይዳል ሻወር ባህል' },
      description: {
        en: 'Traditional coffee, songs, clapping games & heartfelt advice.',
        am: 'ባህላዊ ቡና፣ ጨዋታ እና ጣፋጭ ምክሮች።',
      },
    },
    {
      title: { en: 'Shared Photo Wall', am: 'የጋራ ፎቶ ግድግዳ' },
      description: {
        en: 'Printable QR pass for guests to upload candid celebration snaps.',
        am: 'እንግዶች ፎቶዎችን እንዲጭኑ የሚያስችል QR ካርድ።',
      },
    },
  ],
  events: [
    {
      id: 'bsp-welcome',
      title: { en: 'Welcome Buna & Portraits', am: 'የእንኳን ደህና መጡ ቡና እና ፎቶ' },
      timeDisplay: { en: '3:00 PM EAT', am: 'ከቀኑ 9:00 ሰዓት' },
      venue: { en: 'Terracotta Garden Villa, Bole', am: 'ቴራኮታ ጋርደን ቪላ፣ ቦሌ' },
      note: { en: 'Floral arch photos & iced welcome drinks', am: 'የአበባ ፎቶ እና መጠጥ' },
    },
    {
      id: 'bsp-aterwef',
      title: { en: 'ብራይዳል ሻወር & Games', am: 'ብራይዳል ሻወር ጨዋታ እና ስጦታ' },
      timeDisplay: { en: '4:30 PM EAT', am: 'ከቀኑ 10:30 ሰዓት' },
      venue: { en: 'Lantern Courtyard', am: 'ላንተርን ኮርትያርድ' },
      note: { en: 'Songs, advice cards & gift blessings', am: 'ጨዋታ፣ የምክር ካርድ እና ስጦታ' },
    },
    {
      id: 'bsp-dinner',
      title: { en: 'Twilight Toast & Dinner', am: 'የምሽት እራት እና ቶስት' },
      timeDisplay: { en: '6:30 PM EAT', am: 'ከምሽቱ 12:30 ሰዓት' },
      venue: { en: 'Candlelight Pavilion', am: 'ካንድልላይት ፓቪሊዮን' },
      note: { en: 'Dinner, cake cutting & live acoustic music', am: 'እራት፣ ኬክ እና ሙዚቃ' },
    },
  ],
  wishes: [
    {
      id: 'bspw1',
      author: 'Sisters & Maid of Honor',
      message: {
        en: 'From childhood braids to bridal bliss — we love you beyond words Rahel!',
        am: 'ከልጅነት እስከ ዛሬው ታላቅ ቀን — ከቃላት በላይ እንወድሻለን ራሄል!',
      },
    },
    {
      id: 'bspw2',
      author: 'Liya (Washington, D.C.)',
      message: {
        en: 'Joining live with my tea in hand! Wishing you a lifetime of warmth and laughter.',
        am: 'ከሩቅ በቀጥታ ስርጭቱ አብሬያችሁ ነኝ! የሰላም እና የፍቅር ሕይወት እመኝልሻለሁ።',
      },
    },
  ],
  giftLabel: { en: 'Telebirr Gift (Demo)', am: 'ቴሌብር ስጦታ (ማሳያ)' },
  giftAccountName: 'Rahel Mulugeta (Demo)',
  giftValue: '+251 95 444 2027',
  dressHint: { en: 'Dusty Terracotta, Blush, Gold or Habesha Kemis', am: 'ቴራኮታ፣ ሮዝ፣ ወርቅ ወይም የሐበሻ ቀሚስ' },
  advicePrompt: { en: 'Write a marriage wish or song request...', am: 'ምርቃት ወይም የዘፈን ጥያቄ ይጻፉ...' },
};

export const BS_PREMIER_EXTRA: BridalPremierExtra = {
  traditionByEvent: {
    'bsp-welcome': {
      en: 'Arrive 15 minutes early for group portraits beneath the floral arch before the coffee ceremony begins.',
      am: 'የቡና ሥነ-ሥርዓቱ ከመጀመሩ በፊት ለቡድን ፎቶ 15 ደቂቃ ቀደም ብለው ይገኙ።',
    },
    'bsp-aterwef': {
      en: 'In Ethiopian tradition, ብራይዳል ሻወር gathers women close to the bride to offer songs, humor, marriage wisdom, and heartfelt blessings.',
      am: 'በባህላችን ብራይዳል ሻወር እህቶች እና ወዳጆች ተሰብስበው ሙሽሪትን በጨዋታ፣ በምክር እና በምርቃት የሚሸኙበት ልዩ ጊዜ ነው።',
    },
    'bsp-dinner': {
      en: 'Fasting, halal, and standard dishes are available. Please note your preference inside the RSVP below.',
      am: 'የጾም፣ የሐላል እና መደበኛ ምግቦች ተዘጋጅተዋል። እባክዎ ምርጫዎን በRSVP ላይ ያመልክቱ።',
    },
  },
  travelItems: [
    {
      title: { en: 'Villa Parking & Ride Share', am: 'የመኪና ማቆሚያ እና ትራንስፖርት' },
      detail: {
        en: 'Valet and street parking available outside Terracotta Garden Villa (Bole Ring Road).',
        am: 'በቴራኮታ ጋርደን ቪላ በር ላይ ምቹ የመኪና ማቆሚያ አለ።',
      },
    },
    {
      title: { en: 'Out-of-Town & Livestream', am: 'ከውጭ ለሚሳተፉ እንግዶች' },
      detail: {
        en: 'Select “Livestream” inside RSVP to receive the private celebration link before 3:00 PM EAT.',
        am: 'ከውጭ ሆነው ለመከታተል በRSVP ላይ “በቀጥታ ስርጭት” የሚለውን ይምረጡ።',
      },
    },
  ],
  giftMethods: [
    {
      id: 'telebirr',
      region: { en: 'Ethiopia', am: 'ኢትዮጵያ' },
      label: { en: 'Telebirr Mobile Money', am: 'ቴሌብር' },
      accountName: 'Rahel Mulugeta (Demo)',
      value: '+251 95 444 2027',
    },
    {
      id: 'cbe',
      region: { en: 'Ethiopia', am: 'ኢትዮጵያ' },
      label: { en: 'Commercial Bank (CBE)', am: 'የኢትዮጵያ ንግድ ባንክ' },
      accountName: 'Rahel Mulugeta (Demo)',
      value: '1000-0000-2027-4',
    },
    {
      id: 'registry',
      region: { en: 'Gift Registry', am: 'የስጦታ ዝርዝር' },
      label: { en: 'Home & Linen Wish List (Demo)', am: 'የቤት ዕቃዎች ዝርዝር' },
      accountName: 'Shared with host on Telegram',
      value: 'Kitchen • Linen • Spa',
    },
  ],
  faqs: [
    {
      q: { en: 'Is this a women-only celebration?', am: 'ዝግጅቱ ለሴቶች ብቻ ነው?' },
      a: {
        en: 'Yes — the bridal shower gathering is traditionally an intimate celebration for sisters, female relatives, and close girlfriends.',
        am: 'አዎ — ብራይዳል ሻወር በባህሉ ለእህቶች፣ ዘመዶች እና የቅርብ ሴት ጓደኞች የተዘጋጀ ቆይታ ነው።',
      },
    },
    {
      q: { en: 'Should I wear Habesha Kemis or a cocktail dress?', am: 'የሐበሻ ቀሚስ ወይስ ዘመናዊ ልብስ ልልበስ?' },
      a: {
        en: 'Either is warmly welcomed! Dusty terracotta, blush rose, cream, or antique gold look beautiful in photos.',
        am: 'ሁለቱም በደስታ ይበረታታሉ! ቴራኮታ፣ ሮዝ፣ ክሬም ወይም ወርቅ ቀለማት በፎቶ እጅግ ያምራሉ።',
      },
    },
    {
      q: { en: 'Where do I upload photos from the party?', am: 'ፎቶዎችን የት መጨመር እችላለሁ?' },
      a: {
        en: 'Scan the printable QR card below to share candid shots straight into Rahel’s keepsake album.',
        am: 'ከታች ያለውን የQR ኮድ በመቃኘት ፎቶዎችን በቀጥታ በጋራ አልበም ላይ መጨመር ይችላሉ።',
      },
    },
  ],
  thankYouTitle: { en: 'AmeSegenalehu — Thank You Sisters', am: 'እጅግ እናመሰግናለን እህቶች' },
  thankYouMessage: {
    en: 'Your laughter, songs, prayers, and presence made this afternoon truly unforgettable. We cannot wait to celebrate the wedding day together!',
    am: 'ሳቃችሁ፣ ጨዋታችሁ፣ ምርቃታችሁ እና መገኘታችሁ ይህን ቀን የማይረሳ አድርጎታል። በሰርጉ ቀንም አብረን ለማክበር እንጓጓለን!',
  },
};

export const BS_BUILDER_DATA: BridalDataPack = {
  eyebrowLabel: { en: 'Bridal Shower Builder', am: 'ብራይዳል ሻወር ጥቅል መምረጫ' },
  hostNote: {
    en: 'Customize your bridal shower or ብራይዳል ሻወር suite live.',
    am: 'የብራይዳል ሻወር ወይም ብራይዳል ሻወር ግብዣዎን በቀጥታ ይምረጡ።',
  },
  tagline: { en: 'Marigold, Daisies & Warm Cocoa', am: 'አደይ፣ ሙቀት እና ደስታ' },
  heroMessage: {
    en: 'Toggle Essential, Signature, or Premier below to watch this live bridal shower invitation adapt instantly — then send your choice on Telegram.',
    am: 'መሠረታዊ፣ ሲግኔቸር ወይም ፕሪሚየርን በመምረጥ ካርዱ እንዴት እንደሚቀየር በቀጥታ ይመልከቱ።',
  },
  highlights: [
    {
      title: { en: 'Bridal Brunch', am: 'ብራይዳል ብራንች' },
      description: {
        en: 'Sunlit table with daisies, coffee & sweet pastries.',
        am: 'በፀሐይ ብርሃን፣ አበባ እና ቡና የደመቀ ድባብ።',
      },
    },
    {
      title: { en: 'Advice & Song Game', am: 'የምክር እና ዘፈን ጨዋታ' },
      description: {
        en: 'Interactive guest prompts for wishes and playlist songs.',
        am: 'የእንግዶች መልካም ምኞት እና የዘፈን ምርጫ።',
      },
    },
    {
      title: { en: 'Photo Keepsake', am: 'የፎቶ አልበም' },
      description: {
        en: 'Shared guest album and printable QR table card.',
        am: 'የጋራ ፎቶ አልበም እና የሚታተም QR ካርድ።',
      },
    },
  ],
  events: [
    {
      id: 'bsb-gathering',
      title: { en: 'Bridal Shower & Buna', am: 'ብራይዳል ሻወር እና ቡና' },
      timeDisplay: { en: '2:00 PM EAT', am: 'ከቀኑ 8:00 ሰዓት' },
      venue: { en: 'Golden Terrace Lounge, Addis Ababa', am: 'ጎልደን ቴራስ፣ አዲስ አበባ' },
      note: { en: 'Brunch, songs & gift blessing', am: 'ብራንች፣ ጨዋታ እና ስጦታ' },
    },
  ],
  wishes: [
    {
      id: 'bsbw1',
      author: 'Bridal Squad',
      message: {
        en: 'So excited to celebrate Birtukan in full marigold sunshine!',
        am: 'ብርቱካንን በደማቅ ደስታ እና በአበባ ለማክበር ጓጉተናል!',
      },
    },
  ],
  giftLabel: { en: 'Telebirr Gift (Demo)', am: 'ቴሌብር ስጦታ (ማሳያ)' },
  giftAccountName: 'Birtukan Teshome (Demo)',
  giftValue: '+251 96 555 2027',
  dressHint: { en: 'Honey Marigold, Cream & Warm Cocoa', am: 'ቢጫ፣ ክሬም እና ቡናማ' },
  advicePrompt: { en: 'Share advice or a song for Birtukan...', am: 'ለብርቱካን ምክር ወይም ዘፈን ይጠቁሙ...' },
};

export const BS_BUILDER_TIERS: BuilderTierConfig[] = [
  {
    id: 'essential',
    name: { en: 'Essential', am: 'መሠረታዊ' },
    badge: { en: 'Digital Card', am: 'ዲጂታል ካርድ' },
    bestFor: {
      en: 'Simple tea party or quick Telegram/WhatsApp invites',
      am: 'ቀላል የሻይ ቆይታ ወይም ፈጣን የቴሌግራም/ዋትስአፕ ጥሪ',
    },
    summary: {
      en: 'Custom reveal animation, countdown, schedule, map, dress hint & calendar sync.',
      am: 'የመክፈቻ አኒሜሽን፣ ቆጣሪ፣ መርሐ ግብር፣ ካርታ፣ አለባበስ እና ካሌንደር።',
    },
  },
  {
    id: 'signature',
    name: { en: 'Signature', am: 'ሲግኔቸር' },
    badge: { en: 'Most Popular', am: 'ተወዳጅ' },
    bestFor: {
      en: 'Bridal showers with games, RSVP, wishes & gift details',
      am: 'ጨዋታ፣ RSVP፣ ምኞት እና ስጦታ ያላቸው ብራይዳል ሻወር ዝግጅቶች',
    },
    summary: {
      en: 'Essential plus RSVP, advice/song requests, wishes wall, Telebirr gift card & Dark/Light mode.',
      am: 'መሠረታዊ + RSVP፣ ምክር/ዘፈን፣ ምኞት ግድግዳ፣ ስጦታ እና ብርሃን/ጨለማ።',
    },
  },
  {
    id: 'premier',
    name: { en: 'Premier', am: 'ፕሪሚየር' },
    badge: { en: 'Full Suite', am: 'ሙሉ ጥቅል' },
    bestFor: {
      en: 'Full bilingual ብራይዳል ሻወር with diaspora guests & photo wall',
      am: 'ባለሁለት ቋንቋ፣ ከውጭ እንግዶች እና ፎቶ አልበም ላላቸው',
    },
    summary: {
      en: 'Signature plus sub-event RSVP, privacy lock, travel/FAQ, dual calendar & QR album card.',
      am: 'ሲግኔቸር + ግላዊ ቁልፍ፣ ጉዞ/ጥያቄዎች፣ ድርብ ካሌንደር እና QR አልበም።',
    },
  },
];

export const BS_BUILDER_SECTIONS: BuilderSectionOption[] = [
  {
    id: 'schedule',
    label: { en: 'Schedule & Venue Map', am: 'መርሐ ግብር እና ካርታ' },
    description: {
      en: 'Brunch/buna times and Google Maps pin',
      am: 'ሰዓት እና የGoogle ካርታ አቅጣጫ',
    },
    includedIn: ['essential', 'signature', 'premier'],
  },
  {
    id: 'dressCode',
    label: { en: 'Dress Code Palette', am: 'የአለባበስ ምክር' },
    description: {
      en: 'Color theme or Habesha Kemis guidelines',
      am: 'የቀለማት እና የአለባበስ መመሪያ',
    },
    includedIn: ['essential', 'signature', 'premier'],
  },
  {
    id: 'highlights',
    label: { en: 'Party Highlights', am: 'የዝግጅቱ ድምቀቶች' },
    description: {
      en: 'Buna ceremony, floral bar, games & toasts',
      am: 'ቡና፣ ጨዋታ፣ አበባ እና ቶስት',
    },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'rsvp',
    label: { en: 'RSVP, Advice & Songs', am: 'RSVP፣ ምክር እና ዘፈን' },
    description: {
      en: 'Headcount, marriage advice & playlist prompts',
      am: 'የእንግዳ ቆጠራ፣ ምክር እና የዘፈን ጥያቄ',
    },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'gifts',
    label: { en: 'Gift & Registry Card', am: 'ስጦታ እና ቴሌብር' },
    description: {
      en: 'One-tap copy Telebirr/bank or wish list',
      am: 'ቴሌብር፣ ባንክ ወይም የስጦታ ዝርዝር',
    },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'qrAlbum',
    label: { en: 'Photo Album & QR Card', am: 'ፎቶ አልበም እና QR' },
    description: {
      en: 'Shared guest album QR table insert',
      am: 'የጋራ ፎቶ አልበም QR ካርድ',
    },
    includedIn: ['premier'],
  },
];

export const BS_BUILDER_ADDONS: BuilderAddonOption[] = [
  {
    id: 'bilingual',
    label: { en: 'Extra Language (EN + አማ)', am: 'ተጨማሪ ቋንቋ (EN + አማ)' },
    description: { en: 'Instant EN / አማ toggle across the invite.', am: 'ሙሉ በሙሉ EN / አማ መቀየሪያ።' },
  },
  {
    id: 'music',
    label: { en: 'Background Music Intro', am: 'የሙዚቃ መክፈቻ' },
    description: { en: 'Gentle music when guests unveil the card.', am: 'ሲከፈት የሚሰማ ለስላሳ ሙዚቃ።' },
  },
  {
    id: 'privacy',
    label: { en: 'Private Link / Passcode', am: 'የግል ይለፍ ቃል' },
    description: { en: 'Keep the ladies-only party private.', am: 'ለተጋበዙ እህቶች ብቻ የተጠበቀ።' },
  },
  {
    id: 'qr',
    label: { en: 'Printable Table QR Card', am: 'የሚታተም QR ካርድ' },
    description: { en: 'Print-ready QR for brunch tables.', am: 'በጠረጴዛ ላይ የሚቀመጥ QR።' },
  },
  {
    id: 'reminders',
    label: { en: 'Telegram/WhatsApp Nudges', am: 'የቴሌግራም/ዋትስአፕ ማስታወሻ' },
    description: { en: 'Friendly countdown reminders to guests.', am: 'ለእንግዶች የሚላክ የቀን ማስታወሻ።' },
  },
];
// #endregion
