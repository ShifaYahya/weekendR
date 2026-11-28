import type { Area, Category, MetroLine, MetroStation } from "../types";

export const CATEGORIES: Category[] = [
  { slug: "family", name: { en: "Family", ar: "عائلي" }, icon: "Users", tint: "peach" },
  { slug: "kids", name: { en: "Kids", ar: "أطفال" }, icon: "Baby", tint: "mango" },
  { slug: "date-night", name: { en: "Date night", ar: "طلعة لشخصين" }, icon: "Heart", tint: "sorbet" },
  { slug: "outdoor", name: { en: "Outdoor", ar: "في الهواء الطلق" }, icon: "Sun", tint: "mint" },
  { slug: "food", name: { en: "Food & coffee", ar: "أكل وقهوة" }, icon: "Coffee", tint: "peach" },
  { slug: "culture", name: { en: "Culture & heritage", ar: "ثقافة وتراث" }, icon: "Landmark", tint: "lilac" },
  { slug: "arts", name: { en: "Arts", ar: "فنون" }, icon: "Palette", tint: "lilac" },
  { slug: "music", name: { en: "Music", ar: "موسيقى" }, icon: "Music", tint: "sky" },
  { slug: "comedy", name: { en: "Comedy", ar: "كوميديا" }, icon: "Laugh", tint: "mango" },
  { slug: "sports", name: { en: "Sports", ar: "رياضة" }, icon: "Trophy", tint: "sky" },
  { slug: "shopping", name: { en: "Shopping", ar: "تسوق" }, icon: "ShoppingBag", tint: "sorbet" },
  { slug: "tech", name: { en: "Tech & business", ar: "تقنية وأعمال" }, icon: "Cpu", tint: "sky" }
];

export const AREAS: Area[] = [
  { slug: "diriyah", name: { en: "Diriyah", ar: "الدرعية" }, lat: 24.7346, lng: 46.5761,
    blurb: { en: "Mud-brick At-Turaif, Bujairi Terrace restaurants and Wadi Hanifah walks. Best after sunset.", ar: "حي الطريف الطيني، مطاعم مطل البجيري، ونزهات وادي حنيفة. أجمل بعد الغروب." } },
  { slug: "hittin", name: { en: "Hittin & Boulevard", ar: "حطين والبوليفارد" }, lat: 24.7681, lng: 46.6033,
    blurb: { en: "Boulevard City, Boulevard World and Wonder Garden: the heart of Riyadh Season nights.", ar: "بوليفارد سيتي وبوليفارد وورلد وحديقة العجائب: قلب ليالي موسم الرياض." } },
  { slug: "olaya", name: { en: "Olaya", ar: "العليا" }, lat: 24.6990, lng: 46.6820,
    blurb: { en: "Kingdom Centre, Al Faisaliah and the city's densest café strip, all along the Blue Line.", ar: "برج المملكة والفيصلية وأكثف شارع مقاهٍ في المدينة، على امتداد المسار الأزرق." } },
  { slug: "kafd", name: { en: "KAFD", ar: "كافد" }, lat: 24.7636, lng: 46.6400,
    blurb: { en: "Glass towers, a landmark metro station and a walkable wadi between offices.", ar: "أبراج زجاجية ومحطة مترو أيقونية وممشى وادٍ بين المكاتب." } },
  { slug: "downtown", name: { en: "Downtown (Ad Dirah)", ar: "وسط البلد (الديرة)" }, lat: 24.6312, lng: 46.7134,
    blurb: { en: "Masmak Fortress, Souq Al Zal and the AlDirah Riyadh Season zone around Qasr Al Hokm.", ar: "قصر المصمك وسوق الزل ومنطقة الديرة في موسم الرياض حول قصر الحكم." } },
  { slug: "murabba", name: { en: "Al Murabba", ar: "المربع" }, lat: 24.6478, lng: 46.7104,
    blurb: { en: "The National Museum, Murabba Palace and the King Abdulaziz Historical Center park.", ar: "المتحف الوطني وقصر المربع وحديقة مركز الملك عبدالعزيز التاريخي." } },
  { slug: "malaz", name: { en: "Al Malaz", ar: "الملز" }, lat: 24.6650, lng: 46.7330,
    blurb: { en: "Family parks, Riyadh Zoo and the old-school charm of east Riyadh.", ar: "حدائق عائلية وحديقة الحيوانات وروح شرق الرياض القديمة." } },
  { slug: "north", name: { en: "North Riyadh", ar: "شمال الرياض" }, lat: 24.8100, lng: 46.6400,
    blurb: { en: "Al Malqa and Hittin cafés, malls and the exhibition centers on the airport road.", ar: "مقاهي الملقا وحطين والمولات ومراكز المعارض على طريق المطار." } },
  { slug: "desert", name: { en: "Desert & day trips", ar: "البر والرحلات" }, lat: 24.9500, lng: 46.2000,
    blurb: { en: "Edge of the World, red sand dunes and Thumamah camps, within an hour or two of the city.", ar: "حافة العالم والكثبان الحمراء ومخيمات الثمامة، على بعد ساعة أو ساعتين." } }
];

/* Riyadh Metro lines and stations, from the Wikipedia line articles (checked 28 Nov 2026).
   */
export const METRO_LINES: MetroLine[] = [
  { id: "blue", name: { en: "Blue Line (1)", ar: "المسار الأزرق (1)" }, color: "#00AEE6",
    stations: ["sabb", "dr-sulaiman-al-habib", "kafd", "al-murooj", "king-fahad-district", "king-fahad-district-2", "stc", "al-wurud-2", "al-urubah", "alinma-bank", "bank-albilad", "king-fahad-library", "ministry-of-interior", "al-murabba", "passport-department", "national-museum", "al-batha", "qasr-al-hokm", "al-owd", "skirinah", "manfouhah", "al-iman-hospital", "transportation-center", "al-aziziah", "ad-dar-al-baida"] },
  { id: "red", name: { en: "Red Line (2)", ar: "المسار الأحمر (2)" }, color: "#EF3434",
    stations: ["king-saud-university", "king-salman-oasis", "kacst", "at-takhassusi", "stc", "al-wurud", "king-abdulaziz-road", "ministry-of-education", "an-nuzhah", "riyadh-exhibition-center", "khalid-bin-alwaleed-road", "al-hamra", "al-khaleej", "city-centre-ishbiliyah", "king-fahd-sports-city"] },
  { id: "orange", name: { en: "Orange Line (3)", ar: "المسار البرتقالي (3)" }, color: "#F58220",
    stations: ["jeddah-road", "tuwaiq", "ad-douh", "western-station", "aishah-bint-abi-bakr-street", "dhahrat-al-badiah", "sultanah", "al-jarradiyah", "courts-complex", "qasr-al-hokm", "al-hilla", "al-margab", "as-salhiyah", "first-industrial-city", "railway-station", "al-malaz", "jarir-district", "al-rajhi-grand-mosque", "harun-ar-rashid-road", "an-naseem", "hassan-bin-thabit-street", "khashm-al-an"] },
  { id: "yellow", name: { en: "Yellow Line (4)", ar: "المسار الأصفر (4)" }, color: "#FED00B",
    stations: ["kafd", "ar-rabi", "uthman-bin-affan-road", "sabic", "pnu", "governmental-complex", "airport-t5", "airport-t3-4", "airport-t1-2"] },
  { id: "green", name: { en: "Green Line (5)", ar: "المسار الأخضر (5)" }, color: "#42B649",
    stations: ["ministry-of-education", "salahaddin", "as-sulimaniyah", "ad-dhabab", "abu-dhabi-square", "officers-club", "gosi", "al-wizarat", "ministry-of-defense", "mewa", "ministry-of-finance", "national-museum"] },
  { id: "purple", name: { en: "Purple Line (6)", ar: "المسار البنفسجي (6)" }, color: "#984B9D",
    stations: ["kafd", "ar-rabi", "uthman-bin-affan-road", "sabic", "granada", "al-yarmuk", "al-hamra", "al-andalus", "khurais-road", "as-salam", "an-naseem"] }
];

const S = (slug: string, en: string, ar: string, note?: { en: string; ar: string }): MetroStation => ({ slug, name: { en, ar }, lines: [], note });

const STATION_LIST: MetroStation[] = [
  S("sabb", "SABB", "ساب"), S("dr-sulaiman-al-habib", "Dr Sulaiman Al-Habib", "د. سليمان الحبيب"),
  S("kafd", "KAFD", "كافد", { en: "Interchange for the Blue, Yellow and Purple lines. The station building was designed by Zaha Hadid Architects.", ar: "محطة تبادل للمسارات الأزرق والأصفر والبنفسجي، من تصميم مكتب زها حديد." }),
  S("al-murooj", "Al-Murooj", "المروج"), S("king-fahad-district", "King Fahad District", "حي الملك فهد"), S("king-fahad-district-2", "King Fahad District 2", "حي الملك فهد 2"),
  S("stc", "STC", "STC", { en: "Interchange between the Blue and Red lines on Olaya Street.", ar: "محطة تبادل بين المسارين الأزرق والأحمر في شارع العليا." }),
  S("al-wurud-2", "Al-Wurud 2", "الورود 2"), S("al-urubah", "Al-Urubah", "العروبة"), S("alinma-bank", "Alinma Bank", "مصرف الإنماء"),
  S("bank-albilad", "Bank Albilad", "بنك البلاد"), S("king-fahad-library", "King Fahad Library", "مكتبة الملك فهد"), S("ministry-of-interior", "Ministry of Interior", "وزارة الداخلية"),
  S("al-murabba", "Al-Murabba", "المربع"), S("passport-department", "Passport Department", "الجوازات"),
  S("national-museum", "National Museum", "المتحف الوطني", { en: "Interchange between the Blue and Green lines, next to the museum and Murabba Palace.", ar: "محطة تبادل بين المسارين الأزرق والأخضر بجوار المتحف وقصر المربع." }),
  S("al-batha", "Al-Bat'ha", "البطحاء"),
  S("qasr-al-hokm", "Qasr Al-Hokm", "قصر الحكم", { en: "Interchange between the Blue and Orange lines in the historic center, a short walk from Masmak.", ar: "محطة تبادل بين المسارين الأزرق والبرتقالي في وسط الرياض التاريخي، قريبة من المصمك." }),
  S("al-owd", "Al-Owd", "العود"), S("skirinah", "Skirinah", "سكيرينة"), S("manfouhah", "Manfouhah", "منفوحة"), S("al-iman-hospital", "Al-Iman Hospital", "مستشفى الإيمان"),
  S("transportation-center", "Transportation Center", "مركز النقل العام"), S("al-aziziah", "Al-Aziziah", "العزيزية"), S("ad-dar-al-baida", "Ad Dar Al-Baida", "الدار البيضاء"),
  S("king-saud-university", "King Saud University", "جامعة الملك سعود"), S("king-salman-oasis", "King Salman Oasis", "واحة الملك سلمان"), S("kacst", "KACST", "مدينة الملك عبدالعزيز للعلوم"),
  S("at-takhassusi", "At Takhassusi", "التخصصي"), S("al-wurud", "Al-Wurud", "الورود"), S("king-abdulaziz-road", "King Abdulaziz Road", "طريق الملك عبدالعزيز"),
  S("ministry-of-education", "Ministry of Education", "وزارة التعليم", { en: "Interchange between the Red and Green lines.", ar: "محطة تبادل بين المسارين الأحمر والأخضر." }),
  S("an-nuzhah", "An Nuzhah", "النزهة"), S("riyadh-exhibition-center", "Riyadh Exhibition Center", "مركز المعارض"), S("khalid-bin-alwaleed-road", "Khalid Bin Alwaleed Road", "طريق خالد بن الوليد"),
  S("al-hamra", "Al-Hamra", "الحمراء", { en: "Interchange between the Red and Purple lines.", ar: "محطة تبادل بين المسارين الأحمر والبنفسجي." }),
  S("al-khaleej", "Al-Khaleej", "الخليج"), S("city-centre-ishbiliyah", "City Centre Ishbiliyah", "سيتي سنتر إشبيلية"), S("king-fahd-sports-city", "King Fahd Sports City", "مدينة الملك فهد الرياضية"),
  S("ar-rabi", "Ar Rabi", "الربيع"), S("uthman-bin-affan-road", "Uthman Bin Affan Road", "طريق عثمان بن عفان"), S("sabic", "SABIC", "سابك"),
  S("pnu", "PNU", "جامعة الأميرة نورة"), S("governmental-complex", "Governmental Complex", "المجمع الحكومي"), S("airport-t5", "Airport T5", "المطار صالة 5"),
  S("airport-t3-4", "Airport T3–4", "المطار صالة 3-4"), S("airport-t1-2", "Airport T1–2", "المطار صالة 1-2"),
  S("salahaddin", "Salahaddin", "صلاح الدين"), S("as-sulimaniyah", "As Sulimaniyah", "السليمانية"), S("ad-dhabab", "Ad Dhabab", "الضباب"),
  S("abu-dhabi-square", "Abu Dhabi Square", "ميدان أبوظبي"), S("officers-club", "Officers Club", "نادي الضباط"), S("gosi", "GOSI", "التأمينات الاجتماعية"),
  S("al-wizarat", "Al-Wizarat", "الوزارات"), S("ministry-of-defense", "Ministry of Defense", "وزارة الدفاع"), S("mewa", "MEW&A", "وزارة البيئة والمياه والزراعة"),
  S("ministry-of-finance", "Ministry of Finance", "وزارة المالية"), S("granada", "Granada", "غرناطة"), S("al-yarmuk", "Al-Yarmuk", "اليرموك"),
  S("al-andalus", "Al-Andalus", "الأندلس"), S("khurais-road", "Khurais Road", "طريق خريص"), S("as-salam", "As Salam", "السلام"), S("an-naseem", "An Naseem", "النسيم"),
  S("jeddah-road", "Jeddah Road", "طريق جدة"), S("tuwaiq", "Tuwaiq", "طويق"), S("ad-douh", "Ad Douh", "الدوح"), S("western-station", "Western Station", "المحطة الغربية"), S("aishah-bint-abi-bakr-street", "Aishah bint Abi Bakr Street", "شارع عائشة بنت أبي بكر"), S("dhahrat-al-badiah", "Dhahrat Al-Badiah", "ظهرة البديعة"), S("sultanah", "Sultanah", "السلطانة"), S("al-jarradiyah", "Al-Jarradiyah", "الجرادية"), S("courts-complex", "Courts Complex", "مجمع المحاكم"), S("al-hilla", "Al-Hilla", "الحلة"), S("al-margab", "Al-Margab", "المرقب"), S("as-salhiyah", "As Salhiyah", "الصالحية"), S("first-industrial-city", "First Industrial City", "المدينة الصناعية الأولى"), S("railway-station", "Railway Station", "محطة القطار"), S("al-malaz", "Al-Malaz", "الملز"), S("jarir-district", "Jarir District", "حي جرير"), S("al-rajhi-grand-mosque", "Al-Rajhi Grand Mosque", "جامع الراجحي"), S("harun-ar-rashid-road", "Harun Ar Rashid Road", "طريق هارون الرشيد"), S("hassan-bin-thabit-street", "Hassan Bin Thabit Street", "شارع حسان بن ثابت"), S("khashm-al-an", "Khashm Al-An", "خشم العان")
];

for (const st of STATION_LIST) st.lines = METRO_LINES.filter(l => l.stations.includes(st.slug)).map(l => l.id);
export const METRO_STATIONS = STATION_LIST;
export const stationBySlug = (s: string) => METRO_STATIONS.find(x => x.slug === s);
