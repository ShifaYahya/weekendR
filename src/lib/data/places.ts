import type { Place } from "../types";
import { photo } from "./photos";
import { MORE_PLACES } from "./places-more";

/* Real Riyadh places. Prices and hours come from the linked sources, checked 28 Nov 2026.
   Where sources disagree we show the official figure, or "from" the lowest confirmed price.
   Coordinates are approximate map pins; directions links search by name. */
const C = "2026-11-28";
const ALL = [0, 1, 2, 3, 4, 5, 6];

const BASE_PLACES: Place[] = [
  {
    id: "p-at-turaif", slug: "at-turaif", kind: "attraction",
    name: { en: "At-Turaif, Diriyah", ar: "حي الطريف، الدرعية" },
    summary: { en: "UNESCO-listed mud-brick capital of the first Saudi state, lit up every evening.", ar: "عاصمة الدولة السعودية الأولى المسجلة في اليونسكو، مضاءة كل مساء." },
    description: {
      en: "Walk the restored lanes of At-Turaif, the 18th-century seat of the House of Saud and a UNESCO World Heritage Site. Galleries inside Salwa Palace tell the story of the first Saudi state, and the whole district glows after dark. Tickets are booked online as a Diriyah pass and children under 13 enter free.",
      ar: "تجوّل في أزقة حي الطريف المرممة، مقر آل سعود في القرن الثامن عشر وموقع التراث العالمي لليونسكو. تروي المعارض داخل قصر سلوى قصة الدولة السعودية الأولى، ويتوهج الحي كله بعد حلول الظلام. تُحجز التذاكر إلكترونيًا، والدخول مجاني للأطفال دون 13 عامًا."
    },
    area: "diriyah", categories: ["culture", "family", "date-night", "outdoor"], lat: 24.7339, lng: 46.5753,
    price: { kind: "from", amount: 100, note: { en: "Under 13 free", ar: "مجاني لمن هم دون 13" } },
    hours: [{ days: ALL, open: "17:00", close: "00:00" }],
    website: "https://www.diriyah.sa/at-turaif", booking: "https://tickets.diriyah.sa",
    photo: photo("turaif"), sourceUrl: "https://www.diriyah.sa/at-turaif", checkedAt: C, featured: true, tags: ["unesco", "heritage", "sunset"]
  },
  {
    id: "p-bujairi", slug: "bujairi-terrace", kind: "restaurant",
    name: { en: "Bujairi Terrace", ar: "مطل البجيري" },
    summary: { en: "20+ restaurants and cafés looking across Wadi Hanifah to At-Turaif.", ar: "أكثر من 20 مطعمًا ومقهى تطل عبر وادي حنيفة على حي الطريف." },
    description: {
      en: "Diriyah's dining terrace mixes homegrown Saudi kitchens such as Takya and Maiz with international names. Come for dinner with a view of At-Turaif's lights. Entry needs a Diriyah pass booked online, and the after-5pm pass value can be used against dining.",
      ar: "يجمع مطل البجيري مطابخ سعودية محلية مثل تكية وميز مع أسماء عالمية. تعال للعشاء مع إطلالة على أنوار حي الطريف. يتطلب الدخول تصريح الدرعية المحجوز إلكترونيًا."
    },
    area: "diriyah", categories: ["food", "date-night", "family"], lat: 24.7358, lng: 46.5767,
    price: { kind: "from", amount: 50, note: { en: "Entry pass, redeemable on dining after 5pm", ar: "تصريح دخول، يُستخدم في المطاعم بعد الخامسة" } }, priceLevel: 3,
    hoursNote: { en: "Restaurants set their own hours; most open from late afternoon.", ar: "لكل مطعم مواعيده، ومعظمها يفتح من العصر." },
    website: "https://www.diriyah.sa/en/bujairi-terrace", booking: "https://tickets.diriyah.sa",
    photo: photo("bujairi"), sourceUrl: "https://www.listmag.com/en/see-do/art-culture/enjoy-discounted-entry-to-diriyah-after-5pm-and-the-fee-is-redeemable-2603", checkedAt: C, featured: true, tags: ["dinner", "views"]
  },
  {
    id: "p-sky-bridge", slug: "kingdom-centre-sky-bridge", kind: "attraction",
    name: { en: "Kingdom Centre Sky Bridge", ar: "جسر برج المملكة" },
    summary: { en: "Walk the 300 m-high bridge across the top of Riyadh's most famous tower.", ar: "امشِ على الجسر المعلق بارتفاع 300 متر أعلى أشهر أبراج الرياض." },
    description: {
      en: "A high-speed lift takes you up Kingdom Centre to the steel bridge that spans its parabolic arch. Sunset is the best time, when the city lights come on below. Tickets are sold at the ground-floor counter in the mall.",
      ar: "مصعد سريع يأخذك إلى أعلى برج المملكة حيث الجسر الفولاذي الذي يعبر قوسه. أفضل وقت هو الغروب عندما تضيء المدينة تحتك. تُباع التذاكر عند الكاونتر في الدور الأرضي."
    },
    area: "olaya", categories: ["date-night", "family", "shopping"], lat: 24.7114, lng: 46.6744,
    price: { kind: "from", amount: 138, note: { en: "Adults SAR 138, children 4–10 SAR 69, under 4 free", ar: "الكبار 138 ريال، الأطفال 4–10 سنوات 69 ريال، ودون 4 مجانًا" } },
    hours: [{ days: [0, 1, 2, 3, 4, 6], open: "12:00", close: "22:30" }, { days: [5], open: "16:00", close: "22:30" }],
    metro: { station: "al-urubah", walkMin: 8 },
    website: "https://visitsaudi.com/en/riyadh/attractions/sky-bridge-at-kingdom-center",
    photo: photo("kingdom"), sourceUrl: "https://houseofsaud.com/travel/riyadh-sky-bridge/", checkedAt: C, featured: true, tags: ["views", "sunset"]
  },
  {
    id: "p-masmak", slug: "masmak-fortress", kind: "museum",
    name: { en: "Masmak Fortress", ar: "قصر المصمك" },
    summary: { en: "The clay fort where the modern Saudi story began in 1902. Free entry.", ar: "الحصن الطيني الذي بدأت منه قصة السعودية الحديثة عام 1902. الدخول مجاني." },
    description: {
      en: "Masmak's thick mud walls and watchtowers sit in the middle of old Riyadh. Inside is a small museum on King Abdulaziz's recapture of the city. Pair it with Souq Al Zal and Deera Square, all within a short walk of Qasr Al-Hokm metro.",
      ar: "تقف جدران المصمك الطينية وأبراجه وسط الرياض القديمة. في الداخل متحف صغير عن استرداد الملك عبدالعزيز للرياض. اجمعه مع سوق الزل وساحة الديرة، وكلها قريبة من محطة قصر الحكم."
    },
    area: "downtown", categories: ["culture", "family"], lat: 24.6312, lng: 46.7134,
    price: { kind: "free" },
    hours: [{ days: [0, 1, 2, 3, 4, 6], open: "08:00", close: "12:00" }, { days: [0, 1, 2, 3, 4, 6], open: "16:00", close: "21:00" }, { days: [5], open: "16:00", close: "21:00" }],
    metro: { station: "qasr-al-hokm", walkMin: 6 },
    photo: photo("masmak"), sourceUrl: "https://holidify.com/places/riyadh/masmak-fort-sightseeing-11352.html", checkedAt: C, tags: ["free", "history"]
  },
  {
    id: "p-national-museum", slug: "national-museum", kind: "museum",
    name: { en: "National Museum of Saudi Arabia", ar: "المتحف الوطني السعودي" },
    summary: { en: "Eight galleries from the Arabian Peninsula's prehistory to today. No ticket needed.", ar: "ثماني قاعات من عصور ما قبل التاريخ في الجزيرة العربية حتى اليوم. بدون تذاكر." },
    description: {
      en: "Saudi Arabia's largest museum walks you from meteorites and early rock art to the Prophet's era and the unification of the Kingdom. It sits in the King Abdulaziz Historical Center park, a short walk from National Museum metro station.",
      ar: "أكبر متحف في المملكة يأخذك من النيازك والرسوم الصخرية إلى عصر النبوة وتوحيد المملكة. يقع في حديقة مركز الملك عبدالعزيز التاريخي، قريبًا من محطة المتحف الوطني."
    },
    area: "murabba", categories: ["culture", "family", "kids", "arts"], lat: 24.6476, lng: 46.7106,
    price: { kind: "free", note: { en: "Some temporary exhibitions are ticketed", ar: "بعض المعارض المؤقتة بتذاكر" } },
    hours: [{ days: [6, 0, 1, 2, 3], open: "09:00", close: "19:00" }, { days: [4, 5], open: "14:00", close: "22:00" }],
    metro: { station: "national-museum", walkMin: 5 },
    website: "https://visitsaudi.com/en/riyadh/attractions/the-national-museum-of-saudi-arabia",
    photo: photo("museum"), sourceUrl: "https://visitsaudi.com/en/riyadh/attractions/the-national-museum-of-saudi-arabia", checkedAt: C, featured: true, tags: ["free", "indoor"]
  },
  {
    id: "p-murabba-palace", slug: "murabba-palace", kind: "museum",
    name: { en: "Murabba Palace", ar: "قصر المربع" },
    summary: { en: "King Abdulaziz's 1930s mud-brick palace, beside the National Museum.", ar: "قصر الملك عبدالعزيز الطيني من الثلاثينيات، بجوار المتحف الوطني." },
    description: {
      en: "A square courtyard palace built in traditional Najdi style, with carved wooden doors and painted ceilings. It is part of the King Abdulaziz Historical Center, so you can combine it with the National Museum in one visit.",
      ar: "قصر بفناء مربع مبني على الطراز النجدي، بأبواب خشبية منقوشة وأسقف ملونة. جزء من مركز الملك عبدالعزيز التاريخي ويمكن زيارته مع المتحف الوطني."
    },
    area: "murabba", categories: ["culture", "family"], lat: 24.6489, lng: 46.7097,
    price: { kind: "free" }, hoursNote: { en: "Opening hours follow the Historical Center; check before visiting.", ar: "المواعيد تتبع المركز التاريخي، تأكد قبل الزيارة." },
    metro: { station: "national-museum", walkMin: 6 },
    photo: photo("murabba"), sourceUrl: "https://en.wikipedia.org/wiki/Murabba_Palace", checkedAt: C, tags: ["free", "history"]
  },
  {
    id: "p-historical-center", slug: "king-abdulaziz-historical-center", kind: "park",
    name: { en: "King Abdulaziz Historical Center park", ar: "حديقة مركز الملك عبدالعزيز التاريخي" },
    summary: { en: "Lawns, palms and water channels around the museum. A favorite family picnic spot.", ar: "مسطحات خضراء ونخيل وقنوات مياه حول المتحف. مكان مفضل لنزهات العائلات." },
    description: {
      en: "The landscaped grounds connect the National Museum, Murabba Palace and the Darat al-Malik Abdulaziz. In cooler months families picnic on the lawns in the evening.",
      ar: "تربط الحدائق المنسقة المتحف الوطني وقصر المربع ودارة الملك عبدالعزيز. في الأشهر الباردة تتنزه العائلات على المسطحات مساءً."
    },
    area: "murabba", categories: ["outdoor", "family", "kids"], lat: 24.6468, lng: 46.7090,
    price: { kind: "free" }, metro: { station: "national-museum", walkMin: 4 },
    photo: photo("historical"), sourceUrl: "https://en.wikipedia.org/wiki/King_Abdulaziz_Historical_Center", checkedAt: C, tags: ["free", "picnic"]
  },
  {
    id: "p-souq-al-zal", slug: "souq-al-zal", kind: "shopping",
    name: { en: "Souq Al Zal", ar: "سوق الزل" },
    summary: { en: "Riyadh's oldest market for carpets, bisht cloaks, oud and antiques.", ar: "أقدم أسواق الرياض للسجاد والبشوت والعود والتحف." },
    description: {
      en: "A maze of small shops behind Masmak. In the evenings the antiques auction draws a crowd. Bargaining is normal, and many stalls close for prayer times.",
      ar: "متاهة من المحلات الصغيرة خلف المصمك. في المساء يجذب حراج التحف الزوار. المفاصلة معتادة، وتغلق محلات كثيرة وقت الصلاة."
    },
    area: "downtown", categories: ["shopping", "culture"], lat: 24.6311, lng: 46.7166,
    price: { kind: "free" }, metro: { station: "qasr-al-hokm", walkMin: 8 },
    photo: photo("zal"), sourceUrl: "https://visitsaudi.com/en/riyadh", checkedAt: C, tags: ["free", "souq"]
  },
  {
    id: "p-deera-square", slug: "deera-square", kind: "attraction",
    name: { en: "Deera Square & Imam Turki bin Abdullah Mosque", ar: "ساحة الديرة وجامع الإمام تركي بن عبدالله" },
    summary: { en: "The historic heart of Riyadh, between Masmak and Qasr Al Hokm.", ar: "قلب الرياض التاريخي بين المصمك وقصر الحكم." },
    description: {
      en: "Open plazas, Najdi-style arcades and the city's grand mosque. It is the starting point of the AlDirah Riyadh Season zone this winter.",
      ar: "ساحات مفتوحة وأروقة نجدية والجامع الكبير في المدينة. نقطة انطلاق منطقة الديرة في موسم الرياض هذا الشتاء."
    },
    area: "downtown", categories: ["culture", "outdoor"], lat: 24.6303, lng: 46.7128,
    price: { kind: "free" }, metro: { station: "qasr-al-hokm", walkMin: 3 },
    photo: photo("deera"), sourceUrl: "https://en.wikipedia.org/wiki/Imam_Turki_bin_Abdullah_Grand_Mosque", checkedAt: C, tags: ["free"]
  },
  {
    id: "p-boulevard-city", slug: "boulevard-city", kind: "zone",
    name: { en: "Boulevard City", ar: "بوليفارد سيتي" },
    summary: { en: "Riyadh Season's flagship zone: free entry, paid shows and attractions inside.", ar: "المنطقة الرئيسية لموسم الرياض: الدخول مجاني والعروض والفعاليات بتذاكر." },
    description: {
      en: "Restaurants, light shows, theaters and pop-up attractions in Hittin. General entry is free this season; concerts, plays and individual attractions are booked on WeBook. Wonder Garden opens inside from 22 November.",
      ar: "مطاعم وعروض ضوئية ومسارح وفعاليات مؤقتة في حطين. الدخول العام مجاني هذا الموسم، والحفلات والمسرحيات والفعاليات تُحجز عبر ويبوك."
    },
    area: "hittin", categories: ["family", "date-night", "food", "music", "comedy"], lat: 24.7681, lng: 46.6033,
    price: { kind: "free", note: { en: "Shows and attractions ticketed separately", ar: "العروض والفعاليات بتذاكر منفصلة" } },
    hoursNote: { en: "Evenings during Riyadh Season.", ar: "مساءً خلال موسم الرياض." },
    booking: "https://webook.com/en", photo: photo("boulevard"), sourceUrl: "https://boulevardriyadhsa.com/", checkedAt: C, featured: true, tags: ["riyadh-season"]
  },
  {
    id: "p-boulevard-world", slug: "boulevard-world", kind: "zone",
    name: { en: "Boulevard World", ar: "بوليفارد وورلد" },
    summary: { en: "Walk through country pavilions from Japan to Morocco around a central lake.", ar: "تجول بين أجنحة دول العالم من اليابان إلى المغرب حول بحيرة مركزية." },
    description: {
      en: "Riyadh Season's world-tour zone, now in its fifth year with new country pavilions. Entry covers all country areas; rides and experiences cost extra. Children under five go free.",
      ar: "منطقة جولة حول العالم في موسم الرياض، في عامها الخامس مع أجنحة دول جديدة. التذكرة تشمل جميع المناطق، والألعاب والتجارب برسوم إضافية. الأطفال دون الخامسة مجانًا."
    },
    area: "hittin", categories: ["family", "kids", "food", "date-night"], lat: 24.7781, lng: 46.5966,
    price: { kind: "from", amount: 30, note: { en: "Under 5 free; experiences extra", ar: "دون 5 سنوات مجانًا؛ التجارب برسوم إضافية" } },
    booking: "https://webook.com/en", photo: photo("bworld"), sourceUrl: "https://blog.wego.com/riyadh-boulevard-world/", checkedAt: C, featured: true, tags: ["riyadh-season"]
  },
  {
    id: "p-wadi-hanifah", slug: "wadi-hanifah", kind: "park",
    name: { en: "Wadi Hanifah", ar: "وادي حنيفة" },
    summary: { en: "A 120 km valley park with walking and cycling paths, lakes and picnic spots.", ar: "وادٍ بطول 120 كم بمسارات للمشي والدراجات وبحيرات وأماكن للتنزه." },
    description: {
      en: "The restored valley runs along Riyadh's western edge past Diriyah. Mornings and late afternoons are cool enough for long walks and bike rides, and families set up picnics along the water.",
      ar: "يمتد الوادي المُعاد تأهيله على الطرف الغربي للرياض مرورًا بالدرعية. الصباح والعصر مناسبان للمشي الطويل وركوب الدراجات، وتتنزه العائلات على ضفاف المياه."
    },
    area: "diriyah", categories: ["outdoor", "family", "sports"], lat: 24.7060, lng: 46.6090,
    price: { kind: "free" }, hoursNote: { en: "Open all day.", ar: "مفتوح طوال اليوم." },
    photo: photo("wadi"), sourceUrl: "https://en.wikipedia.org/wiki/Wadi_Hanifa", checkedAt: C, tags: ["free", "walk", "cycle"]
  },
  {
    id: "p-salam-park", slug: "salam-park", kind: "park",
    name: { en: "Salam Park", ar: "حديقة السلام" },
    summary: { en: "Downtown's big green park with a lake, palm groves and play areas.", ar: "حديقة وسط الرياض الكبيرة ببحيرة وبساتين نخيل وألعاب." },
    description: {
      en: "One of Riyadh's largest parks, built around a lake with palm groves and play areas. Busy with families on cool evenings and weekends.",
      ar: "من أكبر حدائق الرياض حول بحيرة وبساتين نخيل وألعاب للأطفال. مزدحمة بالعائلات في الأمسيات الباردة وعطلات نهاية الأسبوع."
    },
    area: "downtown", categories: ["outdoor", "family", "kids"], lat: 24.6247, lng: 46.7069,
    price: { kind: "tba", note: { en: "Check the gate for current entry rules", ar: "تأكد من رسوم الدخول عند البوابة" } },
    photo: photo("salam"), sourceUrl: "https://en.wikipedia.org/wiki/Salam_Park", checkedAt: C, tags: ["picnic"]
  },
  {
    id: "p-king-abdullah-park", slug: "king-abdullah-park", kind: "park",
    name: { en: "King Abdullah Park, Al Malaz", ar: "حديقة الملك عبدالله، الملز" },
    summary: { en: "Family park known for its big dancing fountain show at night.", ar: "حديقة عائلية تشتهر بعرض النافورة الراقصة ليلًا." },
    description: {
      en: "Lawns, walking loops and a lake with one of the city's largest fountain shows. Good for kids in the evening.",
      ar: "مسطحات خضراء ومسارات مشي وبحيرة بها واحد من أكبر عروض النوافير في المدينة. مناسبة للأطفال مساءً."
    },
    area: "malaz", categories: ["outdoor", "family", "kids"], lat: 24.6640, lng: 46.7358,
    price: { kind: "tba" }, photo: photo("kapark"), sourceUrl: "https://en.wikipedia.org/wiki/King_Abdullah_Park", checkedAt: C, tags: ["fountain"]
  },
  {
    id: "p-king-fahad-library", slug: "king-fahad-national-library", kind: "museum",
    name: { en: "King Fahad National Library", ar: "مكتبة الملك فهد الوطنية" },
    summary: { en: "A striking fabric-screened landmark on King Fahd Road with quiet reading halls.", ar: "معلم لافت بواجهة من القماش على طريق الملك فهد وقاعات قراءة هادئة." },
    description: {
      en: "The national library's modern shell wraps the original building in tensioned fabric shades. Visitors can use the reading halls and see rotating exhibitions.",
      ar: "يغلف المبنى الحديث للمكتبة المبنى الأصلي بمظلات قماشية مشدودة. يمكن للزوار استخدام قاعات القراءة ومشاهدة المعارض."
    },
    area: "olaya", categories: ["culture", "arts"], lat: 24.6878, lng: 46.6839,
    price: { kind: "free" }, metro: { station: "king-fahad-library", walkMin: 5 },
    photo: photo("library"), sourceUrl: "https://en.wikipedia.org/wiki/King_Fahad_National_Library", checkedAt: C, tags: ["free", "indoor"]
  },
  {
    id: "p-edge-of-the-world", slug: "edge-of-the-world", kind: "attraction",
    name: { en: "Edge of the World (Jebel Fihrayn)", ar: "حافة العالم (جبل فهرين)" },
    summary: { en: "Sheer Tuwaiq cliffs above an endless plain, about 90 minutes from the city.", ar: "منحدرات طويق الشاهقة فوق سهل لا ينتهي، على بعد نحو 90 دقيقة من المدينة." },
    description: {
      en: "The last stretch is off-road, so most people go with a 4×4 or a guided tour. Go for sunset, bring water and layers, and check the weather: the site closes after rain.",
      ar: "الجزء الأخير طريق وعر، لذا يذهب معظم الناس بسيارة دفع رباعي أو مع جولة منظمة. اذهب وقت الغروب واحمل الماء وملابس دافئة، وتأكد من الطقس لأن الموقع يُغلق بعد المطر."
    },
    area: "desert", categories: ["outdoor", "date-night"], lat: 24.9500, lng: 45.9900,
    price: { kind: "free", note: { en: "Free to visit; guided tours are paid", ar: "الزيارة مجانية؛ الجولات المنظمة مدفوعة" } },
    photo: photo("edge"), sourceUrl: "https://www.expedia.com/things-to-do/3-day-tour-edge-of-the-world-city-tour-and-red-sand-from-riyadh.a48844231.activity-details", checkedAt: C, tags: ["day-trip", "sunset", "4x4"]
  },
  {
    id: "p-red-sands", slug: "red-sand-dunes", kind: "attraction",
    name: { en: "Red Sand dunes", ar: "الرمال الحمراء" },
    summary: { en: "Quad bikes and camel rides on bright orange dunes south-west of Riyadh.", ar: "دبابات وركوب جمال على كثبان برتقالية زاهية جنوب غرب الرياض." },
    description: {
      en: "Quad and buggy rentals line the road at the dunes. Tour operators sell half-day trips with hotel pickup, camel rides and dinner; prices vary a lot between sellers, so compare before booking.",
      ar: "تنتشر محلات تأجير الدبابات والبقيات على الطريق. تبيع شركات الجولات رحلات نصف يوم مع التوصيل وركوب الجمال والعشاء؛ الأسعار تختلف كثيرًا فقارن قبل الحجز."
    },
    area: "desert", categories: ["outdoor", "sports", "family"], lat: 24.5300, lng: 46.2500,
    price: { kind: "from", amount: 375, note: { en: "Guided 4-hour quad and camel tour, about USD 100", ar: "جولة 4 ساعات بالدباب والجمل، نحو 100 دولار" } },
    photo: photo("dunes"), sourceUrl: "https://www.travelocity.com/things-to-do/red-sand-adventure-camel-ride-quad-biking-in-riyadh.a48842211.activity-details", checkedAt: C, tags: ["day-trip", "adventure"]
  },
  {
    id: "p-kafd", slug: "kafd", kind: "attraction",
    name: { en: "KAFD", ar: "كافد" },
    summary: { en: "Riyadh's walkable financial district, with a wadi path between the towers.", ar: "الحي المالي في الرياض بممشى وادٍ بين الأبراج." },
    description: {
      en: "King Abdullah Financial District is built for walking, with shaded paths, cafés at tower bases and the Zaha Hadid-designed metro station. Evenings bring padel, runners and dinner crowds.",
      ar: "صُمم مركز الملك عبدالله المالي للمشي، بممرات مظللة ومقاهٍ أسفل الأبراج ومحطة مترو من تصميم زها حديد. في المساء تجد البادل والعدائين وزوار العشاء."
    },
    area: "kafd", categories: ["food", "outdoor", "sports"], lat: 24.7636, lng: 46.6400,
    price: { kind: "free" }, metro: { station: "kafd", walkMin: 3 },
    photo: photo("kafd"), sourceUrl: "https://en.wikipedia.org/wiki/King_Abdullah_Financial_District", checkedAt: C, tags: ["free", "walk"]
  },
  {
    id: "p-via-riyadh", slug: "via-riyadh", kind: "shopping",
    name: { en: "VIA Riyadh", ar: "فيا رياض" },
    summary: { en: "Riyadh's luxury shopping and dining destination in Al Hada.", ar: "وجهة التسوق والمطاعم الفاخرة في الرياض بحي الهدا." },
    description: {
      en: "An upscale open-air complex with 32 destinations: designer boutiques, restaurants, cafés, lounges, a cinema and a five-star hotel. A Riyadh Season venue all season long.",
      ar: "مجمع فاخر في الهواء الطلق فيه 32 وجهة: متاجر مصممين ومطاعم ومقاهٍ وصالات وسينما وفندق خمس نجوم. ضمن وجهات موسم الرياض طوال الموسم."
    },
    area: "olaya", categories: ["shopping", "food", "date-night"], lat: 24.6680, lng: 46.6230,
    price: { kind: "free", note: { en: "Free to walk in", ar: "الدخول مجاني" } }, priceLevel: 4,
    photo: null, sourceUrl: "https://en.wikipedia.org/wiki/VIA_Riyadh", checkedAt: C, tags: ["luxury", "shopping"]
  },
  {
    id: "p-the-groves", slug: "the-groves", kind: "zone",
    name: { en: "The Groves", ar: "ذا قروفز" },
    summary: { en: "Pop-up boutiques, restaurants and shows under the trees at Hizam Park.", ar: "متاجر مؤقتة ومطاعم وعروض تحت الأشجار في حديقة الحزام." },
    description: {
      en: "Riyadh Season's garden zone for niche shops, pop-ups and dinner. General admission SAR 48 on weekdays and SAR 58 on weekends, in The Groves app.",
      ar: "منطقة حدائق موسم الرياض للمتاجر المتخصصة والمحلات المؤقتة والعشاء. الدخول 48 ريالًا أيام الأسبوع و58 ريالًا بالويكند عبر تطبيق ذا قروفز."
    },
    area: "north", categories: ["shopping", "date-night", "food"], lat: 24.7900, lng: 46.6000,
    price: { kind: "from", amount: 48, note: { en: "SAR 58 on weekends", ar: "58 ريال بالويكند" } },
    hours: [{ days: [0, 1, 2, 3], open: "16:00", close: "00:00" }],
    hoursNote: { en: "Sun–Wed 4pm–midnight; later on Thu and Fri.", ar: "الأحد–الأربعاء 4 العصر حتى 12 الليل؛ لوقت أطول الخميس والجمعة." },
    photo: null, sourceUrl: "https://whatsonsaudiarabia.com/2026/11/the-groves-2026-has-just-opened-its-doors/", checkedAt: C, tags: ["riyadh-season", "pop-up"]
  },
  // cafés: names and districts from 2026 café guides; prices shown as a level, not invented figures
  {
    id: "p-camel-step", slug: "camel-step-olaya", kind: "cafe",
    name: { en: "Camel Step, Olaya", ar: "كامل ستيب، العليا" },
    summary: { en: "Saudi Arabia's best-known homegrown specialty roaster, main Riyadh branch.", ar: "أشهر محمصة قهوة مختصة سعودية، فرعها الرئيسي في الرياض." },
    description: { en: "A go-to for single-origin pour-overs and beans to take home.", ar: "وجهة مفضلة للقهوة المقطرة أحادية المصدر والبن للمنزل." },
    area: "olaya", categories: ["food"], lat: 24.6995, lng: 46.6850, price: { kind: "tba" }, priceLevel: 2,
    photo: photo("coffee"), sourceUrl: "https://houseofsaud.com/?p=28831", checkedAt: C, tags: ["specialty-coffee"]
  },
  {
    id: "p-idmi", slug: "idmi-coffee-roasting", kind: "cafe",
    name: { en: "IDMI Coffee Roasting Co.", ar: "إدمي لتحميص القهوة" },
    summary: { en: "One of the highest-rated specialty roasters on Olaya.", ar: "من أعلى محامص القهوة المختصة تقييمًا في العليا." },
    description: { en: "Small, serious coffee bar with house-roasted beans.", ar: "مقهى صغير جاد ببن محمّص في المكان." },
    area: "olaya", categories: ["food"], lat: 24.7030, lng: 46.6830, price: { kind: "tba" }, priceLevel: 2,
    photo: photo("coffee2"), sourceUrl: "https://redirect.foursquare.com/s4059002/list/best-specialty-coffee-in-riyadh", checkedAt: C, tags: ["specialty-coffee"]
  },
  {
    id: "p-namq", slug: "namq-al-malqa", kind: "cafe",
    name: { en: "Namq, Al Malqa", ar: "نمق، الملقا" },
    summary: { en: "Brunch-forward café, one of the most photographed in the city.", ar: "مقهى للفطور المتأخر، من أكثر المقاهي تصويرًا في المدينة." },
    description: { en: "Middle Eastern-accented brunch plates and coffee. Branches in Al Malqa and Hittin.", ar: "أطباق فطور بلمسة شرق أوسطية وقهوة. فروع في الملقا وحطين." },
    area: "north", categories: ["food", "date-night"], lat: 24.8120, lng: 46.6140, price: { kind: "tba" }, priceLevel: 3,
    photo: photo("brunch"), sourceUrl: "https://houseofsaud.com/?p=28831", checkedAt: C, tags: ["brunch"]
  },
  {
    id: "p-takya", slug: "takya-bujairi", kind: "restaurant",
    name: { en: "Takya, Bujairi Terrace", ar: "تكية، مطل البجيري" },
    summary: { en: "Saudi home cooking with a contemporary twist, overlooking At-Turaif.", ar: "أكل بيت سعودي بلمسة معاصرة، بإطلالة على حي الطريف." },
    description: { en: "A Michelin Guide-listed homegrown kitchen serving regional Saudi dishes.", ar: "مطبخ محلي مدرج في دليل ميشلان يقدم أطباقًا سعودية من مختلف المناطق." },
    area: "diriyah", categories: ["food", "date-night", "family"], lat: 24.7360, lng: 46.5770, price: { kind: "tba" }, priceLevel: 3,
    website: "https://guide.michelin.com/en/riyadh-province/riyadh_2555317/restaurant/takya",
    photo: photo("kabsa"), sourceUrl: "https://guide.michelin.com/en/riyadh-province/riyadh_2555317/restaurant/takya", checkedAt: C, tags: ["saudi-food"]
  }
];

export const PLACES: Place[] = [...BASE_PLACES, ...MORE_PLACES.filter(m => !BASE_PLACES.some(b => b.slug === m.slug))];

export const placeById = (id?: string | null) => PLACES.find(p => p.id === id);
export const placeBySlug = (slug: string) => PLACES.find(p => p.slug === slug);
