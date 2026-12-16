export type Language = 'en' | 'my'

type NavLabels = {
  home: string
  celebrations: string
  story: string
}

type LocaleCopy = {
  coupleFirstName: string
  coupleJoiner: string
  coupleSecondName: string
  heroEyebrow: string
  heroLine: string
  heroSub: string
  date: string
  explore: string
  celebrations: string
  celebrationsSub: string
  viewInvite: string
  traditional: string
  reception: string
  locationYangon: string
  locationReception: string
  detailsDate: string
  receptionDate: string
  countdown: string
  days: string
  hours: string
  minutes: string
  seconds: string
  storyKicker: string
  storyTitle: string
  storyText: string
  gallery: string
  thanks: string
  footer: string
  nav: NavLabels
  traditionalFull: string
  receptionFull: string
  monastery: string
  receptionVenue: string
  address: string
  constructionStop: string
  ybsRoutes: string
  receptionAddress: string
  dateYangon: string
  dateReception: string
  timeYangon: string
  timeReception: string
  venue: string
  dateLabel: string
  timeLabel: string
  placeLabel: string
  map: string
  openMap: string
  yangonMapLink: string
  receptionVenueAddress: string
  back: string
  galleryTitle: string
  storyHeading: string
  rsvp: string
  rsvpNote: string
  submitted: string
  name: string
  guestCount: string
  attending: string
  yes: string
  no: string
  submit: string
  wishesKicker: string
  wishesTitle: string
  wishesDescription: string
  wishesListTitle: string
  wishesSampleMessage: string
  wishesSampleName: string
  wishesName: string
  wishesMessage: string
  wishesPlaceholder: string
  wishesSubmit: string
  wishesSuccess: string
  wishesError: string
  wishesEdit: string
  wishesDelete: string
  wishesSave: string
  wishesCancel: string
  wishesDeleteConfirm: string
}

const englishCopy: LocaleCopy = {
  coupleFirstName: 'Lwin Moe Htun',
  coupleJoiner: '&',
  coupleSecondName: 'Myo MarLar',
  heroEyebrow: 'WITH JOY IN OUR HEARTS',
  heroLine: 'Together with our families',
  heroSub: 'We invite you to celebrate the beginning of our forever.',
  date: 'FEBRUARY 11 & 25, 2027',
  explore: 'Explore the celebration',
  celebrations: 'Two celebrations, one story',
  celebrationsSub: 'Join us for two special days as we celebrate our marriage.',
  viewInvite: 'View invitation',
  traditional: 'Yangon Ceremony',
  reception: 'Mawlamyinegyun Wedding Ceremony',
  locationYangon: 'Yangon, Myanmar',
  locationReception: 'Mawlamyinegyun, Myanmar',
  detailsDate: 'FEBRUARY 11, 2027 (Thursday)',
  receptionDate: 'FEBRUARY 25, 2027 (Thursday)',
  countdown: 'COUNTING DOWN TO OUR CELEBRATIONS',
  days: 'Days',
  hours: 'Hours',
  minutes: 'Minutes',
  seconds: 'Seconds',
  storyKicker: 'OUR STORY',
  storyTitle: 'A love that brought us here',
  storyText: 'With gratitude for the people and moments that brought us together, we look forward to celebrating this next chapter with you.',
  gallery: 'A few of our favorite memories',
  thanks: 'Thank you for being part of our story. We cannot wait to celebrate with you.',
  footer: 'WITH LOVE, LWIN MOE HTUN & MYO MARLAR',
  nav: { home: 'Home', celebrations: 'Celebrations', story: 'Our story' },
  traditionalFull: 'Yangon Wedding Ceremony',
  receptionFull: 'Mawlamyinegyun Wedding Ceremony',
  monastery: 'Yangon Ceremony Venue',
  receptionVenue: 'Mawlamyinegyun Wedding Ceremony Venue',
  address: 'Shwehinthar Monastery',
  constructionStop: 'Construction Stop',
  ybsRoutes: 'YBS routes: 4 / 5 / 32 / 33 / 34 / 42 / 76 / 133 / 95',
  receptionAddress: 'Tha Pyay Tun Hall, Mawlamyinegyun, Myanmar',
  dateYangon: 'February 11, 2027 (Thursday)',
  dateReception: 'February 25, 2027 (Thursday)',
  timeYangon: '9:00 AM - 12:00 PM',
  timeReception: '5:00 PM - 8:00 PM',
  venue: 'VENUE',
  dateLabel: 'Date',
  timeLabel: 'Time',
  placeLabel: 'Place',
  map: 'Map',
  openMap: 'Open map directions',
  yangonMapLink: 'Shwe Hin Thar Monastery - Google Maps',
  receptionVenueAddress: 'Tha Pyay Tun Hall, Mawlamyinegyun, Myanmar',
  back: 'Back to home',
  galleryTitle: 'Wedding memories',
  storyHeading: 'A note from the couple',
  rsvp: 'RSVP',
  rsvpNote: 'Please let us know if you can join us.',
  submitted: 'Thank you. Your response has been received.',
  name: 'Your name',
  guestCount: 'Number of guests',
  attending: 'Will you be attending?',
  yes: 'Joyfully accepts',
  no: 'Regretfully declines',
  submit: 'Send response',
  wishesKicker: 'A NOTE FOR THE COUPLE',
  wishesTitle: 'Share a wish with us',
  wishesDescription: 'We would love to hear your thoughts and wishes for our new beginning.',
  wishesListTitle: 'Be the first to leave a wish',
  wishesName: 'Your name',
  wishesMessage: 'Your message',
  wishesPlaceholder: 'Write a message for the couple…',
  wishesSubmit: 'Leave a wish',
  wishesSuccess: 'Thank you! Your wish now appears in the box below.',
  wishesError: 'We could not send your wish. Please try again.',
  wishesSampleMessage: 'Wishing you a lifetime of love and happiness',
  wishesSampleName: 'May',
  wishesEdit: 'Edit your wish',
  wishesDelete: 'Delete your wish',
  wishesSave: 'Save changes',
  wishesCancel: 'Cancel editing',
  wishesDeleteConfirm: 'Delete your wish permanently?',
}

const myanmarCopy: LocaleCopy = {
  ...englishCopy,
  coupleFirstName: 'လွင်မိုးထွန်း',
  coupleJoiner: 'နှင့်',
  coupleSecondName: 'မျိုးမာလာ',
  heroEyebrow: 'မင်္ဂလာသတင်းကောင်း',
  heroLine: 'မိသားစုများနှင့်အတူ',
  heroSub: 'ကျွန်ုပ်တို့၏ မင်္ဂလာအခမ်းအနားသို့ ကြွရောက်ချီးမြှင့်ပါရန် ဖိတ်ကြားအပ်ပါသည်။',
  date: '၂၀၂၇ ဖေဖော်ဝါရီ ၁၁ နှင့် ၂၅ ရက်',
  explore: 'အခမ်းအနားများကို ကြည့်ရန်',
  celebrations: 'အခမ်းအနားနှစ်ရပ်၊ ချစ်ခြင်းတစ်ခု',
  celebrationsSub: 'ကျွန်ုပ်တို့၏ မင်္ဂလာအခမ်းအနားနှစ်ရပ်တွင် ပါဝင်ဆင်နွှဲပေးပါရန် ဖိတ်ခေါ်ပါသည်။',
  viewInvite: 'ဖိတ်စာကြည့်ရန်',
  traditional: 'ရန်ကုန် မင်္ဂလာဆွမ်းကျွေး အခမ်းအနား',
  reception: 'မော်လမြိုင်ကျွန်း မင်္ဂလာအခမ်းအနား',
  locationYangon: 'ရန်ကုန်၊ မြန်မာ',
  locationReception: 'မော်လမြိုင်ကျွန်း၊ မြန်မာ',
  detailsDate: '၂၀၂၇ ဖေဖော်ဝါရီ ၁၁ ရက် (ကြာသပတေးနေ့)',
  receptionDate: '၂၀၂၇ ဖေဖော်ဝါရီ ၂၅ ရက် (ကြာသပတေးနေ့)',
  countdown: 'မင်္ဂလာအခမ်းအနားသို့ ရေတွက်ခြင်း',
  days: 'ရက်',
  hours: 'နာရီ',
  minutes: 'မိနစ်',
  seconds: 'စက္ကန့်',
  storyKicker: 'ကျွန်ုပ်တို့၏ ဇာတ်လမ်း',
  storyTitle: 'အတူတကွ လျှောက်လှမ်းမည့် ဘဝသစ်',
  storyText: 'ကျွန်ုပ်တို့၏ ဘဝသစ်အစတွင် သင်နှင့်အတူ ပျော်ရွှင်စွာ ဆင်နွှဲလိုပါသည်။',
  gallery: 'အမှတ်တရ ဓာတ်ပုံများ',
  thanks: 'ကျွန်ုပ်တို့၏ ဇာတ်လမ်းတွင် ပါဝင်ပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။',
  footer: 'လွင်မိုးထွန်း + မျိုးမာလာ',
  nav: { home: 'ပင်မစာမျက်နှာ', celebrations: 'အခမ်းအနားများ', story: 'ကျွန်ုပ်တို့အကြောင်း' },
  traditionalFull: 'ရန်ကုန် မင်္ဂလာဆွမ်းကျွေး အခမ်းအနား',
  receptionFull: 'မော်လမြိုင်ကျွန်း မင်္ဂလာအခမ်းအနား',
  monastery: 'ရန်ကုန် မင်္ဂလာအခမ်းအနားကျင်းပရာနေရာ',
  receptionVenue: 'မော်လမြိုင်ကျွန်း မင်္ဂလာအခမ်းအနားကျင်းပရာနေရာ',
  address: 'ရွှေဟင်္သာဘုန်းကြီးကျောင်း',
  constructionStop: 'ဆောက်လုပ်ရေးမှတ်တိုင်',
  ybsRoutes: 'YBS ကားလိုင်းများ: 4 / 5 / 32 / 33 / 34 / 42 / 76 / 133 / 95',
  receptionAddress: 'သပြေထွန်း၊ မော်လမြိုင်ကျွန်း၊ မြန်မာ',
  dateYangon: '၂၀၂၇ ဖေဖော်ဝါရီ ၁၁ ရက် (ကြာသပတေးနေ့)',
  dateReception: '၂၀၂၇ ဖေဖော်ဝါရီ ၂၅ ရက် (ကြာသပတေးနေ့)',
  timeYangon: 'နံနက် ၉:၀၀ မှ မွန်းတည့် ၁၂:၀၀ နာရီအထိ',
  timeReception: 'ညနေ ၅:၀၀ မှ ၈:၀၀ နာရီအထိ',
  venue: 'ကျင်းပမည့်နေရာ',
  dateLabel: 'ရက်စွဲ',
  timeLabel: 'အချိန်',
  placeLabel: 'နေရာ',
  map: 'မြေပုံ',
  openMap: 'လမ်းညွှန်မြေပုံဖွင့်ရန်',
  yangonMapLink: 'ရွှေဟင်္သာကျောင်း - Google Maps',
  receptionVenueAddress: 'သပြေထွန်း၊ မော်လမြိုင်ကျွန်း၊ မြန်မာ',
  back: 'ပင်မစာမျက်နှာသို့ ပြန်ရန်',
  galleryTitle: 'မင်္ဂလာအမှတ်တရများ',
  storyHeading: 'မင်္ဂလာမောင်နှံထံမှ စကားလက်ဆောင်',
  rsvp: 'တက်ရောက်နိုင်/မနိုင် အကြောင်းပြန်ရန်',
  rsvpNote: 'တက်ရောက်နိုင်မည်ကို အကြောင်းပြန်ပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။',
  submitted: 'ကျေးဇူးတင်ပါသည်။ သင့်အကြောင်းပြန်စာကို လက်ခံရရှိပါပြီ။',
  name: 'အမည်',
  guestCount: 'ဧည့်သည်အရေအတွက်',
  attending: 'တက်ရောက်နိုင်ပါသလား။',
  yes: 'တက်ရောက်ပါမည်',
  no: 'တက်ရောက်နိုင်မည်မဟုတ်ပါ',
  submit: 'အကြောင်းပြန်ရန်',
  wishesKicker: 'မင်္ဂလာမောင်နှံထံသို့ ဆုမွန်ကောင်း',
  wishesTitle: 'ဆုမွန်ကောင်းလေး ရေးပေးပါ',
  wishesDescription: 'ကျွန်ုပ်တို့၏ ဘဝသစ်အတွက် ဆုမွန်ကောင်းများကို မျှဝေပေးပါ။',
  wishesListTitle: 'ပထမဆုံး ဆုမွန်ကောင်းရေးပေးသူ ဖြစ်လိုက်ပါ',
  wishesName: 'အမည်',
  wishesMessage: 'စာတို',
  wishesPlaceholder: 'မင်္ဂလာမောင်နှံအတွက် စာတိုရေးပါ…',
  wishesSubmit: 'ဆုမွန်ကောင်းပေးရန်',
  wishesSuccess: 'ကျေးဇူးတင်ပါသည်။ သင့်ဆုမွန်ကောင်းကို အောက်တွင် တိုက်ရိုက်ဖော်ပြထားပါသည်။',
  wishesError: 'စာတိုပို့၍မရပါ။ ထပ်မံကြိုးစားကြည့်ပါ။',
  wishesSampleMessage: 'Wishing you a lifetime of love and happiness',
  wishesSampleName: 'May',
  wishesEdit: 'သင့်ဆုမွန်ကောင်းကို ပြင်ဆင်ရန်',
  wishesDelete: 'သင့်ဆုမွန်ကောင်းကို ဖျက်ရန်',
  wishesSave: 'ပြင်ဆင်ချက်များ သိမ်းရန်',
  wishesCancel: 'မပြင်ဆင်တော့ပါ',
  wishesDeleteConfirm: 'သင့်ဆုမွန်ကောင်းကို အပြီးတိုင် ဖျက်မှာ သေချာပါသလား။',
}

export const copy: Record<Language, LocaleCopy> = {
  en: englishCopy,
  my: myanmarCopy,
}

export const galleryImages = [
  '/wedding-gallery-garden.png',
  '/wedding-gallery-chandelier.png',
  '/wedding-gallery-personal.png',
  '/wedding-gallery-portrait.png',
  '/wedding-western-photo.png',
]
