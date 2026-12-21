import type {
  BuilderAddonOption,
  BuilderSectionOption,
  BuilderTierConfig,
  LocalizedText,
} from '../types/cultural';

// #region Graduation Template Content Types
export interface GradMilestone {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GradEventItem {
  id: string;
  title: LocalizedText;
  timeDisplay: LocalizedText;
  venue: LocalizedText;
  note: LocalizedText;
}

export interface GradDataPack {
  classLabel: LocalizedText;
  degree: LocalizedText;
  university: LocalizedText;
  honorsTag: LocalizedText;
  heroMessage: LocalizedText;
  honoredHosts: LocalizedText;
  milestones: GradMilestone[];
  events: GradEventItem[];
  wishes: { id: string; author: string; message: LocalizedText }[];
  giftLabel: LocalizedText;
  giftAccountName: string;
  giftValue: string;
  dressHint: LocalizedText;
}
// #endregion

// #region Bilingual Graduation Data Packs (3 Distinct Graduates)
export const GRAD_CLASSIC_DATA: GradDataPack = {
  classLabel: { en: 'Class of 2027', am: 'የ2019 ምሩቃን' },
  degree: {
    en: 'B.Sc. in Software Engineering',
    am: 'የሳይንስ ባችለር በሶፍትዌር ምህንድስና',
  },
  university: {
    en: 'Addis Ababa University • AAiT',
    am: 'አዲስ አበባ ዩኒቨርሲቲ • AAiT',
  },
  honorsTag: { en: 'With Great Distinction', am: 'በከፍተኛ ማዕረግ' },
  heroMessage: {
    en: 'After years of late nights, breakthroughs, and unwavering family support, I am proud to invite you to celebrate my graduation.',
    am: 'ከብዙ ዓመታት ትጋት እና የቤተሰብ ድጋፍ በኋላ፣ የምረቃ በዓሌን አብረውኝ እንዲያከብሩ በታላቅ ደስታ ጋብዘንዎታል።',
  },
  honoredHosts: {
    en: 'With gratitude to my parents, siblings, and mentors.',
    am: 'ለወላጆቼ፣ ለቤተሰቦቼ እና ለመምህራኖቼ ከፍተኛ ምስጋና።',
  },
  milestones: [
    {
      year: '2022',
      title: { en: 'Freshman Year Begins', am: 'የመጀመሪያ ዓመት ጅምር' },
      description: {
        en: 'Walked into campus gates with big dreams and a borrowed laptop.',
        am: 'በትልቅ ህልም እና በተስፋ ወደ ዩኒቨርሲቲ ገባሁ።',
      },
    },
    {
      year: '2025',
      title: { en: 'First Major Research Project', am: 'የመጀመሪያ ትልቅ ፕሮጀክት' },
      description: {
        en: 'Built an Amharic-English learning platform with our capstone team.',
        am: 'በአማርኛ እና እንግሊዝኛ የሚሰራ የትምህርት ፕሮጀክት አበለፀግን።',
      },
    },
    {
      year: '2027',
      title: { en: 'Graduation Day', am: 'የምረቃ ቀን' },
      description: {
        en: 'Turning the tassel and stepping into the next chapter with gratitude.',
        am: 'ዲግሪዬን ተቀብዬ ወደ አዲስ ምዕራፍ የምሸጋገርበት ታላቅ ቀን።',
      },
    },
  ],
  events: [
    {
      id: 'grad-ceremony',
      title: { en: 'Commencement Ceremony', am: 'የምረቃ ሥነ-ሥርዓት' },
      timeDisplay: { en: '8:30 AM EAT', am: 'ከጠዋቱ 2:30 ሰዓት' },
      venue: { en: 'Millennium Hall, Addis Ababa', am: 'ሚሊኒየም አዳራሽ፣ አዲስ አበባ' },
      note: { en: 'Doors open at 7:45 AM • Gate 2', am: 'በሮች ከጠዋቱ 1:45 ይከፈታሉ' },
    },
    {
      id: 'grad-dinner',
      title: { en: 'Family Celebration Dinner', am: 'የቤተሰብ ምረቃ ግብዣ' },
      timeDisplay: { en: '5:30 PM EAT', am: 'ከምሽቱ 11:30 ሰዓት' },
      venue: { en: 'Grand Sapphire Hall, Bole', am: 'ግራንድ ሳፋየር ሆል፣ ቦሌ' },
      note: { en: 'Dinner, speeches & live music', am: 'እራት፣ ንግግሮች እና ሙዚቃ' },
    },
  ],
  wishes: [
    {
      id: 'gw1',
      author: 'Tigist & Family',
      message: {
        en: 'So proud of your dedication! Wishing you boundless success ahead.',
        am: 'በትጋትህ እጅግ ኮርተናል! ብሩህ የወደፊት ሕይወት እንመኝልሃለን።',
      },
    },
  ],
  giftLabel: { en: 'Telebirr Gift Option (Demo)', am: 'ቴሌብር ስጦታ (ማሳያ)' },
  giftAccountName: 'Yonas Kebede (Demo)',
  giftValue: '+251 91 000 0027',
  dressHint: { en: 'Navy, Gold & Formal Attire', am: 'ሰማያዊ፣ ወርቅ እና ፎርማል አለባበስ' },
};

export const GRAD_EDITORIAL_DATA: GradDataPack = {
  classLabel: { en: 'CLASS OF 2027', am: 'የ2019 ምሩቃን' },
  degree: {
    en: 'B.A. in Architecture & Urban Design',
    am: 'የአርክቴክቸር እና የከተማ ዲዛይን ዲግሪ',
  },
  university: {
    en: 'EiABC — Addis Ababa',
    am: 'EiABC — አዲስ አበባ',
  },
  honorsTag: { en: 'Summa Cum Laude', am: 'በከፍተኛ ውጤት' },
  heroMessage: {
    en: 'Late studio nights, endless sketches, and lifelong friendships led to this issue. Come celebrate my graduation milestone!',
    am: 'የሌሊት ስቱዲዮ ሥራዎች፣ ብዙ ንድፎች እና የማይረሱ ትዝታዎች ወደዚህ ቀን አደረሱኝ። የምረቃ በዓሌን አብረን እናክብር!',
  },
  honoredHosts: {
    en: 'Hosted warmly by the Solomon Family.',
    am: 'በሰለሞን ቤተሰብ አዘጋጅነት።',
  },
  milestones: [
    {
      year: '2022',
      title: { en: 'Studio 01', am: 'ስቱዲዮ 01' },
      description: {
        en: 'First wooden scale model and countless cups of piassa coffee.',
        am: 'የመጀመሪያው የንድፍ ሞዴል እና ማለቂያ የሌለው ቡና።',
      },
    },
    {
      year: '2025',
      title: { en: 'Design Exhibition', am: 'የዲዛይን ኤግዚቢሽን' },
      description: {
        en: 'Featured sustainable courtyard housing concept in Addis.',
        am: 'ዘላቂ የከተማ ቤቶች ዲዛይን በኤግዚቢሽን ቀረበ።',
      },
    },
    {
      year: '2027',
      title: { en: 'The Final Review', am: 'የመጨረሻው ምዕራፍ' },
      description: {
        en: 'Thesis defended, diploma earned — time to celebrate together!',
        am: 'የምርቃት ጽሑፍ ተጠናቀቀ — በደስታ የምናከብርበት ጊዜ!',
      },
    },
  ],
  events: [
    {
      id: 'ed-ceremony',
      title: { en: 'Diploma Ceremony', am: 'የዲፕሎማ ሥርዓት' },
      timeDisplay: { en: '9:30 AM EAT', am: 'ከጠዋቱ 3:30 ሰዓት' },
      venue: { en: 'EiABC Main Amphitheater', am: 'EiABC ዋና አምፊቲያትር' },
      note: { en: 'Family photos right after the ceremony', am: 'ከሥርዓቱ በኋላ የቤተሰብ ፎቶ' },
    },
    {
      id: 'ed-party',
      title: { en: 'Cocktail & Rooftop Party', am: 'የሩፍቶፕ ግብዣ' },
      timeDisplay: { en: '6:00 PM EAT', am: 'ከምሽቱ 12:00 ሰዓት' },
      venue: { en: 'Skyline Terrace, Kazanchis', am: 'ስካይላይን ቴራስ፣ ካዛንቺስ' },
      note: { en: 'Smart cocktail attire & live DJ', am: 'ዘመናዊ አለባበስ እና ሙዚቃ' },
    },
  ],
  wishes: [
    {
      id: 'ew1',
      author: 'Studio Crew',
      message: {
        en: 'You designed an unforgettable five years. Cheers to the next blueprint!',
        am: 'አስደናቂ አምስት ዓመታት አሳለፍን። ለቀጣዩ ምዕራፍ መልካም ምኞት!',
      },
    },
  ],
  giftLabel: { en: 'Celebration Fund (Demo)', am: 'የምረቃ ስጦታ (ማሳያ)' },
  giftAccountName: 'Bethel Solomon (Demo)',
  giftValue: '1000-0000-2027-0',
  dressHint: { en: 'Modern Teal, Cream & Minimal Black', am: 'ቲል፣ ክሬም እና ዘመናዊ ጥቁር' },
};

export const GRAD_HABESHA_DATA: GradDataPack = {
  classLabel: { en: 'Class of 2027 • 2019 E.C.', am: 'የ2019 ዓ.ም. ምሩቃን' },
  degree: {
    en: 'Doctor of Medicine (M.D.)',
    am: 'የሕክምና ዶክትሬት (M.D.)',
  },
  university: {
    en: 'Tikur Anbessa College of Health Sciences',
    am: 'ጥቁር አንበሳ ጤና ሳይንስ ኮሌጅ',
  },
  honorsTag: { en: 'Honoring God & Family', am: 'ለፈጣሪ እና ለቤተሰብ ምስጋና' },
  heroMessage: {
    en: 'With humble gratitude to God and the prayers of my parents, please join us to celebrate my graduation and traditional family feast.',
    am: 'ለፈጣሪ ምስጋና እና በወላጆቼ ጸሎት፣ የሕክምና ምረቃ በዓሌን እና የቤተሰብ ግብዣውን አብረውኝ እንዲያከብሩ በአክብሮት ጋብዘንዎታል።',
  },
  honoredHosts: {
    en: 'Proudly hosted by Ato Tesfaye & W/ro Almaz.',
    am: 'በአቶ ተስፋዬ እና ወ/ሮ አልማዝ በክብር የተዘጋጀ።',
  },
  milestones: [
    {
      year: '2021',
      title: { en: 'The White Coat', am: 'ነጭ ጋዋን የተለበሰበት' },
      description: {
        en: 'Taking the first pledge to serve with compassion and excellence.',
        am: 'በርህራሄ እና በትጋት ለማገልገል ቃል የገባሁበት ቀን።',
      },
    },
    {
      year: '2025',
      title: { en: 'Clinical Rotations', am: 'የሆስፒታል ልምምድ' },
      description: {
        en: 'Long hospital shifts, real healing moments, and deep purpose.',
        am: 'ረጅም የሆስፒታል ፈረቃዎች እና ሕይወት የቀየሩ ተሞክሮዎች።',
      },
    },
    {
      year: '2027',
      title: { en: 'Dr. Hanan Graduates', am: 'ዶ/ር ሃናን ተመረቀች' },
      description: {
        en: 'Celebrating this dream come true with our beloved community.',
        am: 'ይህን ታላቅ ህልም ከምንወዳቸው ሰዎች ጋር እናከብራለን።',
      },
    },
  ],
  events: [
    {
      id: 'hb-ceremony',
      title: { en: 'Graduation Ceremony', am: 'የምረቃ ሥርዓት' },
      timeDisplay: { en: '8:00 AM EAT', am: 'ከጠዋቱ 2:00 ሰዓት' },
      venue: { en: 'AAU Main Campus Auditorium', am: 'አ.አ.ዩ ዋና ግቢ አዳራሽ' },
      note: { en: 'Graduating class procession begins sharply at 8:30 AM', am: 'ሰልፉ 2:30 ላይ በሰዓቱ ይጀምራል' },
    },
    {
      id: 'hb-feast',
      title: { en: 'Habesha Feast & Buna', am: 'ባህላዊ ግብዣ እና ቡና' },
      timeDisplay: { en: '1:30 PM EAT', am: 'ከቀኑ 7:30 ሰዓት' },
      venue: { en: 'Old Airport Garden Tent', am: 'ኦልድ ኤርፖርት የአትክልት ድንኳን' },
      note: { en: 'Traditional Habesha Kemis warmly encouraged', am: 'የሐበሻ ቀሚስ እና ነጠላ ይበረታታል' },
    },
  ],
  wishes: [
    {
      id: 'hw1',
      author: 'Dr. Meron & Family',
      message: {
        en: 'May your hands bring healing and hope wherever you go. Congratulations Dr. Hanan!',
        am: 'በሄድሽበት ሁሉ ፈውስ እና ተስፋን አምጪ። እንኳን ደስ አለሽ ዶ/ር ሃናን!',
      },
    },
  ],
  giftLabel: { en: 'Telebirr Blessing (Demo)', am: 'ቴሌብር ስጦታ (ማሳያ)' },
  giftAccountName: 'Hanan Tesfaye (Demo)',
  giftValue: '+251 93 000 2027',
  dressHint: { en: 'White Shemma, Forest Green & Gold', am: 'ነጭ ሸማ፣ አረንጓዴ እና ወርቅ' },
};

// #region Package-Matched Graduation Packs (Essential, Premier, Builder)
export const GRAD_ESSENTIAL_DATA: GradDataPack = {
  classLabel: { en: 'Class of 2027', am: 'የ2019 ምሩቃን' },
  degree: {
    en: 'B.Sc. in Computer Science',
    am: 'የሳይንስ ባችለር በኮምፒውተር ሳይንስ',
  },
  university: {
    en: 'Jimma University',
    am: 'ጅማ ዩኒቨርሲቲ',
  },
  honorsTag: { en: 'Essential Digital Card', am: 'ቀላል ዲጂታል ካርድ' },
  heroMessage: {
    en: 'Save the date and join me for a joyful morning ceremony and coffee toast as I graduate with the Class of 2027.',
    am: 'ቀኑን ይያዙ! የ2019 የኮምፒውተር ሳይንስ ምረቃ ሥነ-ሥርዓቴን እና የቡና ግብዣውን አብረን እንድናከብር ጋብዘንዎታል።',
  },
  honoredHosts: {
    en: 'With thanks to the Girma family and friends.',
    am: 'ለግርማ ቤተሰብ እና ወዳጆች ከልብ ምስጋና።',
  },
  milestones: [
    {
      year: '2027',
      title: { en: 'Graduation Day', am: 'የምረቃ ቀን' },
      description: {
        en: 'Turning the tassel after four rewarding years.',
        am: 'ከአራት ዓመታት ትጋት በኋላ የምረቃ ቀን።',
      },
    },
  ],
  events: [
    {
      id: 'ess-ceremony',
      title: { en: 'Commencement Ceremony', am: 'የምረቃ ሥነ-ሥርዓት' },
      timeDisplay: { en: '8:30 AM EAT', am: 'ከጠዋቱ 2:30 ሰዓት' },
      venue: { en: 'Jimma Main Campus Auditorium', am: 'ጅማ ዋና ግቢ አዳራሽ' },
      note: { en: 'Arrive 30 minutes early for seating', am: 'ለመቀመጫ 30 ደቂቃ ቀድመው ይገኙ' },
    },
    {
      id: 'ess-toast',
      title: { en: 'Family Coffee Toast', am: 'የቤተሰብ ቡና እና ምሳ' },
      timeDisplay: { en: '12:30 PM EAT', am: 'ከቀኑ 6:30 ሰዓት' },
      venue: { en: 'Central Garden Lounge', am: 'ሴንትራል ጋርደን ላውንጅ' },
      note: { en: 'Photos, cake cutting & lunch', am: 'ፎቶ፣ ኬክ እና ምሳ' },
    },
  ],
  wishes: [],
  giftLabel: { en: 'Telebirr (Optional)', am: 'ቴሌብር (አማራጭ)' },
  giftAccountName: 'Samuel Girma (Demo)',
  giftValue: '+251 91 000 2028',
  dressHint: { en: 'Smart Formal — Slate, White & Brass', am: 'ፎርማል — ግራጫ፣ ነጭ እና ወርቅ' },
};

export interface GradPremierExtra {
  etiquetteByEvent: Record<string, LocalizedText>;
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

export const GRAD_PREMIER_DATA: GradDataPack = {
  classLabel: { en: 'Class of 2027 • 2019 E.C.', am: 'የ2019 ዓ.ም. ምሩቃን' },
  degree: {
    en: 'M.Sc. in Biomedical Engineering',
    am: 'የማስተርስ ዲግሪ በባዮሜዲካል ምህንድስና',
  },
  university: {
    en: 'Addis Ababa University • AAiT',
    am: 'አዲስ አበባ ዩኒቨርሲቲ • AAiT',
  },
  honorsTag: { en: 'Premier Full Suite', am: 'ፕሪሚየር ሙሉ ጥቅል' },
  heroMessage: {
    en: 'With deep gratitude to God, my parents, and every mentor who walked this journey with me, please join our three-part graduation celebration.',
    am: 'ለፈጣሪ፣ ለወላጆቼ እና በዚህ ጉዞ አብረውኝ ለነበሩ መምህራን ሁሉ ከፍተኛ ምስጋና እያቀረብኩ፣ የማስተርስ ምረቃ በዓሌን አብረውኝ እንዲያከብሩ በአክብሮት ጋብዘንዎታል።',
  },
  honoredHosts: {
    en: 'Proudly hosted by Ato Alemu & W/ro Selamawit.',
    am: 'በአቶ ዓለሙ እና ወ/ሮ ሰላማዊት በክብር የተዘጋጀ።',
  },
  milestones: [
    {
      year: '2021',
      title: { en: 'Undergraduate Honors', am: 'የመጀመሪያ ዲግሪ ክብር' },
      description: {
        en: 'Completed B.Sc. with distinction and joined hospital diagnostics research.',
        am: 'የመጀመሪያ ዲግሪዬን በከፍተኛ ማዕረግ አጠናቀቅኩ።',
      },
    },
    {
      year: '2025',
      title: { en: 'Master’s Research Fellow', am: 'የማስተርስ ምርምር ሥራ' },
      description: {
        en: 'Developed low-cost maternal monitoring prototypes for rural clinics.',
        am: 'ለገጠር ክሊኒኮች የሚያገለግል የሕክምና መሣሪያ ዲዛይን ሠራሁ።',
      },
    },
    {
      year: '2027',
      title: { en: 'Thesis Defended & Graduation', am: 'የምረቃ እና የድል ቀን' },
      description: {
        en: 'Celebrating this postgraduate milestone with family near and far.',
        am: 'ይህን ታላቅ የትምህርት ድል ከቅርብ እና ከሩቅ ቤተሰብ ጋር እናከብራለን።',
      },
    },
  ],
  events: [
    {
      id: 'prem-convocation',
      title: { en: 'University Convocation', am: 'የዩኒቨርሲቲ ምረቃ ሥርዓት' },
      timeDisplay: { en: '8:00 AM EAT', am: 'ከጠዋቱ 2:00 ሰዓት' },
      venue: { en: 'Millennium Hall, Addis Ababa', am: 'ሚሊኒየም አዳራሽ፣ አዲስ አበባ' },
      note: { en: 'Gate 2 opens at 7:15 AM • Reserved family seating', am: 'በር 2 ከ1:15 ይከፈታል' },
    },
    {
      id: 'prem-photos',
      title: { en: 'Campus Gown Portraits', am: 'የጋዋን ፎቶ ሥነ-ሥርዓት' },
      timeDisplay: { en: '12:00 PM EAT', am: 'ከቀኑ 6:00 ሰዓት' },
      venue: { en: 'AAU Main Courtyard Gardens', am: 'አ.አ.ዩ ዋና ግቢ አትክልት ስፍራ' },
      note: { en: 'Group photos with family, classmates & lab team', am: 'ከቤተሰብ እና ጓደኞች ጋር የጋራ ፎቶ' },
    },
    {
      id: 'prem-banquet',
      title: { en: 'Evening Banquet & Habesha Coffee', am: 'የምሽት ግብዣ እና ባህላዊ ቡና' },
      timeDisplay: { en: '5:30 PM EAT', am: 'ከምሽቱ 11:30 ሰዓት' },
      venue: { en: 'Skylight Ballroom, Bole', am: 'ስካይላይት ቦልሩም፣ ቦሌ' },
      note: { en: 'Dinner, tributes, live band & cake cutting', am: 'እራት፣ ምስጋና እና ሙዚቃ' },
    },
  ],
  wishes: [
    {
      id: 'pw1',
      author: 'Dr. Dawit & Lab Team',
      message: {
        en: 'Your passion for accessible healthcare inspires us all. Congratulations Mekdes!',
        am: 'ለሕክምና ምርምር ያለሽ ፍቅር ሁላችንንም ያነሳሳል። እንኳን ደስ አለሽ መቅደስ!',
      },
    },
    {
      id: 'pw2',
      author: 'Aunt Rahel (London)',
      message: {
        en: 'Sending blessings across the miles — cannot wait to join the livestream and toast to you!',
        am: 'ከሩቅ መልካም ምኞቴን እና በረከቴን እልካለሁ — በቀጥታ ስርጭቱ አብረን እናከብራለን!',
      },
    },
  ],
  giftLabel: { en: 'Telebirr Gift (Demo)', am: 'ቴሌብር ስጦታ (ማሳያ)' },
  giftAccountName: 'Mekdes Alemu (Demo)',
  giftValue: '+251 94 000 2027',
  dressHint: { en: 'Burgundy, Antique Gold or Habesha Kemis', am: 'ወይን ጠጅ፣ ወርቅ ወይም የሐበሻ ቀሚስ' },
};

export const GRAD_PREMIER_EXTRA: GradPremierExtra = {
  etiquetteByEvent: {
    'prem-convocation': {
      en: 'Please carry your printed or QR entry pass for Gate 2 access. Phones on silent during the hooding ceremony.',
      am: 'ለበር 2 መግቢያ የQR ኮድዎን ይዘው ይምጡ። በሥነ-ሥርዓቱ ወቅት ስልክዎን ዝምታ ላይ ያድርጉ።',
    },
    'prem-photos': {
      en: 'Bring comfortable shoes for the courtyard lawn. A photographer will share the full album link here after the event.',
      am: 'ለአትክልት ስፍራው ምቹ ጫማ ይጫሙ። የፎቶ አልበም ሊንኩ ከበዓሉ በኋላ እዚህ ይጋራል።',
    },
    'prem-banquet': {
      en: 'Habesha Kemis, netela, or burgundy/gold evening attire warmly welcomed. Traditional coffee & dinner served promptly at 6:30 PM.',
      am: 'የሐበሻ ቀሚስ፣ ነጠላ ወይም ፎርማል አለባበስ ይበረታታል። እራት እና ቡና በ12:30 ይቀርባል።',
    },
  },
  travelItems: [
    {
      title: { en: 'Parking & Gate Access', am: 'የመኪና ማቆሚያ እና በር' },
      detail: {
        en: 'Complimentary parking at Millennium Hall Gate 2 (West Lot). Arrive by 7:15 AM to avoid traffic.',
        am: 'በሚሊኒየም አዳራሽ በር 2 ነፃ የመኪና ማቆሚያ አለ። ከትራፊክ ለመዳን በ1:15 ይድረሱ።',
      },
    },
    {
      title: { en: 'Diaspora & Hotel Block', am: 'ከውጭ ለሚመጡ እንግዶች' },
      detail: {
        en: '15% group rate at Bole Ambassador Hotel (Demo Code: MEKDES27). Free shuttle to Skylight Ballroom.',
        am: 'በቦሌ አምባሳደር ሆቴል የ15% ቅናሽ (ኮድ: MEKDES27) እና ነፃ ትራንስፖርት አለ።',
      },
    },
  ],
  giftMethods: [
    {
      id: 'telebirr',
      region: { en: 'Ethiopia', am: 'ኢትዮጵያ' },
      label: { en: 'Telebirr Mobile Money', am: 'ቴሌብር' },
      accountName: 'Mekdes Alemu (Demo)',
      value: '+251 94 000 2027',
    },
    {
      id: 'cbe',
      region: { en: 'Ethiopia', am: 'ኢትዮጵያ' },
      label: { en: 'Commercial Bank (CBE)', am: 'የኢትዮጵያ ንግድ ባንክ' },
      accountName: 'Mekdes Alemu (Demo)',
      value: '1000-0000-2027-9',
    },
    {
      id: 'intl',
      region: { en: 'International', am: 'ዓለም አቀፍ' },
      label: { en: 'Diaspora Gift Link (Demo)', am: 'ዓለም አቀፍ የስጦታ ሊንክ' },
      accountName: 'Mekdes Graduation Fund',
      value: 'Available via host on Telegram',
    },
  ],
  faqs: [
    {
      q: { en: 'Are children welcome?', am: 'ልጆች መምጣት ይችላሉ?' },
      a: {
        en: 'Yes! Children are warmly welcome at both the courtyard portraits and the evening family banquet.',
        am: 'አዎ! ልጆች በፎቶ ሥርዓቱም ሆነ በምሽቱ የቤተሰብ ግብዣ በደስታ ይጋበዛሉ።',
      },
    },
    {
      q: { en: 'Can international family watch live?', am: 'ከውጭ ያሉ ቤተሰቦች በቀጥታ መከታተል ይችላሉ?' },
      a: {
        en: 'Yes — select “International / Livestream” inside the RSVP form to receive the streaming link before 8:00 AM EAT.',
        am: 'አዎ — በRSVP ቅጹ ላይ “በቀጥታ ስርጭት” የሚለውን ይምረጡ፣ ሊንኩ ይላክልዎታል።',
      },
    },
    {
      q: { en: 'Where do guests share candid photos?', am: 'እንግዶች ፎቶዎችን የት ያጋሩ?' },
      a: {
        en: 'Scan the printable QR card in the Memories section below to upload snapshots directly to the shared album.',
        am: 'ከታች ያለውን የQR ኮድ በመቃኘት የበዓሉን ፎቶዎች በጋራ አልበም ላይ መጨመር ይችላሉ።',
      },
    },
  ],
  thankYouTitle: { en: 'AmeSegenalehu — Thank You', am: 'እጅግ እናመሰግናለን' },
  thankYouMessage: {
    en: 'Every prayer, late-night encouragement, and visit helped shape this degree. Thank you for celebrating this chapter with our family!',
    am: 'እያንዳንዱ ጸሎት፣ ብርታት እና መገኘትዎ ይህን ዲግሪ እውን አድርጎታል። ከቤተሰባችን ጋር ስላከበሩ እናመሰግናለን!',
  },
};

export const GRAD_BUILDER_DATA: GradDataPack = {
  classLabel: { en: 'Class of 2027', am: 'የ2019 ምሩቃን' },
  degree: {
    en: 'B.Sc. in Civil Engineering',
    am: 'የሳይንስ ባችለር በሲቪል ምህንድስና',
  },
  university: {
    en: 'Hawassa University',
    am: 'ሐዋሳ ዩኒቨርሲቲ',
  },
  honorsTag: { en: 'Custom Package Builder', am: 'የምረቃ ጥቅል መምረጫ' },
  heroMessage: {
    en: 'Preview how each graduation package feels — toggle Essential, Signature, or Premier below to watch this live invitation update instantly.',
    am: 'እያንዳንዱ የምረቃ ጥቅል እንዴት እንደሚታይ በቀጥታ ይሞክሩ — ከታች ጥቅሉን እና ክፍሎቹን ሲቀይሩ ካርዱ ወዲያውኑ ይዘምናል።',
  },
  honoredHosts: {
    en: 'Interactive client showcase hosted by Dawit Bekele.',
    am: 'በዳዊት በቀለ የቀረበ የቀጥታ የምረቃ ማሳያ።',
  },
  milestones: [
    {
      year: '2022',
      title: { en: 'First Blueprint', am: 'የመጀመሪያ ንድፍ' },
      description: {
        en: 'Started surveying labs and structural fundamentals in Hawassa.',
        am: 'በሐዋሳ ዩኒቨርሲቲ የመጀመሪያ የምህንድስና ትምህርት ጅምር።',
      },
    },
    {
      year: '2025',
      title: { en: 'Bridge Fieldwork', am: 'የመስክ ልምምድ' },
      description: {
        en: 'Hands-on internship inspecting community water and bridge projects.',
        am: 'በድልድይ እና ውሃ ፕሮጀክቶች ላይ የተግባር ልምምድ።',
      },
    },
    {
      year: '2027',
      title: { en: 'Graduation Milestone', am: 'የምረቃ ቀን' },
      description: {
        en: 'Ready to build lasting foundations for the next chapter.',
        am: 'ለቀጣዩ ምዕራፍ ጠንካራ መሠረት ይዤ እጓዛለሁ።',
      },
    },
  ],
  events: [
    {
      id: 'bld-ceremony',
      title: { en: 'Convocation Ceremony', am: 'የምረቃ ሥነ-ሥርዓት' },
      timeDisplay: { en: '8:30 AM EAT', am: 'ከጠዋቱ 2:30 ሰዓት' },
      venue: { en: 'Hawassa Main Stadium', am: 'ሐዋሳ ዋና ስታዲየም' },
      note: { en: 'Graduate procession & diploma presentation', am: 'የምሩቃን ሰልፍ እና ዲፕሎማ አሰጣጥ' },
    },
    {
      id: 'bld-lake',
      title: { en: 'Lakeside Family Lunch', am: 'የሐይቅ ዳር የቤተሰብ ምሳ' },
      timeDisplay: { en: '1:00 PM EAT', am: 'ከቀኑ 7:00 ሰዓት' },
      venue: { en: 'Lake Hawassa Terrace', am: 'ሐዋሳ ሐይቅ ቴራስ' },
      note: { en: 'Buffet lunch, photos & music', am: 'ምሳ፣ ፎቶ እና ሙዚቃ' },
    },
  ],
  wishes: [
    {
      id: 'bw1',
      author: 'Civil Cohort 2027',
      message: {
        en: 'From late-night calculations to graduation day — congrats Engineer Dawit!',
        am: 'ከብዙ ትጋት እስከ ምረቃ ቀን — እንኳን ደስ አለህ መሐንዲስ ዳዊት!',
      },
    },
  ],
  giftLabel: { en: 'Telebirr Gift (Demo)', am: 'ቴሌብር ስጦታ (ማሳያ)' },
  giftAccountName: 'Dawit Bekele (Demo)',
  giftValue: '+251 92 000 2027',
  dressHint: { en: 'Terracotta, Cream & Smart Formal', am: 'ቴራኮታ፣ ክሬም እና ፎርማል' },
};

export const GRAD_BUILDER_TIERS: BuilderTierConfig[] = [
  {
    id: 'essential',
    name: { en: 'Essential', am: 'መሠረታዊ' },
    badge: { en: 'Digital Card', am: 'ዲጂታል ካርድ' },
    bestFor: {
      en: 'Quick, clean graduation announcements shared on Telegram & WhatsApp',
      am: 'በቴሌግራም እና ዋትስአፕ በፍጥነት የሚጋራ ቀላል ካርድ',
    },
    summary: {
      en: 'Portrait cover, live countdown, schedule, interactive map, dress code & calendar sync.',
      am: 'ፎቶ ሽፋን፣ ቆጣሪ፣ መርሐ ግብር፣ ካርታ፣ አለባበስ እና ካሌንደር።',
    },
  },
  {
    id: 'signature',
    name: { en: 'Signature', am: 'ሲግኔቸር' },
    badge: { en: 'Most Popular', am: 'ተወዳጅ' },
    bestFor: {
      en: 'Most graduates hosting ceremony + family dinner celebration',
      am: 'የምረቃ ሥነ-ሥርዓት እና የቤተሰብ ግብዣ ለሚያደርጉ',
    },
    summary: {
      en: 'Everything in Essential plus RSVP form, milestones timeline, wishes wall, gifts & Dark/Light mode.',
      am: 'ሁሉንም ከመሠረታዊ + RSVP፣ ምዕራፎች፣ ምኞት ግድግዳ፣ ስጦታ እና ብርሃን/ጨለማ።',
    },
  },
  {
    id: 'premier',
    name: { en: 'Premier', am: 'ፕሪሚየር' },
    badge: { en: 'Full Suite', am: 'ሙሉ ጥቅል' },
    bestFor: {
      en: 'Bilingual, diaspora-friendly, or multi-day postgraduate celebrations',
      am: 'ባለሁለት ቋንቋ፣ ከውጭ ቤተሰብ እና ባለብዙ ቀን በዓላት',
    },
    summary: {
      en: 'Everything in Signature plus gate reveal, dual calendar, travel/FAQ, privacy lock, photo album & QR card.',
      am: 'ሁሉንም + የመክፈቻ በር፣ ድርብ ካሌንደር፣ የጉዞ/ጥያቄዎች፣ ግላዊ ቁልፍ፣ አልበም እና QR።',
    },
  },
];

export const GRAD_BUILDER_SECTIONS: BuilderSectionOption[] = [
  {
    id: 'schedule',
    label: { en: 'Schedule & Venue Map', am: 'መርሐ ግብር እና ካርታ' },
    description: {
      en: 'Ceremony + celebration times with Google Maps link',
      am: 'የምረቃ ሰዓት እና የGoogle ካርታ አቅጣጫ',
    },
    includedIn: ['essential', 'signature', 'premier'],
  },
  {
    id: 'dressCode',
    label: { en: 'Dress Code Hint', am: 'የአለባበስ መመሪያ' },
    description: {
      en: 'Color palette and attire suggestions for guests',
      am: 'የቀለማት እና የአለባበስ ምክር',
    },
    includedIn: ['essential', 'signature', 'premier'],
  },
  {
    id: 'milestones',
    label: { en: 'Academic Milestones', am: 'የትምህርት ጉዞ ምዕራፎች' },
    description: {
      en: 'Year-by-year highlights from freshman to graduation',
      am: 'ከመጀመሪያ ዓመት እስከ ምረቃ ታሪክ',
    },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'rsvp',
    label: { en: 'RSVP & Wishes Wall', am: 'RSVP እና የምኞት ግድግዳ' },
    description: {
      en: 'Guest headcount tracker plus congratulatory messages',
      am: 'የእንግዶች ቆጠራ እና የእንኳን ደስ አለህ/ሽ መልዕክቶች',
    },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'gifts',
    label: { en: 'Gift & Telebirr Card', am: 'ስጦታ እና ቴሌብር' },
    description: {
      en: 'Optional one-tap copy bank or Telebirr details',
      am: 'በአንድ ንኪ የሚቀዳ የባንክ ወይም ቴሌብር መረጃ',
    },
    includedIn: ['signature', 'premier'],
  },
  {
    id: 'postGrad',
    label: { en: 'Photo Album & QR Card', am: 'ፎቶ አልበም እና QR ካርድ' },
    description: {
      en: 'Shared guest photo wall, QR pass & thank-you note',
      am: 'የጋራ ፎቶ ግድግዳ፣ QR ካርድ እና የምስጋና መልዕክት',
    },
    includedIn: ['premier'],
  },
];

export const GRAD_BUILDER_ADDONS: BuilderAddonOption[] = [
  {
    id: 'bilingual',
    label: { en: 'Extra Language (EN + አማ)', am: 'ተጨማሪ ቋንቋ (EN + አማ)' },
    description: {
      en: 'Translate every section, button, and form seamlessly.',
      am: 'እያንዳንዱን ክፍል፣ አዝራር እና ቅጽ ይተረጉማል።',
    },
  },
  {
    id: 'music',
    label: { en: 'Background Music Intro', am: 'የሙዚቃ መክፈቻ' },
    description: {
      en: 'Soft ambient soundtrack with a play/mute toggle.',
      am: 'የማጫወቻ/ማጥፊያ አዝራር ያለው የጀርባ ሙዚቃ።',
    },
  },
  {
    id: 'privacy',
    label: { en: 'Passcode / Private Link', am: 'የግል ይለፍ ቃል' },
    description: {
      en: 'Keep event details and photos hidden from public search.',
      am: 'መረጃዎችን እና ፎቶዎችን ለተጋበዙ ብቻ ይጠብቃል።',
    },
  },
  {
    id: 'domain',
    label: { en: 'Custom Domain Name', am: 'የራስዎ ዶሜይን ስም' },
    description: {
      en: 'A clean branded link for sharing with family and friends.',
      am: 'ለቤተሰብ እና ወዳጆች የሚጋራ ንጹሕ ሊንክ።',
    },
  },
  {
    id: 'qr',
    label: { en: 'Printed Venue QR Card', am: 'የሚታተም QR ካርድ' },
    description: {
      en: 'Printable QR design for entry passes and photo sharing.',
      am: 'ለመግቢያ እና ለፎቶ ማጋሪያ የሚታተም QR።',
    },
  },
  {
    id: 'reminders',
    label: { en: 'Telegram/SMS Reminders', am: 'የቴሌግራም/SMS ማስታወሻ' },
    description: {
      en: 'Friendly countdown nudges sent in the guest’s language.',
      am: 'በእንግዳው ቋንቋ የሚላክ የቀን ማስታወሻ።',
    },
  },
];
// #endregion
// #endregion
