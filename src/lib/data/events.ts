import type { EventItem } from "../types";
import { photo } from "./photos";

/* Real Riyadh events for late Nov 2026 to early 2027, gathered from organizer and listings pages
   (WeBook, Riyadh Season guides, Visit Saudi, Scoop Calendar). Checked 28 Nov 2026.
   Times are Riyadh (+03:00). When a source gives a date but no time, we use the evening default and say so. */
const C = "2026-11-28";
const d = (date: string, time = "00:00") => `${date}T${time}:00+03:00`;

export const EVENTS: EventItem[] = [
  {
    id: "e-wonder-garden", slug: "wonder-garden-2026", placeId: "p-boulevard-city",
    title: { en: "Wonder Garden", ar: "حديقة العجائب" },
    summary: { en: "Riyadh Season's family garden of rides, lights and kids' shows inside Boulevard City.", ar: "حديقة موسم الرياض العائلية بالألعاب والأضواء وعروض الأطفال داخل بوليفارد سيتي." },
    description: {
      en: "Wonder Garden returns to Boulevard City from 22 November to 5 January, open every evening from 4pm to midnight. Weekday tickets start at SAR 15, with bigger packages at SAR 175 and SAR 275. The Rachel's World kids' show inside starts at SAR 55. Children under 5 enter free.",
      ar: "تعود حديقة العجائب إلى بوليفارد سيتي من 22 نوفمبر حتى 5 يناير، يوميًا من الرابعة عصرًا حتى منتصف الليل. تبدأ تذاكر أيام الأسبوع من 15 ريالًا، والباقات الأكبر بـ175 و275 ريالًا. عرض الأطفال Rachel's World يبدأ من 55 ريالًا. الأطفال دون الخامسة مجانًا."
    },
    venueName: { en: "Boulevard City", ar: "بوليفارد سيتي" }, area: "hittin", lat: 24.7690, lng: 46.6040,
    startsAt: d("2026-11-22", "16:00"), endsAt: d("2027-01-06", "00:00"), dailyHours: { open: "16:00", close: "00:00" },
    categories: ["family", "kids"], price: { kind: "from", amount: 15, note: { en: "Weekdays; under 5 free", ar: "أيام الأسبوع؛ دون 5 سنوات مجانًا" } },
    organizer: "Riyadh Season", booking: "https://webook.com/en", photo: photo("boulevard"),
    sourceUrl: "https://destinationksa.com/en/wonder-garden-2026/", checkedAt: C, featured: true
  },
  {
    id: "e-boulevard-world", slug: "boulevard-world-2026", placeId: "p-boulevard-world",
    title: { en: "Boulevard World, Riyadh Season", ar: "بوليفارد وورلد، موسم الرياض" },
    summary: { en: "Country pavilions, street food from around the world and rides, every evening.", ar: "أجنحة دول وأكل شوارع من حول العالم وألعاب، كل مساء." },
    description: {
      en: "Boulevard World is open for its fifth season with four new country pavilions, every evening (hours vary by day). Entry starts at SAR 30 on WeBook and covers all country zones; rides and experiences are extra. Children under five enter free.",
      ar: "بوليفارد وورلد مفتوح في موسمه الخامس مع أربعة أجنحة دول جديدة. تبدأ التذاكر من 30 ريالًا عبر ويبوك وتشمل جميع المناطق؛ الألعاب والتجارب برسوم إضافية. الأطفال دون الخامسة مجانًا."
    },
    venueName: { en: "Boulevard World", ar: "بوليفارد وورلد" }, area: "hittin", lat: 24.7781, lng: 46.5966,
    startsAt: d("2026-10-30", "16:00"), endsAt: d("2027-05-05", "02:00"), timeTBA: true,
    categories: ["family", "food", "date-night"], price: { kind: "from", amount: 30, note: { en: "Under 5 free", ar: "دون 5 سنوات مجانًا" } },
    organizer: "Riyadh Season", booking: "https://webook.com/en", photo: photo("bworld"),
    sourceUrl: "https://blog.wego.com/riyadh-boulevard-world/", checkedAt: C, featured: true
  },
  {
    id: "e-boulevard-city", slug: "boulevard-city-2026", placeId: "p-boulevard-city",
    title: { en: "Boulevard City nights", ar: "ليالي بوليفارد سيتي" },
    summary: { en: "Free entry to Riyadh Season's main zone: restaurants, stages and light shows.", ar: "دخول مجاني إلى المنطقة الرئيسية في موسم الرياض: مطاعم ومسارح وعروض ضوئية." },
    description: {
      en: "General entry to Boulevard City is free. Concerts, theater shows and attractions inside are ticketed separately on WeBook, for example the WWE Experience from SAR 37.50 and The Toy Shop at SAR 80.",
      ar: "الدخول العام إلى بوليفارد سيتي مجاني. الحفلات والمسرحيات والفعاليات بالداخل بتذاكر منفصلة عبر ويبوك، مثل تجربة WWE من 37.5 ريال ومتجر الألعاب بـ80 ريالًا."
    },
    venueName: { en: "Boulevard City", ar: "بوليفارد سيتي" }, area: "hittin", lat: 24.7681, lng: 46.6033,
    startsAt: d("2026-10-24", "16:00"), endsAt: d("2027-03-31", "02:00"), timeTBA: true,
    categories: ["family", "date-night", "food"], price: { kind: "free", note: { en: "Shows ticketed separately", ar: "العروض بتذاكر منفصلة" } },
    organizer: "Riyadh Season", booking: "https://webook.com/en", photo: photo("boulevard2"),
    sourceUrl: "https://boulevardriyadhsa.com/", checkedAt: C
  },
  {
    id: "e-aldirah-winter", slug: "aldirah-winter-2026", placeId: "p-deera-square",
    title: { en: "AlDirah Winter", ar: "شتاء الديرة" },
    summary: { en: "Riyadh Season comes to the old city around Masmak and Souq Al Zal. Free entry.", ar: "موسم الرياض في وسط المدينة القديم حول المصمك وسوق الزل. دخول مجاني." },
    description: {
      en: "The AlDirah Winter zone runs for 128 days from 1 November and brings heritage markets, performances and food stalls to downtown's historic squares. Entry is free. Take the metro to Qasr Al-Hokm (Blue and Orange lines) and walk in.",
      ar: "تجلب منطقة شتاء الديرة أسواقًا تراثية وعروضًا وأكشاك طعام إلى ساحات وسط الرياض التاريخية. الدخول مجاني. خذ المترو إلى محطة قصر الحكم (المساران الأزرق والبرتقالي)."
    },
    venueName: { en: "AlDirah, downtown", ar: "الديرة، وسط الرياض" }, area: "downtown", lat: 24.6310, lng: 46.7140,
    startsAt: d("2026-11-01", "16:00"), endsAt: d("2027-03-09", "00:00"), timeTBA: true,
    categories: ["culture", "family", "food", "shopping"], price: { kind: "free" },
    organizer: "Riyadh Season", booking: "https://webook.com/en", photo: photo("deera"),
    sourceUrl: "https://webook.com/blog/riyadh-season-2026-dates-zones-tickets/", checkedAt: C
  },
  {
    id: "e-falconry", slug: "king-abdulaziz-falconry-festival-2026",
    title: { en: "King Abdulaziz Falconry Festival", ar: "مهرجان الملك عبدالعزيز للصقور" },
    summary: { en: "Falcon races, beauty contests and auctions at the Saudi Falcons Club. Last days.", ar: "سباقات ومسابقات جمال ومزادات الصقور في نادي الصقور السعودي. آخر الأيام." },
    description: {
      en: "The national falconry festival runs from 17 to 30 November at the Saudi Falcons Club in Malham, north of Riyadh. Times vary by day. Expect speed races, hunting showcases and stalls selling falconry gear.",
      ar: "يقام مهرجان الصقور الوطني من 17 حتى 30 نوفمبر في نادي الصقور السعودي بملهم شمال الرياض. سباقات سرعة وعروض صيد وأكشاك لمستلزمات الصقارة."
    },
    venueName: { en: "Saudi Falcons Club, Malham", ar: "نادي الصقور السعودي، ملهم" }, area: "desert", lat: 25.1500, lng: 46.3500,
    startsAt: d("2026-11-17", "00:00"), endsAt: d("2026-12-01", "00:00"), timeTBA: true,
    categories: ["culture", "outdoor", "family"], price: { kind: "tba" }, organizer: "Saudi Falcons Club",
    photo: photo("falcon"), sourceUrl: "https://webook.com/blog/things-to-do-saudi-arabia-this-weekend/", checkedAt: C
  },
  {
    id: "e-museum-autumn", slug: "national-museum-autumn-programme-2026", placeId: "p-national-museum",
    title: { en: "National Museum autumn holiday programme", ar: "برنامج المتحف الوطني لإجازة الخريف" },
    summary: { en: "Family workshops and tours for the school holiday. Ends today.", ar: "ورش عائلية وجولات لإجازة المدارس. ينتهي اليوم." },
    description: {
      en: "The Saudi National Museum's autumn holiday programme for families and children runs through 28 November, alongside free entry to the permanent galleries.",
      ar: "يستمر برنامج المتحف الوطني لإجازة الخريف للعائلات والأطفال حتى 28 نوفمبر، مع دخول مجاني للقاعات الدائمة."
    },
    venueName: { en: "National Museum of Saudi Arabia", ar: "المتحف الوطني السعودي" }, area: "murabba", lat: 24.6476, lng: 46.7106,
    startsAt: d("2026-11-26", "09:00"), endsAt: d("2026-11-28", "22:00"),
    categories: ["kids", "family", "culture"], price: { kind: "free" }, organizer: "Museums Commission",
    photo: photo("museum"), sourceUrl: "https://webook.com/blog/things-to-do-saudi-arabia-this-weekend/", checkedAt: C
  },
  {
    id: "e-black-hat", slug: "black-hat-mea-2026",
    title: { en: "Black Hat MEA + Kingdom of Gaming", ar: "بلاك هات الشرق الأوسط + مملكة الألعاب" },
    summary: { en: "The region's biggest cybersecurity show, with a new gaming event alongside.", ar: "أكبر معرض للأمن السيبراني في المنطقة، مع فعالية ألعاب جديدة بجانبه." },
    description: {
      en: "Black Hat MEA runs 1 to 3 December, co-located for the first time with Kingdom of Gaming. Talks, hacking villages and a big expo floor. Registration is required.",
      ar: "يقام بلاك هات الشرق الأوسط من 1 إلى 3 ديسمبر، ولأول مرة بجانب فعالية مملكة الألعاب. محاضرات وقرى اختراق ومعرض كبير. التسجيل مطلوب."
    },
    venueName: { en: "Riyadh Exhibition & Convention Center, Malham", ar: "مركز الرياض للمعارض والمؤتمرات، ملهم" }, area: "north", lat: 25.0750, lng: 46.2500,
    startsAt: d("2026-12-01", "00:00"), endsAt: d("2026-12-04", "00:00"), timeTBA: true,
    categories: ["tech"], price: { kind: "tba", note: { en: "Registration required", ar: "التسجيل مطلوب" } }, organizer: "Tahaluf",
    photo: photo("exhibition"), sourceUrl: "https://en.wikipedia.org/wiki/Tahaluf", checkedAt: C
  },
  {
    id: "e-suwaidi-dec-3", slug: "al-suwaidi-park-cultural-nights-december",
    title: { en: "Al Suwaidi Park cultural nights", ar: "ليالي ثقافية في حديقة السويدي" },
    summary: { en: "Free Riyadh Season celebrations of the region's cultures. Book a free ticket first.", ar: "احتفالات مجانية بثقافات المنطقة ضمن موسم الرياض. احجز تذكرة مجانية أولًا." },
    description: {
      en: "Al Suwaidi Park hosts community cultural celebrations: Indonesia and the Philippines on 3–4 December, Bangladesh on 10–11 December (handicrafts and pop-up food stalls) and India on 12 December, with a Miss Rachel tribute show for kids on 18 December. Entry is free but must be booked in advance on WeBook.",
      ar: "تستضيف حديقة السويدي احتفالات ثقافية للجاليات في 3–4 و10–11 و12 ديسمبر، مع عرض تكريمي في 18 ديسمبر. الدخول مجاني لكن يجب الحجز مسبقًا عبر ويبوك."
    },
    venueName: { en: "Al Suwaidi Park", ar: "حديقة السويدي" }, area: "downtown", lat: 24.5920, lng: 46.6800,
    startsAt: d("2026-12-03", "00:00"), endsAt: d("2026-12-13", "00:00"), timeTBA: true,
    categories: ["culture", "family", "music"], price: { kind: "free", note: { en: "Book a free ticket", ar: "احجز تذكرة مجانية" } },
    organizer: "Riyadh Season", booking: "https://webook.com/en", photo: photo("concert"),
    sourceUrl: "https://www.listmag.com/en/see-do/events-entertainment/unmissable-events-already-confirmed-for-riyadh-season-3741", checkedAt: C
  },
  {
    id: "e-soundstorm", slug: "soundstorm-2026",
    title: { en: "MDLBEAST Soundstorm", ar: "ساوندستورم من MDLBEAST" },
    summary: { en: "The region's biggest music festival. Line-up and prices on the official site.", ar: "أكبر مهرجان موسيقي في المنطقة. البرنامج والأسعار على الموقع الرسمي." },
    description: {
      en: "Soundstorm is listed for Thursday 3 December 2026 from 6pm at Banban. Check MDLBEAST's site for stages, line-up and ticket tiers before you go.",
      ar: "ساوندستورم مدرج بتاريخ 3 ديسمبر 2026. راجع موقع MDLBEAST للمسارح والبرنامج وفئات التذاكر."
    },
    venueName: { en: "Banban, Riyadh", ar: "بنبان، الرياض" }, area: "north", lat: 24.9900, lng: 46.5300,
    startsAt: d("2026-12-03", "18:00"), endsAt: d("2026-12-04", "03:00"),
    categories: ["music", "date-night"], price: { kind: "tba" }, organizer: "MDLBEAST", booking: "https://mdlbeast.com",
    photo: photo("concert2"), sourceUrl: "https://calendar.scoopempire.com/events/riyadh/", checkedAt: C
  },
  {
    id: "e-new-jokes", slug: "new-jokes-comedy-show-dec-4",
    title: { en: "New Jokes Comedy Show", ar: "عرض نكت جديدة الكوميدي" },
    summary: { en: "Arabic stand-up night at Al-Deera Theater, Friday 9pm.", ar: "أمسية ستاند أب عربية في مسرح الديرة، الجمعة 9 مساءً." },
    description: {
      en: "A line-up of Arabic stand-up comics at Al-Deera Theater in the AlDirah zone. Tickets from SAR 65 on WeBook.",
      ar: "مجموعة من كوميديي الستاند أب العرب على مسرح الديرة في منطقة الديرة. التذاكر من 65 ريالًا عبر ويبوك."
    },
    venueName: { en: "Al-Deera Theater", ar: "مسرح الديرة" }, area: "downtown", lat: 24.6320, lng: 46.7130,
    startsAt: d("2026-12-04", "21:00"), endsAt: d("2026-12-04", "23:00"),
    categories: ["comedy", "date-night"], price: { kind: "from", amount: 65 }, organizer: "Riyadh Season", booking: "https://webook.com/en",
    photo: photo("comedy"), sourceUrl: "https://calendar.scoopempire.com/events/riyadh/", checkedAt: C
  },
  {
    id: "e-alfarra-helal", slug: "mohammed-alfarra-mohammed-helal-dec-11",
    title: { en: "Mohammed AlFarra & Mohammed Helal", ar: "محمد الفرا ومحمد هلال" },
    summary: { en: "Two Arabic comedians share the stage at Al Dirah.", ar: "كوميديان عربيان على مسرح واحد في الديرة." },
    description: {
      en: "A joint comedy night in the AlDirah Riyadh Season zone on 11 December. Tickets from SAR 85.",
      ar: "أمسية كوميدية مشتركة في منطقة الديرة بموسم الرياض يوم 11 ديسمبر. التذاكر من 85 ريالًا."
    },
    venueName: { en: "Al-Deera Theater", ar: "مسرح الديرة" }, area: "downtown", lat: 24.6320, lng: 46.7130,
    startsAt: d("2026-12-11", "00:00"), endsAt: d("2026-12-12", "00:00"), timeTBA: true,
    categories: ["comedy"], price: { kind: "from", amount: 85 }, organizer: "Riyadh Season", booking: "https://webook.com/en",
    photo: photo("comedy"), sourceUrl: "https://webook.com/en", checkedAt: C
  },
  {
    id: "e-mina-nader", slug: "mina-nader-boulevard-city-dec-12", placeId: "p-boulevard-city",
    title: { en: "Mina Nader live", ar: "مينا نادر مباشر" },
    summary: { en: "Stand-up comedy at Boulevard City.", ar: "ستاند أب كوميدي في بوليفارد سيتي." },
    description: { en: "Egyptian comedian Mina Nader performs at Boulevard City on 12 December. Tickets on WeBook.", ar: "الكوميدي المصري مينا نادر في بوليفارد سيتي يوم 12 ديسمبر. التذاكر عبر ويبوك." },
    venueName: { en: "Boulevard City", ar: "بوليفارد سيتي" }, area: "hittin", lat: 24.7681, lng: 46.6033,
    startsAt: d("2026-12-12", "00:00"), endsAt: d("2026-12-13", "00:00"), timeTBA: true,
    categories: ["comedy", "date-night"], price: { kind: "tba" }, organizer: "Riyadh Season", booking: "https://webook.com/en",
    photo: photo("comedy2"), sourceUrl: "https://calendar.scoopempire.com/events/riyadh/comedy/", checkedAt: C
  },
  {
    id: "e-hassan-gali", slug: "hassan-gali-dec-17",
    title: { en: "Hassan Gali comedy night", ar: "أمسية حسن قالي الكوميدية" },
    summary: { en: "Stand-up at Al Dirah, 17 December.", ar: "ستاند أب في الديرة، 17 ديسمبر." },
    description: { en: "Hassan Gali headlines a comedy night in the AlDirah zone. Tickets from SAR 85.", ar: "حسن قالي في أمسية كوميدية بمنطقة الديرة. التذاكر من 85 ريالًا." },
    venueName: { en: "Al-Deera Theater", ar: "مسرح الديرة" }, area: "downtown", lat: 24.6320, lng: 46.7130,
    startsAt: d("2026-12-17", "00:00"), endsAt: d("2026-12-18", "00:00"), timeTBA: true,
    categories: ["comedy"], price: { kind: "from", amount: 85 }, organizer: "Riyadh Season", booking: "https://webook.com/en",
    photo: photo("comedy"), sourceUrl: "https://webook.com/en", checkedAt: C
  },
  {
    id: "e-six-kings", slug: "six-kings-slam-2026",
    title: { en: "Six Kings Slam 2026", ar: "بطولة الملوك الستة 2026" },
    summary: { en: "Six of tennis's biggest names in a three-night exhibition tournament.", ar: "ستة من أكبر نجوم التنس في بطولة استعراضية على ثلاث ليالٍ." },
    description: {
      en: "The Six Kings Slam moves to 27–30 December this year, played across three nights at ANB Arena in Riyadh, and streamed on Netflix. Tickets start at SAR 200 (GA2), with GA1 at SAR 500 and VIP boxes at SAR 2,125.",
      ar: "تنتقل بطولة الملوك الستة هذا العام إلى 27–30 ديسمبر، على ثلاث ليالٍ في ذا فينيو بالرياض. تبدأ التذاكر من 200 ريال (GA2)، وGA1 بـ500 ريال، والمقصورات VIP بـ2,125 ريالًا."
    },
    venueName: { en: "ANB Arena, Riyadh", ar: "أرينا البنك العربي، الرياض" }, area: "hittin", lat: 24.7720, lng: 46.6010,
    startsAt: d("2026-12-27", "00:00"), endsAt: d("2026-12-31", "00:00"), timeTBA: true,
    categories: ["sports", "date-night"], price: { kind: "from", amount: 200 }, organizer: "Riyadh Season", booking: "https://webook.com/en",
    photo: photo("tennis"), sourceUrl: "https://webook.com/blog/riyadh-season-2026-dates-zones-tickets/", checkedAt: C, featured: true
  },
  {
    id: "e-nye-inact", slug: "in-act-new-years-eve-2026",
    title: { en: "IN ACT New Year's Eve show", ar: "عرض IN ACT ليلة رأس السنة" },
    summary: { en: "Riyadh Season's New Year's Eve show on 31 December.", ar: "عرض موسم الرياض ليلة رأس السنة في 31 ديسمبر." },
    description: { en: "Listed by Visit Saudi among Riyadh Season's December shows. Check the listing for venue and tickets.", ar: "مدرج في زيارة السعودية ضمن عروض موسم الرياض في ديسمبر. راجع الصفحة للمكان والتذاكر." },
    venueName: { en: "Riyadh Season", ar: "موسم الرياض" }, area: "hittin", lat: 24.7681, lng: 46.6033,
    startsAt: d("2026-12-31", "00:00"), endsAt: d("2027-01-01", "02:00"), timeTBA: true,
    categories: ["music", "date-night"], price: { kind: "tba" }, organizer: "Riyadh Season",
    photo: photo("fireworks"), sourceUrl: "https://www.visitsaudi.com/en/riyadh/riyadh-season", checkedAt: C
  },
  {
    id: "e-the-groves", slug: "the-groves-2026", placeId: "p-the-groves",
    title: { en: "The Groves", ar: "ذا قروفز" },
    summary: { en: "A leafy evening hideaway of boutique pop-up shops, restaurants and circus shows.", ar: "مكان مسائي بين الأشجار فيه متاجر مؤقتة ومطاعم وعروض سيرك." },
    description: {
      en: "The Groves is back for Riyadh Season, this year at Hizam Park in Ar Rafiah. Expect niche retail stores, pop-ups, restaurants and live shows under the trees. General admission is SAR 48 on weekdays and SAR 58 on weekends, booked in The Groves app; some attractions cost extra. Open 4pm to midnight Sunday to Wednesday, later on Thursdays and Fridays.",
      ar: "يعود ذا قروفز في موسم الرياض، هذه السنة في حديقة الحزام بالرفيعة. متاجر متخصصة ومحلات مؤقتة ومطاعم وعروض حية تحت الأشجار. الدخول 48 ريالًا أيام الأسبوع و58 ريالًا في الويكند عبر تطبيق ذا قروفز، وبعض الفعاليات برسوم إضافية. من 4 العصر حتى منتصف الليل من الأحد للأربعاء، ولوقت أطول الخميس والجمعة."
    },
    venueName: { en: "Hizam Park, Ar Rafiah", ar: "حديقة الحزام، الرفيعة" }, area: "north", lat: 24.7900, lng: 46.6000,
    startsAt: d("2026-11-08", "16:00"), endsAt: d("2027-03-31", "00:00"), dailyHours: { open: "16:00", close: "00:00" },
    categories: ["shopping", "date-night", "food"], price: { kind: "from", amount: 48, note: { en: "Weekdays; SAR 58 weekends", ar: "أيام الأسبوع؛ 58 ريال بالويكند" } },
    organizer: "Riyadh Season", booking: null, photo: null,
    sourceUrl: "https://whatsonsaudiarabia.com/2026/11/the-groves-2026-has-just-opened-its-doors/", checkedAt: C, featured: true
  },
  {
    id: "e-farmers-market", slug: "riyadh-farmers-market-2026",
    title: { en: "Riyadh Farmers Market", ar: "سوق المزارعين بالرياض" },
    summary: { en: "New this season: Saudi produce, flowers, honey, spices and handmade crafts. Opens 18 December.", ar: "جديد هذا الموسم: منتجات سعودية وزهور وعسل وبهارات وحرف يدوية. يفتح 18 ديسمبر." },
    description: {
      en: "A new Riyadh Season zone celebrating Saudi farms, with sections for plants and flowers; spices, honey and jam; fruit and vegetables; and an arts and crafts market, plus seasonal food. It opens on 18 December. The venue and closing date haven't been announced yet; we'll update this page when they are.",
      ar: "منطقة جديدة في موسم الرياض تحتفي بالمزارع السعودية، فيها أقسام للنباتات والزهور، والبهارات والعسل والمربى، والخضار والفواكه، وسوق للفنون والحرف، مع أكل موسمي. يفتح 18 ديسمبر. المكان وتاريخ الإغلاق لم يُعلنا بعد، وبنحدّث الصفحة أول ما ينعلنون."
    },
    venueName: { en: "Venue to be announced", ar: "المكان يُعلن لاحقًا" }, area: "north", lat: 24.7136, lng: 46.6753,
    startsAt: d("2026-12-18", "00:00"), endsAt: d("2027-03-31", "00:00"), timeTBA: true,
    categories: ["shopping", "food", "family", "outdoor"], price: { kind: "tba" }, organizer: "Riyadh Season",
    photo: photo("dates"), sourceUrl: "https://ksaexpats.com/riyadh-season-guide/", checkedAt: C
  },
  {
    id: "e-deal-expo", slug: "deal-expo-mega-outlet-2026",
    title: { en: "Deal Expo: Mega Outlet & Shoppers Exhibition", ar: "معرض ديل إكسبو: الأوتلت الكبير للمتسوقين" },
    summary: { en: "A big outlet-style shopping fair with special offers and family entertainment.", ar: "معرض تسوق بأسلوب الأوتلت مع عروض خاصة وترفيه للعائلة." },
    description: {
      en: "Deal Expo brings brands, discounts and family activities under one roof at the Riyadh International Convention & Exhibition Center. Listings give 26–29 December; one promoter says 26–28, so confirm with the organizer before you go.",
      ar: "يجمع ديل إكسبو العلامات التجارية والتخفيضات وأنشطة العائلة تحت سقف واحد في مركز الرياض الدولي للمؤتمرات والمعارض. التواريخ المعلنة 26–29 ديسمبر، وأحد المروجين يذكر 26–28، فتأكد من المنظم قبل الذهاب."
    },
    venueName: { en: "Riyadh International Convention & Exhibition Center", ar: "مركز الرياض الدولي للمؤتمرات والمعارض" }, area: "north", lat: 24.7560, lng: 46.6640,
    startsAt: d("2026-12-26", "00:00"), endsAt: d("2026-12-30", "00:00"), timeTBA: true,
    categories: ["shopping", "family"], price: { kind: "tba" }, organizer: "Deal Expo",
    photo: null, sourceUrl: "https://www.tradefairdates.com/Deal-Expo-M9028/Riyadh.html", checkedAt: C
  },
  {
    id: "e-qaisariah", slug: "al-qaisariah-market-aldirah",
    title: { en: "Al Qaisariah market & Samri nights", ar: "سوق القيصرية وليالي السامري" },
    summary: { en: "Old-Riyadh market stalls, Najdi food and Samri music in the AlDirah zone. Free entry.", ar: "بسطات سوق الرياض القديم وأكل نجدي وسامري في منطقة الديرة. الدخول مجاني." },
    description: {
      en: "Part of AlDirah Winter: browse the Al Qaisariah market and Al Moaiqliah Plaza, then stay for Samri nights, Najdi food and art in historic Riyadh. The zone runs for 128 days from 1 November.",
      ar: "جزء من شتاء الديرة: تجوّل في سوق القيصرية وساحة المعيقلية، وابقَ لليالي السامري والأكل النجدي والفن في الرياض التاريخية. تستمر المنطقة 128 يومًا من 1 نوفمبر."
    },
    venueName: { en: "Al Moaiqliah Plaza, AlDirah", ar: "ساحة المعيقلية، الديرة" }, area: "downtown", lat: 24.6300, lng: 46.7150, placeId: "p-souq-al-zal",
    startsAt: d("2026-11-01", "16:00"), endsAt: d("2027-03-09", "00:00"), timeTBA: true,
    categories: ["shopping", "culture", "music", "food"], price: { kind: "free" }, organizer: "Riyadh Season",
    photo: photo("zal"), sourceUrl: "https://www.listmag.com/en/see-do/events-entertainment/unmissable-events-already-confirmed-for-riyadh-season-3741", checkedAt: C
  },
  {
    id: "e-al-hisn-maze", slug: "al-hisn-maze-2026",
    title: { en: "Al Hisn Maze", ar: "متاهة الحصن" },
    summary: { en: "Riyadh Season obstacle challenge for adults (18+). SAR 150.", ar: "تحدي عقبات في موسم الرياض للكبار (18+). 150 ريال." },
    description: { en: "A timed obstacle maze for adults. WeBook lists it from 20 November to 19 December at SAR 150; another guide says it ended 28 November, so check WeBook before you go.", ar: "متاهة عقبات بالوقت للكبار. ويبوك يذكر أنها من 20 نوفمبر إلى 19 ديسمبر بسعر 150 ريال، ودليل آخر يقول إنها انتهت 28 نوفمبر، فتأكد من ويبوك قبل ما تروح." },
    venueName: { en: "Riyadh Season", ar: "موسم الرياض" }, area: "downtown", lat: 24.6312, lng: 46.7134,
    startsAt: d("2026-11-20", "00:00"), endsAt: d("2026-12-20", "00:00"), timeTBA: true,
    categories: ["sports", "date-night"], price: { kind: "from", amount: 150, note: { en: "18+", ar: "+18" } }, organizer: "Riyadh Season", booking: "https://webook.com/en",
    photo: null, sourceUrl: "https://webook.com/blog/riyadh-season-2026-dates-zones-tickets/", checkedAt: C
  },
  {
    id: "e-talal-alsheikh", slug: "talal-alsheikh-live-dec-10",
    title: { en: "Talal Alsheikh live", ar: "طلال الشيخ مباشر" },
    summary: { en: "Stand-up comedy night at the Crowne Plaza Riyadh RDC Hotel.", ar: "أمسية ستاند أب في فندق كراون بلازا الرياض." },
    description: { en: "Saudi comedian Talal Alsheikh performs on 10 December. Check the listing for times and tickets.", ar: "الكوميدي السعودي طلال الشيخ يقدم عرضه يوم 10 ديسمبر. راجع الإعلان للأوقات والتذاكر." },
    venueName: { en: "Crowne Plaza Riyadh RDC Hotel", ar: "فندق كراون بلازا الرياض" }, area: "north", lat: 24.7556, lng: 46.6638,
    startsAt: d("2026-12-10", "00:00"), endsAt: d("2026-12-11", "00:00"), timeTBA: true,
    categories: ["comedy", "date-night"], price: { kind: "tba" }, organizer: "Organizer listing",
    photo: null, sourceUrl: "https://calendar.scoopempire.com/events/riyadh/", checkedAt: C
  },
  {
    id: "e-riyadh-derby-dec", slug: "riyadh-derby-al-nassr-al-hilal-december-2026",
    title: { en: "Riyadh Derby: Al Nassr vs Al Hilal", ar: "ديربي الرياض: النصر ضد الهلال" },
    summary: { en: "The capital derby, Round 17 of the Saudi Pro League. Date and stadium being confirmed.", ar: "ديربي العاصمة، الجولة 17 من دوري روشن. التاريخ والملعب بانتظار التأكيد." },
    description: { en: "Listings give 10 or 11 December at Al-Awwal Park, and reports say it may move to King Fahd Sports City Stadium. Tickets go on sale through the official league and club channels once confirmed.", ar: "الإعلانات تذكر 10 أو 11 ديسمبر في ملعب الأول بارك، وتقارير تقول إنه قد ينتقل إلى استاد مدينة الملك فهد الرياضية. التذاكر تُطرح عبر القنوات الرسمية بعد التأكيد." },
    venueName: { en: "Al-Awwal Park (venue may change)", ar: "الأول بارك (قد يتغير الملعب)" }, area: "north", lat: 24.7890, lng: 46.6380,
    startsAt: d("2026-12-10", "00:00"), endsAt: d("2026-12-12", "00:00"), timeTBA: true,
    categories: ["sports"], price: { kind: "tba" }, organizer: "Saudi Pro League", booking: "https://www.spl.com.sa/en",
    photo: photo("stadium"), sourceUrl: "https://worldsoccertalk.com/news/cristiano-ronaldo-reportedly-set-to-see-al-nassr-vs-al-hilal-derby-in-spl-moved-from-al-awwal-park/", checkedAt: C, featured: true
  },
  {
    id: "e-turaif-evenings", slug: "at-turaif-evenings", placeId: "p-at-turaif",
    title: { en: "Evenings at At-Turaif", ar: "أمسيات حي الطريف" },
    summary: { en: "Lit-up mud-brick lanes, galleries and Najdi performances every night.", ar: "أزقة طينية مضاءة ومعارض وعروض نجدية كل ليلة." },
    description: {
      en: "At-Turaif opens daily from 5pm to midnight. Book the Diriyah pass online; children under 13 enter free. Arrive before sunset to see the walls turn gold, then walk to Bujairi Terrace for dinner.",
      ar: "يفتح حي الطريف يوميًا من الخامسة مساءً حتى منتصف الليل. احجز تصريح الدرعية إلكترونيًا؛ الأطفال دون 13 مجانًا. تعال قبل الغروب لترى الجدران تتحول للذهبي، ثم امشِ إلى مطل البجيري للعشاء."
    },
    venueName: { en: "At-Turaif, Diriyah", ar: "حي الطريف، الدرعية" }, area: "diriyah", lat: 24.7339, lng: 46.5753,
    startsAt: d("2026-11-01", "17:00"), endsAt: d("2027-04-30", "00:00"), dailyHours: { open: "17:00", close: "00:00" },
    categories: ["culture", "date-night", "family"], price: { kind: "from", amount: 100, note: { en: "Under 13 free", ar: "مجاني لمن هم دون 13" } },
    organizer: "Diriyah Company", booking: "https://tickets.diriyah.sa", photo: photo("turaif2"),
    sourceUrl: "https://www.diriyah.sa/at-turaif", checkedAt: C
  }
];

export const eventBySlug = (slug: string) => EVENTS.find(e => e.slug === slug);
