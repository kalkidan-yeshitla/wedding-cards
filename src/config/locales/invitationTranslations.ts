import { STUDIO_BRAND } from '../studio';
import type { LocaleCode } from '../../types/cultural';
import type { InvitationConfig } from '../../types/invitation';

type DeepPartial<T> = T extends Array<infer U>
  ? Array<DeepPartial<U>>
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

// #region Amharic Translation Overrides for Every Template
const AM_TEMPLATE_OVERRIDES: Record<string, DeepPartial<InvitationConfig>> = {
  classic: {
    templateName: 'ኤስፕሬሶ እና ወርቅ ሲግኔቸር',
    packageLabel: 'ሙሉ ጥቅል',
    templateSummary:
      'ሙሉ የቅንጦት ጥቅል፡ ፖስታ፣ ሙዚቃ፣ ቆጣሪ፣ ሙሽሮች፣ ካርታ፣ ጋለሪ እና የፎቶ እንግዳ መዝገብ።',
    meta: { title: 'ሃና እና ዳንኤል — የሰርግ ግብዣ ማሳያ' },
    coupleLabel: 'ሃና እና ዳንኤል',
    music: { title: 'የምሽት ዋልትዝ' },
    envelope: { hint: 'ለመክፈት ይንኩ' },
    hero: {
      heading: 'ልንጋባ ነው',
      message:
        'ከሁለቱም ቤተሰቦቻችን ጋር በመሆን፣ ፍቅራችንን እና የዘላለም ሕይወታችንን መጀመሪያ አብረውን እንዲያከብሩ በደስታ ጋብዘንዎታል።',
      signature: 'ሃና እና ዳንኤል',
    },
    countdown: {
      heading: 'ቀኑን ይያዙ',
      subtitle: 'እስከ ልዩ ቀናችን የቀረው ቆጣሪ ተጀምሯል!',
      eventReminder: 'ቅዳሜ፣ ሰኔ 12፣ 2019 ዓ.ም. (June 19, 2027) • ግራንድ ቦልሩም ፓቪሊዮን',
    },
    couple: {
      heading: 'ሙሽራው እና ሙሽሪት',
      subtitle: 'ሁለት ነፍሶች፣ አንድ ልብ፣ የዘላለም ፍቅር',
      groom: {
        name: 'ዳንኤል',
        role: 'ሙሽራው',
        quote:
          'ጥንካሬ፣ ደግነት እና ጽኑ ፍቅር — ከልብ ጓደኛዬ ጎን ዘላለምን ለመጀመር በጣም አመሰግናለሁ።',
      },
      bride: {
        name: 'ሃና',
        role: 'ሙሽሪት',
        quote:
          'ጸጋ፣ ሳቅ እና ክፍት ልብ — ቃል እስክንገባ እያንዳንዱን ቅጽበት እየቆጠርኩ ነው።',
      },
    },
    eventsSection: {
      heading: 'የሰርጉ በዓል',
      subtitle: 'በምሽት ግብዣችን ይቀላቀሉን',
      events: [
        {
          title: 'ሥርዓቱ',
          dateDisplay: 'ቅዳሜ፣ ሰኔ 12፣ 2019 ዓ.ም. (June 19, 2027)',
          timeDisplay: 'ከምሽቱ 10:00 ሰዓት (4:00 PM)',
          venueName: 'ግራንድ ቦልሩም ፓቪሊዮን',
          address: 'ቦሌ መንገድ፣ አዲስ አበባ፣ ኢትዮጵያ',
          ctaLabel: 'አቅጣጫ ያግኙ',
        },
      ],
      map: {
        heading: 'አድራሻ እና ካርታ',
        subtitle: 'ወደ በዓላችን የሚያመራ መንገድ',
        badge: 'ግራንድ ቦልሩም ፓቪሊዮን',
        venueName: 'ግራንድ ቦልሩም ፓቪሊዮን',
        address: 'ቦሌ መንገድ፣ አዲስ አበባ፣ ኢትዮጵያ',
        details: 'ሥርዓቱ 4:00 PM ይጀምራል • ብላክ-ታይ ምሽት • የመኪና ማቆሚያ አለ',
        ctaLabel: 'በካርታ ክፈት',
      },
    },
    gallery: {
      heading: 'ትዝታዎቻችን',
      subtitle: 'ከጉዟችን ጥቂት ቅጽበቶች',
      items: [
        { date: 'ወርቃማ ምሽት • 2025' },
        { date: 'ቃል ኪዳኑ • 2026' },
        { date: 'ዘላለም ይጀምራል • 2027' },
      ],
    },
    guestbook: {
      heading: 'የእንግዳ መዝገብ',
      subtitle: 'ለሃና እና ዳንኤል መልካም ምኞትዎን እና ፎቶዎችዎን ያጋሩ',
      deliveryLabel: 'በቀጥታ ለሙሽሮቹ ይደርሳል',
      quickWishes: [
        '✨ የዘላለም ፍቅር እና ደስታ እመኝላችኋለሁ!',
        '🥂 ለዘላለማዊ ሕይወታችሁ መልካም ምኞት!',
        '🕊️ ቤታችሁ በበረከት ይሞላ!',
        '❤️ እንኳን ደስ አላችሁ ሃና እና ዳንኤል!',
      ],
    },
    footer: {
      message: 'አብረን ለማክበር በጉጉት እንጠብቃለን።',
      tagline: 'ኤስፕሬሶ እና ወርቅ ሲግኔቸር ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  garden: {
    templateName: 'የአትክልት ሮማንስ',
    packageLabel: 'መካከለኛ',
    templateSummary:
      'የሰም ማኅተም መክፈቻ፣ የአርክ ምስል፣ የዕለቱ መርሐ ግብር፣ የአለባበስ ቀለማት እና ፖላሮይድ ጋለሪ።',
    meta: { title: 'ማያ እና ሊያም — የአትክልት ሮማንስ ማሳያ' },
    coupleLabel: 'ማያ እና ሊያም',
    music: { title: 'ፀሐያማ አትክልት' },
    envelope: {
      greeting: 'በአክብሮት ተጋብዘዋል',
      hint: 'ለመክፈት ማኅተሙን ይጫኑ',
    },
    hero: {
      eyebrow: 'ከቤተሰቦቻቸው ጋር በመሆን',
      heading: 'ማያ እና ሊያም',
      signature: 'ማያ እና ሊያም',
      dateLine: 'ቅዳሜ፣ ነሐሴ 8፣ 2019 ዓ.ም. (August 14, 2027) • ኦሊቭ ግሮቭ ኢስቴት',
      message:
        'በነጭ ጽጌረዳ፣ በሞቅ ያለ ፀሐይ እና በምንወዳቸው ሰዎች ተከበን፣ የሰርጋችንን ደስታ እንዲጋሩ በፍቅር ጋብዘንዎታል።',
    },
    countdown: {
      heading: 'ቆጠራ',
      subtitle: 'እስከ የአትክልት ቃል ኪዳናችን',
      eventReminder: 'ነሐሴ 8፣ 2019 ዓ.ም. • ኦሊቭ ግሮቭ ኢስቴት',
    },
    schedule: {
      heading: 'የዕለቱ መርሐ ግብር',
      subtitle: 'እያንዳንዱ ቅጽበት በፍቅር የታቀደ',
      items: [
        {
          time: '2:30 PM',
          title: 'የእንግዶች አቀባበል እና ሻይ',
          description: 'በወይራ ዛፎች ሥር በቀዝቃዛ መጠጦች እና ሻይ ይሰባሰቡ።',
        },
        {
          time: '3:30 PM',
          title: 'የአትክልት ሥርዓት',
          description: 'በነጭ ጽጌረዳ አርክ ሥር የቃል ኪዳን ልውውጥ።',
        },
        {
          time: '5:00 PM',
          title: 'የወርቅ ሰዓት ኮክቴል',
          description: 'መክሰስ፣ ሙዚቃ እና ፎቶዎች ፀሐይ ስትጠልቅ።',
        },
        {
          time: '6:30 PM',
          title: 'የውጭ እራት እና ጭፈራ',
          description: 'በሻማ ብርሃን የተዘጋጀ እራት፣ ምርቃት እና ደስታ።',
        },
      ],
    },
    dressCode: {
      heading: 'የአለባበስ ሥርዓት',
      subtitle: 'የሚመከር አለባበስ እና ቀለማት',
      title: 'ጋርደን ፎርማል እና ለስላሳ ቀለማት',
      description: 'ረዘም ያሉ ቀሚሶች እና ቀላል ሱፎች ይመከራሉ። ከታች ያሉትን ቀለማት ይመልከቱ፡',
      swatches: [
        { name: 'ሴጅ' },
        { name: 'ነጭ' },
        { name: 'አሸዋ' },
        { name: 'ወይራ' },
        { name: 'ሻምፓኝ' },
      ],
    },
    eventsSection: {
      heading: 'የት እና መቼ',
      subtitle: 'ሁለት ስብስቦች፣ አንድ የአትክልት ቦታ',
      events: [
        {
          title: 'ሥርዓቱ',
          dateDisplay: 'ቅዳሜ፣ ነሐሴ 8፣ 2019 ዓ.ም.',
          timeDisplay: '3:30 PM በጽጌረዳ ግቢ',
          venueName: 'ኦሊቭ ግሮቭ ኢስቴት',
          address: 'የአትክልት እርከን፣ እንጦጦ',
          ctaLabel: 'ቦታውን ይመልከቱ',
        },
        {
          title: 'ግብዣው',
          dateDisplay: 'ቅዳሜ፣ ነሐሴ 8፣ 2019 ዓ.ም.',
          timeDisplay: '6:30 PM በግላስ ፓቪሊዮን',
          venueName: 'ዘ ግላስ ፓቪሊዮን',
          address: 'ምሥራቅ ሜዳ፣ ኦሊቭ ግሮቭ ኢስቴት',
          ctaLabel: 'ቦታውን ይመልከቱ',
        },
      ],
    },
    gallery: {
      heading: 'በአበባ ላይ',
      subtitle: 'ትዝታዎች እና መነሳሳቶች',
      items: [
        { date: 'በጋ 2026', caption: 'ጸጥ ያለ የጋራ የእግር ጉዞ' },
        { date: 'ነሐሴ 2027', caption: 'ነጭ አበቦች እና ሴጅ ሐር' },
        { date: 'ጠረጴዛው', caption: 'ረጅም ጠረጴዛ በሻማ ብርሃን' },
        { date: 'ዘላለም', caption: 'በአትክልት አርክ ሥር' },
      ],
    },
    footer: {
      message: 'ፍቅር ከእናንተ ጋር ሲጋራ የበለጠ ያብባል።',
      tagline: 'የአትክልት ሮማንስ ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  editorial: {
    templateName: 'ዘ ኤዲቶሪያል እትም',
    packageLabel: 'ዘመናዊ ሚኒማል',
    templateSummary: 'ያለ ፖስታ እና ሙዚቃ። የመጽሔት ሽፋን፣ የፍቅር ታሪክ ምዕራፎች፣ ጋለሪ እና RSVP ቅጽ።',
    meta: { title: 'ናዲያ እና ሳሙኤል — ዘ ኤዲቶሪያል እትም' },
    coupleLabel: 'ናዲያ እና ሳሙኤል',
    hero: {
      eyebrow: 'ወደ ሰርግ በዓሉ ተጋብዘዋል',
      heading: 'ናዲያ እና ሳሙኤል',
      signature: 'ናዲያ እና ሳሙኤል',
      dateLine: 'ጥቅምት 2020',
      message: 'የዘመናዊ ፍቅር፣ ድንቅ ሥነ-ሕንጻ፣ ምርጥ እራት እና የአዲስ ምዕራፍ መጀመሪያ ልዩ በዓል።',
    },
    countdown: { eventReminder: 'ጥቅምት 2020 (October 9, 2027) • ዘ ማርብል ጋለሪ' },
    story: {
      heading: 'ታሪካችን',
      subtitle: 'ምዕራፎች በአጭሩ',
      chapters: [
        {
          title: 'ቡና እና ጨዋታ',
          description: 'አጭር የከሰዓት ኤስፕሬሶ በቀላሉ ወደ አራት ሰዓት ሳቅ እና ጨዋታ ተለወጠ።',
        },
        {
          title: 'የምሽት የእግር ጉዞ',
          description: 'በከተማው ጸጥ ያሉ ምሽቶች ውስጥ እያንዳንዱ ተራ ቀን ልዩ እየሆነ መጣ።',
        },
        {
          title: 'ጥያቄው',
          description: 'በሞቃት ከሰዓት ብርሃን ውስጥ ቀጣዩን እትም ሁሉ አብረን ለመጻፍ ቃል ገባን።',
        },
      ],
    },
    eventsSection: {
      heading: 'መርሐ ግብሩ',
      subtitle: 'ቀን፣ ሰዓት እና ቦታ',
      events: [
        {
          title: 'ሥርዓቱ',
          dateDisplay: 'ቅዳሜ፣ መስከረም 28፣ 2020 ዓ.ም.',
          timeDisplay: '5:00 PM በሰዓቱ',
          venueName: 'ዘ ማርብል ጋለሪ',
          address: 'ካዛንቺስ የጥበብ ሰፈር',
          ctaLabel: 'አቅጣጫ ያግኙ',
        },
        {
          title: 'እራት እና አፍተርፓርቲ',
          dateDisplay: 'ቅዳሜ፣ መስከረም 28፣ 2020 ዓ.ም.',
          timeDisplay: '7:30 PM እስከ ምሽት',
          venueName: 'አትሪየም ቴራስ',
          address: 'ዋና ግቢ፣ ካዛንቺስ',
          ctaLabel: 'አቅጣጫ ያግኙ',
        },
      ],
      map: {
        heading: 'አድራሻ',
        subtitle: 'ቦታውን ያግኙ',
        badge: 'ዘ ማርብል ጋለሪ',
        venueName: 'ዘ ማርብል ጋለሪ',
        address: 'ካዛንቺስ የጥበብ ሰፈር',
        details: 'የምሽት ፎርማል አለባበስ • ቫሌት ፓርኪንግ',
        ctaLabel: 'ካርታ ክፈት',
      },
    },
    gallery: {
      heading: 'የፎቶ ስብስብ',
      subtitle: 'የተመረጡ ዝርዝሮች',
      items: [
        { date: 'ኬክ እና ፍራፍሬ', caption: 'ጣፋጭ ሚኒማሊስት ማስጌጫ' },
        { date: 'ሞኖክሮም', caption: 'ጊዜ የማይሽረው የከተማ ምስል' },
      ],
    },
    rsvp: {
      heading: 'R.S.V.P.',
      subtitle: 'በትህትና ምላሽ ይስጡ',
      deadline: 'እባክዎ እስከ መስከረም 5፣ 2020 ዓ.ም. (September 15, 2027) ያረጋግጡ።',
      mealOptions: ['ክላሲክ የበሬ ስጋ', 'የተጠበሰ ዶሮ በቅመም', 'የጾም / አትክልት ምግብ'],
    },
    footer: {
      message: 'በጭፈራው መድረክ ላይ እንገናኝ።',
      tagline: 'ዘ ኤዲቶሪያል እትም ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  heritage: {
    templateName: 'ሮያል ሄሪቴጅ እትም',
    packageLabel: 'ባህላዊ እትም',
    templateSummary:
      'የወርቅ መጋረጃ መክፈቻ፣ ባለሁለት ቋንቋ ሰላምታ፣ የአልማዝ ቆጣሪ፣ የስጦታ ካርድ እና የጽሑፍ ምኞቶች።',
    meta: { title: 'ሰላም እና ዮሴፍ — ሮያል ሄሪቴጅ ግብዣ' },
    coupleLabel: 'ሰላም እና ዮሴፍ',
    music: { title: 'ሮያል ፕሮሴሽናል' },
    envelope: {
      greeting: 'እንኳን ደስ አለዎት • በአክብሮት ተጋብዘዋል',
      hint: 'ለመግባት ይንኩ',
    },
    hero: {
      eyebrow: 'እንኳን ደስ አለዎት',
      heading: 'ሰላም እና ዮሴፍ',
      signature: 'ሰላም እና ዮሴፍ',
      message:
        'በምስጋና እና በደስታ፣ በጋብቻ ስንዋሃድ እንድትገኙልን ቤተሰቦቻችን በአክብሮት ይጠይቁዎታል።',
    },
    countdown: {
      heading: 'እስክንዋሃድ',
      subtitle: 'እያንዳንዱን በረከት እየቆጠርን',
      eventReminder: 'እሑድ፣ ኅዳር 18፣ 2020 ዓ.ም. (November 28, 2027) • ዩኒቲ ሆል',
    },
    eventsSection: {
      heading: 'የሰርጉ በዓል',
      subtitle: 'ሥርዓት እና ግብዣ',
      events: [
        {
          title: 'የምርቃት ሥርዓት',
          dateDisplay: 'እሑድ፣ ኅዳር 18፣ 2020 ዓ.ም.',
          timeDisplay: 'ጠዋት 11:00 AM',
          venueName: 'ቅዱስ ገብርኤል ካቴድራል',
          address: 'አዲስ አበባ፣ ኢትዮጵያ',
          ctaLabel: 'አቅጣጫ ያግኙ',
        },
        {
          title: 'የምሽት ግብዣ',
          dateDisplay: 'እሑድ፣ ኅዳር 18፣ 2020 ዓ.ም.',
          timeDisplay: 'ምሽት 6:00 PM',
          venueName: 'ዩኒቲ ግራንድ ሆል',
          address: 'ኦልድ ኤርፖርት፣ አዲስ አበባ',
          note: 'ባህላዊ እና ፎርማል አለባበስ ይበረታታል',
          ctaLabel: 'አቅጣጫ ያግኙ',
        },
      ],
      map: {
        heading: 'አድራሻ እና ካርታ',
        subtitle: 'ወደ ግብዣው አቅጣጫ',
        badge: 'ዩኒቲ ግራንድ ሆል',
        venueName: 'ዩኒቲ ግራንድ ሆል',
        address: 'ኦልድ ኤርፖርት፣ አዲስ አበባ፣ ኢትዮጵያ',
        details: 'ባህላዊ ሥርዓት እና የምሽት ግብዣ • ነፃ የመኪና ማቆሚያ',
        ctaLabel: 'በካርታ ክፈት',
      },
    },
    gifts: {
      heading: 'በረከት እና ስጦታዎች',
      subtitle: 'መገኘትዎ ትልቁ ስጦታችን ነው',
      message:
        'አብረውን ማክበርዎ ብቻ በቂ ነው። ከሩቅ በረከት መላክ ለምትፈልጉ፡',
      details: [
        { label: 'ንግድ ባንክ (ማሳያ)', accountName: 'የሰላም እና ዮሴፍ ቤተሰብ ሂሳብ' },
        { label: 'ሞባይል ዋሌት (ማሳያ)', accountName: 'ሰላም እና ዮሴፍ' },
      ],
    },
    guestbook: {
      heading: 'ምርቃትዎን ይላኩ',
      subtitle: 'ለሰላም እና ዮሴፍ ሞቅ ያለ ጸሎት ወይም ማስታወሻ ይተዉ',
      deliveryLabel: 'በቀጥታ ለሙሽሮቹ ይላካል',
      quickWishes: [
        '🕊️ ጋብቻችሁ ለዘላለም የተባረከ ይሁን!',
        '✨ ሰላም፣ ፍቅር እና ብልጽግና እመኝላችኋለሁ!',
        '❤️ እንኳን ደስ አላችሁ ሰላም እና ዮሴፍ!',
      ],
    },
    footer: {
      message: 'በፍቅር፣ በምስጋና እና በሞቀ ምርቃት።',
      tagline: 'ሮያል ሄሪቴጅ እትም ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  savethedate: {
    templateName: 'ሚድናይት ፍሎራል ሴቭ ዘ ዴት',
    packageLabel: 'ስታርተር',
    templateSummary: 'የምሽት አበባ ሽፋን፣ የሙሽሮች መገለጫ፣ Google ካሌንደር፣ .ics ማውረድ፣ ቆጣሪ እና የቦታ ሊንክ።',
    meta: { title: 'ሳራ እና ዮናስ — ፍሎራል ሴቭ ዘ ዴት' },
    coupleLabel: 'ሳራ እና ዮናስ',
    hero: {
      eyebrow: 'ቀኑን ይያዙ',
      heading: 'ሳራ እና ዮናስ',
      signature: 'ሳራ እና ዮናስ',
      message: 'ልንጋባ ነው! ቀኑን በካሌንደርዎ ይያዙ እና አብረውን ለማክበር ይዘጋጁ።',
    },
    countdown: {
      heading: 'ቆጠራ',
      subtitle: 'እስከ ታላቁ ቀናችን',
      eventReminder: 'ቅዳሜ፣ መስከረም 8፣ 2020 ዓ.ም. • ስካይላይት ቴራስ',
    },
    couple: {
      heading: 'ሙሽሮቹን ይተዋወቁ',
      subtitle: 'ሁለት ልቦች፣ አንድ ቃል ኪዳን',
      groom: {
        name: 'ዮናስ',
        role: 'ሙሽራው',
        quote: 'ጸጥ ያለ መገኘት፣ ዘላለማዊ ፍቅር እና እያንዳንዱን ምሽት የማይረሳ የሚያደርግ ጓደኛ።',
      },
      bride: {
        name: 'ሳራ',
        role: 'ሙሽሪት',
        quote: 'ሞቅ ያለ ሳቅ፣ ጸጋ እና እያንዳንዱን የጋራ ሕልም ወደ ዘላለማዊ ቤት የመቀየር ደስታ።',
      },
    },
    calendarEvent: {
      title: 'ሳራ እና ዮናስ — የሰርግ በዓል',
      location: 'ስካይላይት ቴራስ፣ ቦሌ፣ አዲስ አበባ፣ ኢትዮጵያ',
      description: 'የሳራ እና ዮናስን የሰርግ ቀን ይያዙ! ሙሉ ግብዣ በቅርቡ ይላካል።',
      monthLabel: 'መስከረም / September',
    },
    eventsSection: {
      heading: 'ቦታው',
      subtitle: 'የምናከብርበት ስፍራ',
      events: [
        {
          title: 'የሰርግ በዓል',
          dateDisplay: 'ቅዳሜ፣ መስከረም 8፣ 2020 ዓ.ም.',
          timeDisplay: '3:00 PM',
          venueName: 'ስካይላይት ቴራስ',
          address: 'ቦሌ ክፍለ ከተማ፣ አዲስ አበባ፣ ኢትዮጵያ',
          ctaLabel: 'አድራሻ',
        },
      ],
    },
    footer: {
      message: 'ቀኑን ይያዙ — መደበኛ ግብዣ በቅርቡ ይደርስዎታል።',
      tagline: 'ሚድናይት ሴቭ ዘ ዴት ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  tilet: {
    templateName: 'ጥበብ እና ሐበሻ ዘመናዊ',
    packageLabel: 'ፕሪሚየር',
    templateSummary:
      'ሙሉ ባለሁለት ቋንቋ (EN/አማ)፣ ብርሃን/ጨለማ፣ ድርብ ካሌንደር፣ የጥለት መክፈቻ፣ RSVP፣ ስጦታ እና መዝገብ።',
    meta: { title: 'ቢለን እና ልዑል — ጥበብ እና ሐበሻ ዘመናዊ' },
    coupleLabel: 'ቢለን እና ልዑል',
    envelope: { greeting: 'እንኳን ደስ አለዎት', hint: 'ለመክፈት ይንኩ' },
    hero: { signature: 'ቢለን እና ልዑል', heading: 'ቢለን እና ልዑል' },
    countdown: { eventReminder: 'ጥር 13፣ 2020 ዓ.ም. • January 22, 2028 • አዲስ አበባ' },
    eventsSection: {
      map: {
        venueName: 'ሸማ ግላስ ፓቪሊዮን',
        address: 'ቦሌ መድኃኔዓለም፣ አዲስ አበባ',
      },
    },
    footer: {
      message: 'በምስጋና፣ በደስታ እና በሞቀ የኢትዮጵያ እንግዳ ተቀባይነት።',
      tagline: 'ጥበብ እና ሐበሻ ዘመናዊ ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  meskel: {
    templateName: 'አደይ አበባ ቤንቶ',
    packageLabel: 'ሲግኔቸር',
    templateSummary: 'ዘመናዊ ቤንቶ ግሪድ፣ የመስቀል አበባ ቅርጾች፣ EN/አማ፣ ብርሃን/ጨለማ፣ ካርታ እና RSVP።',
    meta: { title: 'ራሄል እና ዳዊት — አደይ አበባ ቤንቶ' },
    coupleLabel: 'ራሄል እና ዳዊት',
    hero: { signature: 'ራሄል እና ዳዊት', heading: 'ራሄል እና ዳዊት' },
    countdown: { eventReminder: 'መስከረም 14፣ 2020 ዓ.ም. • Sep 25, 2027' },
    eventsSection: {
      map: {
        venueName: 'ሃይላንድ ቴራስ',
        address: 'ካዛንቺስ፣ አዲስ አበባ',
      },
    },
    footer: {
      message: 'ፍቅርን በሙሉ አበባ ላይ እናክብር።',
      tagline: 'አደይ አበባ ቤንቶ ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  jebena: {
    templateName: 'ቡና እና ጥቅል መምረጫ',
    packageLabel: 'መምረጫ',
    templateSummary: 'የጀበና እና ሰፌድ ሚኒማል ካርድ ከቀጥታ 5-ደረጃ የጥቅል መምረጫ ጋር።',
    meta: { title: 'ሊያ እና ናትናኤል — ቡና እና ጥቅል ስቱዲዮ' },
    coupleLabel: 'ሊያ እና ናትናኤል',
    hero: { signature: 'ሊያ እና ናትናኤል', heading: 'ሊያ እና ናትናኤል' },
    countdown: { eventReminder: 'ታኅሣሥ 8፣ 2020 ዓ.ም. • Dec 18, 2027' },
    eventsSection: {
      map: {
        venueName: 'ፒያሳ ኮርትያርድ ሆል',
        address: 'ፒያሳ፣ አዲስ አበባ',
      },
    },
    footer: {
      message: 'ከቀላል ካርድ እስከ ሙሉ ጥቅል — ለእርስዎ ሰርግ የተዘጋጀ።',
      tagline: 'ቡና እና ሊነን ጥቅል መምረጫ',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  axum: {
    templateName: 'አክሱም ሳንድስቶን ሬይል',
    packageLabel: 'ሥነ-ሕንጻ',
    templateSummary: 'ቋሚ የግራ ምስል ፓነል፣ የሚንሸራተት ጆርናል፣ የአክሱም ሐውልት ቅርጽ፣ EN/አማ እና ብርሃን/ጨለማ።',
    meta: { title: 'መቅደስ እና አቤል — አክሱም ሳንድስቶን ሬይል' },
    coupleLabel: 'መቅደስ እና አቤል',
    hero: {
      eyebrow: 'ሥነ-ሕንጻዊ እትም',
      heading: 'መቅደስ እና አቤል',
      signature: 'መቅደስ እና አቤል',
      message: 'በቅርስ ላይ የተመሠረተ፣ በዘመናዊ ሚዛን የተዘጋጀ።',
    },
    countdown: { eventReminder: 'ኅዳር 4፣ 2020 ዓ.ም. • Nov 14, 2027' },
    eventsSection: {
      map: {
        venueName: 'አክሱማይት ስቶን ሆል',
        address: 'ቦሌ፣ አዲስ አበባ',
      },
    },
    footer: {
      message: 'ይህን ልዩ ቀን ከእናንተ ጋር በመጋራታችን ክብር ይሰማናል።',
      tagline: 'አክሱም ሳንድስቶን ሬይል ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  zema: {
    templateName: 'ዜማ ኢንዲጎ ካርድ ዴክ',
    packageLabel: 'ምዕራፋዊ ዴክ',
    templateSummary: 'በታብ የሚቀያየር የካርድ ዴክ፣ የዜማ መስመሮች፣ EN/አማ፣ ብርሃን/ጨለማ እና RSVP።',
    meta: { title: 'ጽዮን እና ዳዊት — ዜማ ካርድ ዴክ' },
    coupleLabel: 'ጽዮን እና ዳዊት',
    hero: {
      eyebrow: 'ምዕራፋዊ ካርድ ዴክ',
      heading: 'ጽዮን እና ዳዊት',
      signature: 'ጽዮን እና ዳዊት',
      message: 'የሰርጋችንን እያንዳንዱን ምዕራፍ እንደ ዘመናዊ መጽሐፍ በቀላሉ ይገልብጡ።',
    },
    countdown: { eventReminder: 'ጥቅምት 12፣ 2020 ዓ.ም. • Oct 23, 2027' },
    eventsSection: {
      map: {
        venueName: 'ሃርመኒ ኮንሰርት ሆል',
        address: 'ኦልድ ኤርፖርት፣ አዲስ አበባ',
      },
    },
    gallery: {
      items: [
        { date: 'ምዕራፍ 1', caption: 'ወርቃማ ከሰዓት' },
        { date: 'ምዕራፍ 2', caption: 'ለስላሳ ሻማ ብርሃን' },
        { date: 'ምዕራፍ 3', caption: 'ጸጥ ያለ ቃል ኪዳን' },
      ],
    },
    footer: {
      message: 'እያንዳንዱ የጋራ ወቅትዎ እንደ ጣፋጭ ዜማ ይሁን።',
      tagline: 'ዜማ ኢንዲጎ ካርድ ዴክ ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
  lalibela: {
    templateName: 'ላሊበላ አደባባይ ብሮድሺት',
    packageLabel: 'ዘመናዊ ቅርስ',
    templateSummary: 'ባለ ሦስት አርክ ኮላጅ ሽፋን፣ ባለ 2 ዓምድ ብሮድሺት ግሪድ፣ EN/አማ እና ብርሃን/ጨለማ።',
    meta: { title: 'ቅድስት እና ያሬድ — ላሊበላ አደባባይ' },
    coupleLabel: 'ቅድስት እና ያሬድ',
    hero: {
      eyebrow: 'የሰርግ ብሮድሺት እትም',
      heading: 'ቅድስት እና ያሬድ',
      signature: 'ቅድስት እና ያሬድ',
      message: 'የተቀደሰ ቃል ኪዳን፣ የድንጋይ ቅርስ ውበት እና የቤተሰብ ደስታ በዓል።',
    },
    countdown: { eventReminder: 'ታኅሣሥ 29፣ 2020 ዓ.ም. • Jan 8, 2028' },
    eventsSection: {
      map: {
        venueName: 'ኮርትያርድ ቴራኮታ ሆል',
        address: 'ካዛንቺስ፣ አዲስ አበባ',
      },
    },
    gallery: {
      items: [
        { date: 'ምስል 1', caption: 'የጠዋት ብርሃን' },
        { date: 'ምስል 2', caption: 'ሙሽሮቹ' },
        { date: 'ምስል 3', caption: 'የምሽት ድምቀት' },
      ],
    },
    footer: {
      message: 'ከቤተሰቦቻችን በፍቅር እና በዘላለማዊ ምርቃት።',
      tagline: 'ላሊበላ አደባባይ ብሮድሺት ቴምፕሌት',
      brandName: STUDIO_BRAND.nameAm,
    },
  },
};

const AM_ELA_KAL_OVERRIDE: DeepPartial<InvitationConfig> = {
  templateName: 'ኤስፕሬሶ እና ወርቅ ሲግኔቸር',
  meta: { title: 'የኤላ እና ቃል ሰርግ' },
  coupleLabel: 'ኤላ እና ቃል',
  music: { title: 'መዝሙር' },
  envelope: { hint: 'ለመክፈት ይንኩ' },
  hero: {
    heading: 'ልንጋባ ነው',
    message:
      'ከቤተሰቦቻችን ጋር በመሆን፣ ፍቅራችንን እና የዘላለም ሕይወታችንን መጀመሪያ አብረውን እንዲያከብሩ በደስታ ጋብዘንዎታል።',
    signature: 'ኤላ እና ቃል',
  },
  countdown: {
    heading: 'ቀኑን ይያዙ',
    subtitle: 'እስከ ልዩ ቀናችን የቀረው ቆጣሪ ተጀምሯል!',
    eventReminder: 'እሑድ፣ ጥር 16፣ 2019 ዓ.ም. (Jan 24, 2027) • መካኒሳ አቦ ቤተክርስቲያን',
  },
  couple: {
    heading: 'ሙሽራው እና ሙሽሪት',
    subtitle: 'ሁለት ነፍሶች፣ አንድ ልብ፣ የዘላለም ፍቅር',
    groom: {
      name: 'ኤላ',
      role: 'ሙሽራው',
      quote: 'ጥንካሬ፣ ጽናት እና ፍቅር — እጇን ለዘላለም ለመያዝ ተባርኬያለሁ።',
    },
    bride: {
      name: 'ቃል',
      role: 'ሙሽሪት',
      quote: 'በጸጋ፣ በደስታ እና በውበት የተሞላ ልብ — ይህን የተባረከ ጉዞ አብረን ለመጀመር ዝግጁ ነኝ።',
    },
  },
  eventsSection: {
    heading: 'የሰርጉ በዓል',
    subtitle: 'በልዩ ቀናችን ይቀላቀሉን',
    events: [
      {
        title: 'ሥርዓቱ',
        dateDisplay: 'እሑድ፣ ጥር 16፣ 2019 ዓ.ም. (Jan 24, 2027)',
        timeDisplay: 'ጠዋት 5:00 LT',
        venueName: 'መካኒሳ አቦ ቤተክርስቲያን',
        address: 'ሌሶቶ መንገድ፣ አዲስ አበባ፣ ኢትዮጵያ',
        ctaLabel: 'አቅጣጫ ያግኙ',
      },
    ],
    map: {
      heading: 'አድራሻ እና ካርታ',
      subtitle: 'ወደ በዓላችን የሚያመራ መንገድ',
      badge: 'መካኒሳ አቦ ቤተክርስቲያን',
      venueName: 'መካኒሳ አቦ ቤተክርስቲያን',
      address: 'ሌሶቶ መንገድ፣ አዲስ አበባ፣ ኢትዮጵያ',
      details: 'ሥርዓቱ 5:00 LT ይጀምራል • እሑድ ጥር 16 • የመኪና ማቆሚያ አለ',
      ctaLabel: 'በካርታ ክፈት',
    },
  },
  gallery: {
    heading: 'ትዝታዎቻችን',
    subtitle: 'ከጉዟችን ጥቂት ቅጽበቶች',
    items: [
      { date: 'ሚያዝያ 2022' },
      { date: 'ሐምሌ 2023' },
      { date: 'ጥቅምት 2024' },
      { date: 'የካቲት 2025' },
      { date: 'ግንቦት 2026' },
      { date: 'ግንቦት 2026' },
      { date: 'ግንቦት 2026' },
      { date: 'መስከረም 2026' },
      { date: 'ጥር 2027' },
      { date: 'ጥር 2027' },
      { date: 'ጥር 2027' },
      { date: 'ጥር 2027' },
      { date: 'ጥር 2027' },
      { date: 'ጥር 2027' },
    ],
  },
  guestbook: {
    heading: 'የእንግዳ መዝገብ',
    subtitle: 'ለኤላ እና ቃል መልካም ምኞትዎን እና ትዝታዎችዎን ያጋሩ',
    deliveryLabel: 'በቀጥታ ለኤላ እና ቃል ይደርሳል',
    quickWishes: [
      '✨ የዘላለም ፍቅር እና ደስታ እመኝላችኋለሁ!',
      '🥂 ለዘላለማዊ ሕይወታችሁ መልካም ምኞት!',
      '🕊️ እግዚአብሔር ጋብቻችሁን አብዝቶ ይባርክ!',
      '❤️ ልባዊ እንኳን ደስ አላችሁ ኤላ እና ቃል!',
    ],
  },
  footer: {
    message: 'አብረን ለማክበር በጉጉት እንጠብቃለን።',
    tagline: 'በፍቅር የተዘጋጀ',
  },
};
// #endregion

// #region Safe Recursive Merge Helper
function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function mergeArray(baseArr: unknown[], patchArr: unknown[]): unknown[] {
  return baseArr.map((item, idx) => {
    const patchItem = patchArr[idx];
    if (patchItem === undefined) return item;
    if (isPlainObject(item) && isPlainObject(patchItem)) {
      return mergeDeep(item, patchItem);
    }
    return patchItem;
  });
}

function mergeDeep(
  base: Record<string, unknown>,
  patch: Record<string, unknown>
): Record<string, unknown> {
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(patch)) {
    const patchVal = patch[key];
    if (patchVal === undefined) continue;
    const baseVal = base[key];
    if (Array.isArray(baseVal) && Array.isArray(patchVal)) {
      result[key] = mergeArray(baseVal, patchVal);
    } else if (isPlainObject(baseVal) && isPlainObject(patchVal)) {
      result[key] = mergeDeep(baseVal, patchVal);
    } else {
      result[key] = patchVal;
    }
  }
  return result;
}

/**
 * Returns the invitation config localized to the active language (`en` or `am`).
 */
export function localizeInvitationConfig(
  config: InvitationConfig,
  locale: LocaleCode,
  isRealClient = false
): InvitationConfig {
  if (locale === 'en') return config;
  const override = isRealClient
    ? AM_ELA_KAL_OVERRIDE
    : config.id
      ? AM_TEMPLATE_OVERRIDES[config.id]
      : undefined;
  if (!override) return config;
  return mergeDeep(
    config as unknown as Record<string, unknown>,
    override as Record<string, unknown>
  ) as unknown as InvitationConfig;
}
// #endregion
