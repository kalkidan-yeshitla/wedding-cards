import type { LocaleCode } from '../../types/cultural';

// #region Shared UI Copy Dictionary (All Templates & Components)
export const UI_COPY = {
  countdown: {
    days: { en: 'Days', am: 'ቀናት' },
    hours: { en: 'Hours', am: 'ሰዓታት' },
    minutes: { en: 'Minutes', am: 'ደቂቃዎች' },
    seconds: { en: 'Seconds', am: 'ሰከንዶች' },
    minsShort: { en: 'Mins', am: 'ደቂቃ' },
    secsShort: { en: 'Secs', am: 'ሰከንድ' },
    gardenLabel: {
      en: 'Counting Down To Garden Vows',
      am: 'እስከ የአትክልት ሥርዓቱ የቀረው ጊዜ',
    },
  },
  eventDetails: {
    date: { en: 'Date', am: 'ቀን' },
    time: { en: 'Time', am: 'ሰዓት' },
    location: { en: 'Location', am: 'ቦታ' },
    getDirections: { en: 'Get Directions', am: 'አቅጣጫ ያግኙ' },
  },
  guestbook: {
    penHeader: {
      en: 'Pen a Message & Share a Moment',
      am: 'መልዕክት ይጻፉ እና ትዝታ ያጋሩ',
    },
    deliveredFallback: {
      en: 'Delivered directly to',
      am: 'በቀጥታ የሚደርስለት',
    },
    yourName: { en: 'Your Name', am: 'ስምዎ' },
    namePlaceholder: {
      en: 'e.g. Aunt Sarah, David & Mary...',
      am: 'ምሳሌ፡ አክስት ሳራ፣ ዳዊት እና ማርያም...',
    },
    blessingLabel: { en: 'Your Blessing or Note', am: 'ምርቃትዎ ወይም መልዕክትዎ' },
    optional: { en: '(optional)', am: '(አማራጭ)' },
    messagePlaceholder: {
      en: 'Share your love, memories, or prayers for our new beginning...',
      am: 'ለአዲሱ ሕይወታችን ፍቅርዎን፣ ትዝታዎን ወይም ጸሎትዎን ያጋሩ...',
    },
    messageWithPhotoPlaceholder: {
      en: 'Add an optional note with your photo...',
      am: 'ከፎቶዎ ጋር አጭር ማስታወሻ ያክሉ (አማራጭ)...',
    },
    quickWishes: { en: 'Quick wishes:', am: 'ፈጣን ምኞቶች፡' },
    attachPhoto: {
      en: 'Attach a Photo for the Couple',
      am: 'ለሙሽሮቹ ፎቶ ያያይዙ',
    },
    clickToUpload: {
      en: 'Click to snap or upload',
      am: 'ለማንሳት ወይም ለመጫን ይጫኑ',
    },
    aPhoto: { en: 'a photo', am: 'ፎቶ' },
    uploadHint: {
      en: 'Selfies, venue snapshots & candid wedding moments (JPG, PNG, HEIC)',
      am: 'ሰልፊ፣ የቦታ ፎቶዎች እና የደስታ ትዝታዎች (JPG, PNG, HEIC)',
    },
    photoAttached: { en: 'Photo Attached', am: 'ፎቶ ተያይዟል' },
    removePhoto: { en: 'Remove photo', am: 'ፎቶውን አስወግድ' },
    invalidImage: {
      en: 'Please select a valid image file (JPG, PNG, WEBP, etc.)',
      am: 'እባክዎ ትክክለኛ የፎቶ ፋይል ይምረጡ (JPG, PNG, WEBP...)',
    },
    uploadingPhoto: { en: 'Uploading Photo...', am: 'ፎቶ በመላክ ላይ...' },
    sending: { en: 'Sending...', am: 'በመላክ ላይ...' },
    sendWishPhoto: { en: 'Send Wish & Photo', am: 'ምኞትና ፎቶ ላክ' },
    signGuestbook: { en: 'Sign Guestbook', am: 'በመዝገቡ ይመዝገቡ' },
    thankYouWish: {
      en: 'Thank you! Your wish has been sent to the couple.',
      am: 'እናመሰግናለን! መልዕክትዎ ለሙሽሮቹ ተልኳል።',
    },
    thankYouWishPhoto: {
      en: 'Thank you! Your wish and photo have been sent to the couple.',
      am: 'እናመሰግናለን! መልዕክትዎ እና ፎቶዎ ለሙሽሮቹ ተልከዋል።',
    },
  },
  footer: {
    craftedBy: { en: 'Crafted by', am: 'የተዘጋጀው በ' },
  },
  music: {
    nowPlaying: { en: 'Now Playing', am: 'በመጫወት ላይ' },
    playMusic: { en: 'Play Music', am: 'ሙዚቃ አጫውት' },
    pauseAria: { en: 'Pause wedding music', am: 'ሙዚቃውን አቁም' },
    playAria: { en: 'Play wedding music', am: 'ሙዚቃውን አጫውት' },
  },
  demoSwitcher: {
    button: { en: 'Templates', am: 'ቴምፕሌቶች' },
    heading: { en: 'Template Showcase', am: 'የቴምፕሌት ማሳያ' },
    allTab: { en: 'All', am: 'ሁሉም' },
    weddingsTab: { en: 'Weddings', am: 'ሠርግ' },
    graduationsTab: { en: 'Graduations', am: 'ምረቃ' },
    bridalShowerTab: { en: 'Bridal', am: 'ብራይዳል ሻወር' },
    birthdaysTab: { en: 'Birthdays', am: 'ልደት' },
    babyTab: { en: 'Baby & Kiristina', am: 'ክርስትና' },
    confessionsTab: { en: 'Confessions', am: 'የፍቅር ቃል' },
    proposalsTab: { en: 'Proposals', am: 'የጋብቻ ጥያቄ' },
    corporateTab: { en: 'Corporate', am: 'የድርጅት' },
    replayIntro: { en: 'Replay Intro', am: 'መክፈቻውን ድገም' },
    copyLink: { en: 'Copy Link', am: 'ሊንኩን ቅዳ' },
    copied: { en: 'Copied', am: 'ተቀድቷል' },
  },
  editorial: {
    issueNo: { en: 'Issue No. 01', am: 'እትም ቁጥር 01' },
    weddingIssue: { en: 'The Wedding Issue', am: 'የሰርጉ ልዩ እትም' },
    rsvpNow: { en: 'RSVP Now', am: 'RSVP ያረጋግጡ' },
    threeMoments: {
      en: 'Three moments that led to forever.',
      am: 'ወደ ዘላለማዊ ፍቅር ያደረሱ ሦስት ምዕራፎች።',
    },
    spreadNote: {
      en: 'Curated frames capturing the elegance, quiet joy, and warmth of our celebration.',
      am: 'የበዓላችንን ውበት፣ ደስታ እና ሙቀት የሚያሳዩ የተመረጡ ፎቶዎች።',
    },
    fullName: { en: 'Full Name *', am: 'ሙሉ ስም *' },
    namePlaceholder: { en: 'Your name', am: 'ስምዎ' },
    attendance: { en: 'Attendance', am: 'ምላሽ' },
    accepts: { en: 'Joyfully Accepts', am: 'በደስታ እገኛለሁ' },
    declines: { en: 'Regretfully Declines', am: 'በሚያሳዝን ሁኔታ አልችልም' },
    guests: { en: 'Guests', am: 'የእንግዳ ብዛት' },
    mealPreference: { en: 'Meal Preference', am: 'የምግብ ምርጫ' },
    noteOptional: { en: 'Note (Optional)', am: 'ማስታወሻ (አማራጭ)' },
    notePlaceholder: {
      en: 'Allergies, song requests, or a short wish...',
      am: 'አለርጂ፣ የዘፈን ጥያቄ ወይም አጭር ምኞት...',
    },
    submitting: { en: 'Submitting...', am: 'በመላክ ላይ...' },
    confirmAttendance: { en: 'Confirm Attendance', am: 'መገኘትዎን ያረጋግጡ' },
    updateResponse: { en: 'Update Response', am: 'ምላሽዎን ያስተካክሉ' },
    declineNote: {
      en: 'We will miss you and appreciate your warm thoughts.',
      am: 'በቦታው ባይገኙም መልካም ምኞትዎን እናደንቃለን።',
    },
    guestWord: { en: 'Guest', am: 'እንግዳ' },
    guestsWord: { en: 'Guests', am: 'እንግዶች' },
  },
  heritage: {
    inTheName: {
      en: 'In The Name Of Love & Family',
      am: 'በፍቅር እና በቤተሰብ ስም',
    },
    copy: { en: 'Copy', am: 'ቅዳ' },
    copied: { en: 'Copied', am: 'ተቀድቷል' },
  },
  saveTheDate: {
    saveToCalendar: { en: 'Save to Calendar', am: 'በካሌንደር ይመዝግቡ' },
    scrollDown: { en: 'Scroll Down', am: 'ወደ ታች ይውረዱ' },
    markYourCalendar: { en: 'Mark Your Calendar', am: 'ቀኑን ይያዙ' },
    saveGoogleCalendar: {
      en: 'Save to Google Calendar',
      am: 'በGoogle ካሌንደር አስቀምጥ',
    },
    downloadIcs: {
      en: 'Apple / Outlook (.ics)',
      am: 'Apple / Outlook (.ics)',
    },
    shareDate: { en: 'Share Date', am: 'ቀኑን አጋራ' },
    linkCopied: { en: 'Link Copied', am: 'ሊንኩ ተቀድቷል' },
    formalFollow: {
      en: 'Formal invitation with full schedule to follow.',
      am: 'ሙሉ መርሐ ግብር ያለው መደበኛ ግብዣ በቅርቡ ይደርስዎታል።',
    },
    weekdays: {
      en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      am: ['እሑ', 'ሰኞ', 'ማክ', 'ረቡ', 'ሐሙ', 'ዓር', 'ቅዳ'],
    },
  },
  waxSeal: {
    subtitle: {
      en: 'A celebration of love in bloom',
      am: 'በአበባ የደመቀ የፍቅር በዓል',
    },
  },
};

export function pickText(
  pair: { en: string; am: string },
  locale: LocaleCode
): string {
  return pair[locale];
}
// #endregion
