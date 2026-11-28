import type { L10n, Locale } from "./types";

export const t = (v: L10n | undefined | null, l: Locale) => (v ? v[l] || v.en : "");

const en = {
  brand: "Weekend Riyadh",
  tagline: "What's on in Riyadh, today and every day",
  nav: { today: "Today", explore: "Explore", places: "Places", areas: "Areas", metro: "Metro", planner: "Planner", saved: "Saved", business: "For venues", admin: "Admin", signIn: "Sign in", signOut: "Sign out", account: "Account" },
  scope: { now: "Now", today: "Today", tomorrow: "Tomorrow", week: "This week", weekend: "Weekend", date: "Pick a date", all: "All upcoming" },
  home: {
    eyebrow: "Riyadh · updated every morning",
    title: "Where to today, Riyadh?",
    titleAr: "وين نروح اليوم؟",
    sub: "Events, places and free things to do across the city, checked by people who live here.",
    searchPh: "Try “free tonight”, “kids”, “Diriyah”",
    happeningNow: "Happening now",
    liveCount: (n: number) => `${n} on right now`,
    picks: "Picked for today",
    dayStrip: "The next 7 days",
    free: "Free this week",
    areas: "Explore by area",
    metro: "Go by metro",
    metroSub: "Find what's inside each station, a short walk away, or a quick ride from the exit.",
    planner: "Plan my day",
    plannerSub: "Tell us your budget, who's coming and when. Get a full plan with timings, food and backup options.",
    plannerCta: "Build my plan",
    categories: "What are you in the mood for?",
    newsletter: "The Thursday guide",
    newsletterSub: "One email every Thursday with the best of the weekend ahead. Free, no spam.",
    subscribe: "Subscribe",
    seeAll: "See all",
    updated: (time: string, n: number) => `Updated ${time} today · ${n} listings`,
    thingsOn: (n: number) => `${n} things on`
  },
  card: { free: "Free", from: (n: number) => `From SAR ${n}`, tba: "Price TBA", until: (s: string) => `until ${s}`, live: "On now", timeTBA: "Time TBA", daily: "Daily", openNow: "Open now", closed: "Closed now", walk: (n: number) => `${n} min walk` },
  filters: { title: "Filters", when: "When", category: "Category", area: "Area", freeOnly: "Free only", metroOnly: "Near metro", clear: "Clear", results: (n: number) => `${n} results`, sort: "Sort", soonest: "Soonest", popular: "Popular", search: "Search" },
  event: { when: "When", where: "Where", price: "Price", organizer: "Organizer", book: "Book tickets", share: "Share on WhatsApp", calendar: "Add to Google Calendar", ics: "Download .ics", directions: "Directions", save: "Save", saved: "Saved", source: "Source", checked: (d: string) => `Facts checked ${d}`, nearby: "Nearby", metro: "Getting there by metro", similar: "You might also like", report: "Report a problem", copy: "Copy link", copied: "Link copied" },
  place: { hours: "Opening hours", website: "Website", whatsOn: "What's on here", price: "Price" },
  metro: { title: "Riyadh Metro guide", sub: "Six lines, 85 stations. Pick a station to see what's around it.", lines: "Lines", inside: "Inside the station", walk5: "Within a 5 min walk", walk10: "Within a 10 min walk", ride: "Short ride from the exit", none: "Nothing listed here yet.", addYours: "Run a place near this station? Add it.", interchange: "Interchange", search: "Find a station" },
  planner: { title: "Weekend Planner AI", sub: "Describe your outing and get a timed plan with route, food and alternatives.", budget: "Budget (SAR)", who: "Who's coming", when: "When", mood: "Mood", start: "Start time", hours: "How long", go: "Make my plan", ph: "e.g. SAR 300, two kids, Saturday afternoon, something outdoors", plan: "Your plan", alt: "Backup options", total: "Estimated total", again: "Try another plan", carFree: "Metro only, no car", who_opts: { solo: "Just me", couple: "Couple", family: "Family with kids", friends: "Friends" } },
  saved: { title: "Saved", empty: "Nothing saved yet. Tap the heart on any event or place to keep it here.", signin: "Sign in to sync your saves across devices." },
  auth: { signIn: "Sign in", signUp: "Create account", email: "Email", password: "Password", name: "Name", role: "I am", roleUser: "Going out", roleVenue: "A venue or organizer", haveAccount: "Already have an account?", noAccount: "New here?", wrong: "Email or password is wrong.", exists: "That email already has an account. Sign in instead." },
  footer: { about: "A city guide that answers “what should we do?” every day.", credits: "Photo credits", sources: "Listings link to their sources. Prices and times can change; check before you go.", rights: "Prototype" },
  common: { loading: "Loading…", error: "Something went wrong. Try again.", save: "Save", cancel: "Cancel", back: "Back", more: "Show more", minutes: "min", sar: "SAR", today: "Today", tomorrow: "Tomorrow" }
};

type Dict = typeof en;

const ar: Dict = {
  brand: "ويكند الرياض",
  tagline: "وش فيه في الرياض، اليوم وكل يوم",
  nav: { today: "اليوم", explore: "استكشف", places: "أماكن", areas: "الأحياء", metro: "المترو", planner: "المخطط", saved: "المحفوظة", business: "للأماكن", admin: "الإدارة", signIn: "دخول", signOut: "خروج", account: "الحساب" },
  scope: { now: "الآن", today: "اليوم", tomorrow: "بكرة", week: "هالأسبوع", weekend: "الويكند", date: "اختر تاريخ", all: "كل القادم" },
  home: {
    eyebrow: "الرياض · يتحدث كل صباح",
    title: "وين نروح اليوم؟",
    titleAr: "Where to today, Riyadh?",
    sub: "فعاليات وأماكن وأشياء مجانية في كل المدينة، يراجعها ناس عايشين هنا.",
    searchPh: "جرّب «مجاني الليلة»، «أطفال»، «الدرعية»",
    happeningNow: "يحدث الآن",
    liveCount: (n: number) => `${n} فعالية شغالة الحين`,
    picks: "اختياراتنا لليوم",
    dayStrip: "الأيام السبعة الجاية",
    free: "مجاني هالأسبوع",
    areas: "استكشف حسب الحي",
    metro: "روح بالمترو",
    metroSub: "اعرف وش داخل كل محطة، وش قريب مشيًا، أو مشوار قصير من المخرج.",
    planner: "خطط يومي",
    plannerSub: "قل لنا ميزانيتك ومين معك ومتى. نعطيك خطة كاملة بالأوقات والأكل والبدائل.",
    plannerCta: "سوّ لي خطة",
    categories: "وش مزاجك اليوم؟",
    newsletter: "دليل الخميس",
    newsletterSub: "إيميل واحد كل خميس بأفضل ما في الويكند. مجاني وبدون إزعاج.",
    subscribe: "اشترك",
    seeAll: "عرض الكل",
    updated: (time: string, n: number) => `تحديث اليوم ${time} · ${n} إدراج`,
    thingsOn: (n: number) => `${n} فعالية`
  },
  card: { free: "مجاني", from: (n: number) => `من ${n} ريال`, tba: "السعر لاحقًا", until: (s: string) => `حتى ${s}`, live: "شغال الحين", timeTBA: "الوقت لاحقًا", daily: "يوميًا", openNow: "مفتوح الآن", closed: "مغلق الآن", walk: (n: number) => `${n} دقيقة مشي` },
  filters: { title: "الفلاتر", when: "متى", category: "التصنيف", area: "الحي", freeOnly: "المجاني فقط", metroOnly: "قريب من المترو", clear: "مسح", results: (n: number) => `${n} نتيجة`, sort: "الترتيب", soonest: "الأقرب", popular: "الأشهر", search: "بحث" },
  event: { when: "متى", where: "وين", price: "السعر", organizer: "المنظم", book: "احجز التذاكر", share: "شارك بالواتساب", calendar: "أضف لتقويم جوجل", ics: "تنزيل ملف التقويم", directions: "الاتجاهات", save: "احفظ", saved: "محفوظ", source: "المصدر", checked: (d: string) => `تمت مراجعة المعلومات ${d}`, nearby: "قريب منك", metro: "الوصول بالمترو", similar: "ممكن يعجبك", report: "بلّغ عن خطأ", copy: "انسخ الرابط", copied: "تم النسخ" },
  place: { hours: "أوقات العمل", website: "الموقع", whatsOn: "الفعاليات هنا", price: "السعر" },
  metro: { title: "دليل مترو الرياض", sub: "ستة مسارات و85 محطة. اختر محطة لتعرف وش حولها.", lines: "المسارات", inside: "داخل المحطة", walk5: "خلال 5 دقائق مشي", walk10: "خلال 10 دقائق مشي", ride: "مشوار قصير من المخرج", none: "لا يوجد شيء مدرج هنا بعد.", addYours: "عندك مكان قريب من المحطة؟ أضفه.", interchange: "محطة تبادل", search: "ابحث عن محطة" },
  planner: { title: "مخطط الويكند الذكي", sub: "صف طلعتك واحصل على خطة بالأوقات والطريق والأكل والبدائل.", budget: "الميزانية (ريال)", who: "مين معك", when: "متى", mood: "المزاج", start: "وقت البداية", hours: "المدة", go: "سوّ خطتي", ph: "مثال: 300 ريال، طفلين، السبت العصر، شي برا", plan: "خطتك", alt: "بدائل", total: "التكلفة التقريبية", again: "جرّب خطة ثانية", carFree: "بالمترو فقط، بدون سيارة", who_opts: { solo: "لحالي", couple: "شخصين", family: "عائلة مع أطفال", friends: "أصحاب" } },
  saved: { title: "المحفوظة", empty: "ما حفظت شي للحين. اضغط القلب على أي فعالية أو مكان.", signin: "سجّل دخولك لمزامنة المحفوظات بين أجهزتك." },
  auth: { signIn: "تسجيل الدخول", signUp: "إنشاء حساب", email: "البريد الإلكتروني", password: "كلمة المرور", name: "الاسم", role: "أنا", roleUser: "أبي أطلع", roleVenue: "مكان أو منظم فعاليات", haveAccount: "عندك حساب؟", noAccount: "جديد هنا؟", wrong: "البريد أو كلمة المرور غير صحيحة.", exists: "هذا البريد له حساب. سجّل الدخول." },
  footer: { about: "دليل مدينة يجاوب «وش نسوي؟» كل يوم.", credits: "حقوق الصور", sources: "كل إدراج مربوط بمصدره. الأسعار والأوقات قد تتغير؛ تأكد قبل ما تروح.", rights: "نسخة تجريبية" },
  common: { loading: "جاري التحميل…", error: "صار خطأ. حاول مرة ثانية.", save: "حفظ", cancel: "إلغاء", back: "رجوع", more: "عرض المزيد", minutes: "دقيقة", sar: "ريال", today: "اليوم", tomorrow: "بكرة" }
};

export const DICTS: Record<Locale, Dict> = { en, ar };
export type { Dict };
