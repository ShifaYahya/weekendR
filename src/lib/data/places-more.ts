import type { Place } from "../types";

/* Cafés, restaurants, malls and fun centres from 2026 guides (Time Out Riyadh, What's On Saudi Arabia,
   the MICHELIN Guide Saudi Arabia 2026, MENA's 50 Best, Tripadvisor). Checked 28 Nov 2026.
   We don't invent prices: cafés and restaurants show a price level only where a source gives one.
   Pins marked approximate are placed at the district; the Google Maps button finds the exact spot. */
const C = "2026-11-28";
type K = Place["kind"];
const mk = (id: string, kind: K, en: string, ar: string, area: string, lat: number, lng: number, sumEn: string, sumAr: string, cats: string[], src: string, extra: Partial<Place> = {}): Place => ({
  id: `p-${id}`, slug: id, kind, name: { en, ar }, summary: { en: sumEn, ar: sumAr }, description: { en: sumEn, ar: sumAr },
  area, categories: cats, lat, lng, price: { kind: "tba" }, sourceUrl: src, checkedAt: C, approx: true, photo: null, ...extra
});

const TO_CAFES = "https://www.timeoutriyadh.com/food-drink/best-riyadh-coffee-shops";
const WO_CAFES = "https://whatsonsaudiarabia.com/2026/04/13-of-the-very-best-cafes-in-riyadh-right-now/";
const MICHELIN = "https://guide.michelin.com/sa/en/article/michelin-guide-ceremony/saudi-arabia-inaugural-michelin-guide-restaurant-selection";
const NAJDI = "https://destinationksa.com/en/saudi-restaurants-in-riyadh/";
const MALLS = "https://ksaexpats.com/list-of-shopping-malls-in-riyadh/";
const FUN = "https://saudinights.com/riyadh/best-indoor-activities-in-riyadh/";

export const MORE_PLACES: Place[] = [
  // ---------- specialty coffee ----------
  mk("boss-co-roastery", "cafe", "Boss.co Roastery", "بوس كو روستري", "olaya", 24.6985, 46.6850, "One of Olaya's must-visit roasteries for serious specialty coffee.", "من محامص العليا اللي لازم تزورها لعشاق القهوة المختصة.", ["food"], WO_CAFES),
  mk("amber-specialty-coffee", "cafe", "Amber Specialty Coffee", "أمبر للقهوة المختصة", "olaya", 24.7010, 46.6835, "Calm Olaya coffee bar for filter and espresso.", "مقهى هادئ في العليا للقهوة المقطرة والإسبريسو.", ["food"], WO_CAFES),
  mk("yamm-coffee-roasters", "cafe", "Yamm Coffee Roasters", "يم لتحميص القهوة", "olaya", 24.7040, 46.6815, "Homegrown roaster on the Olaya coffee trail.", "محمصة محلية على خط مقاهي العليا.", ["food"], WO_CAFES),
  mk("elixir-bunn", "cafe", "Elixir Bunn", "إكسير بن", "murabba", 24.6640, 46.6790, "One of Riyadh's specialty coffee pioneers, roasting since 2014. East Umm Al Hamam.", "من رواد القهوة المختصة في الرياض منذ 2014. أم الحمام الشرقي.", ["food"], TO_CAFES),
  mk("nooa-coffee", "cafe", "NOOA", "نوا", "olaya", 24.6880, 46.6450, "Design-led coffee spot in Laysen Valley.", "مقهى بتصميم لافت في وادي ليسن.", ["food", "date-night"], TO_CAFES),
  mk("unsorso-cafe", "cafe", "Unsorso Café", "أنسورسو", "north", 24.7530, 46.6600, "Minimal, polished specialty café in Al Muruj.", "مقهى مختص بتصميم بسيط وأنيق في المروج.", ["food"], TO_CAFES),
  mk("ulica-coffee", "cafe", "Ulica", "أوليكا", "north", 24.7790, 46.6550, "Well-known specialty stop in Al Ghadir, open late.", "محطة قهوة مختصة معروفة في الغدير، تفتح لوقت متأخر.", ["food", "date-night"], TO_CAFES),
  mk("atmosphere-specialty-coffee", "cafe", "Atmosphere Specialty Coffee", "أتموسفير للقهوة المختصة", "north", 24.7720, 46.7000, "Compact Al Mughrizat café for espresso, filter and cold brew.", "مقهى صغير في المغرزات للإسبريسو والمقطرة والقهوة الباردة.", ["food"], TO_CAFES),
  mk("haila-cafe", "cafe", "Haila", "هيلة", "downtown", 24.6312, 46.7160, "Specialty coffee inside historic Souq Al Zal. Perfect stop before Masmak.", "قهوة مختصة داخل سوق الزل التاريخي. وقفة مثالية قبل المصمك.", ["food", "culture"], TO_CAFES),
  mk("green-bottle", "cafe", "Green Bottle", "قرين بوتل", "north", 24.7700, 46.6250, "Specialty coffee and chocolate, with cocoa roasted in-house. Al Aqiq.", "قهوة مختصة وشوكولاتة بكاكاو محمص في المكان. العقيق.", ["food", "date-night"], TO_CAFES),
  mk("twenty-grams", "cafe", "Twenty Grams", "عشرين جرام", "malaz", 24.7400, 46.7600, "Neighbourhood specialty café in King Faisal District.", "مقهى مختص للحي في حي الملك فيصل.", ["food"], TO_CAFES),
  mk("half-million", "cafe", "Half Million", "هاف مليون", "olaya", 24.7050, 46.6800, "Popular Saudi specialty chain with seven branches around the city.", "سلسلة قهوة مختصة سعودية مشهورة بسبعة فروع في المدينة.", ["food"], TO_CAFES, { tags: ["chain"] }),
  mk("foam-olaya", "cafe", "FOAM", "فوم", "olaya", 24.7000, 46.6845, "Highly rated specialty café on Olaya Street.", "مقهى مختص بتقييم عالٍ في شارع العليا.", ["food"], "https://redirect.foursquare.com/s4059002/list/best-specialty-coffee-in-riyadh"),
  mk("ponte-coffee", "cafe", "Ponte Specialty Coffee & Roasters", "بونتي", "north", 24.8100, 46.6150, "Al Malqa roaster-café with a strong filter menu.", "محمصة ومقهى في الملقا بقائمة مقطرة قوية.", ["food"], "https://redirect.foursquare.com/s4059002/list/best-specialty-coffee-in-riyadh"),
  mk("talqimah-tea", "cafe", "Talqimah", "تلقيمة", "olaya", 24.6990, 46.6860, "Tea room on Olaya for loose-leaf teas and Saudi sweets.", "بيت شاي في العليا للشاي الورقي والحلويات.", ["food"], "https://redirect.foursquare.com/s4059002/list/best-specialty-coffee-in-riyadh"),

  // ---------- restaurants ----------
  mk("najd-village", "restaurant", "Najd Village", "قرية نجد", "malaz", 24.7270, 46.7020, "Riyadh's best-loved traditional Najdi house since 1996. Michelin Bib Gourmand 2026. Order kabsa, jareesh and margoog.", "أشهر مطعم نجدي تقليدي في الرياض منذ 1996. بيب غورماند ميشلان 2026. اطلب الكبسة والجريش والمرقوق.", ["food", "family", "culture"], NAJDI, { price: { kind: "from", amount: 100, note: { en: "About SAR 100–200 per person", ar: "تقريبًا 100–200 ريال للشخص" } }, priceLevel: 2, featured: true }),
  mk("tameesa", "restaurant", "Tameesa", "تميسة", "north", 24.7600, 46.6600, "Traditional Saudi cooking at good value. Michelin Bib Gourmand 2026.", "طبخ سعودي تقليدي بسعر معقول. بيب غورماند ميشلان 2026.", ["food", "family"], MICHELIN, { priceLevel: 2 }),
  mk("aseeb", "restaurant", "Aseeb", "عسيب", "north", 24.7650, 46.6400, "Najdi food and hospitality by a husband-and-wife team. #39 on MENA's 50 Best 2025. Lunch is easiest for walk-ins.", "أكل وضيافة نجدية من زوجين. المركز 39 في قائمة أفضل 50 مطعمًا في الشرق الأوسط 2025. الغداء أسهل بدون حجز.", ["food", "family", "culture"], "https://www.theworlds50best.com/mena/en/the-list/Aseeb.html", { priceLevel: 3, featured: true }),
  mk("em-sherif-cafe", "restaurant", "Em Sherif Café", "أم شريف كافيه", "olaya", 24.6950, 46.6800, "Lebanese café-restaurant. Michelin Bib Gourmand 2026.", "مطعم ومقهى لبناني. بيب غورماند ميشلان 2026.", ["food", "date-night"], MICHELIN, { priceLevel: 3 }),
  mk("fi-glbak", "restaurant", "Fi Glbak", "في قلبك", "north", 24.7800, 46.6400, "Saudi comfort food. Michelin Bib Gourmand 2026.", "أكل سعودي مريح. بيب غورماند ميشلان 2026.", ["food", "family"], MICHELIN, { priceLevel: 2 }),
  mk("kayzo", "restaurant", "KAYZŌ", "كايزو", "north", 24.7700, 46.6450, "Japanese-inspired kitchen. Michelin Bib Gourmand 2026.", "مطبخ مستوحى من اليابان. بيب غورماند ميشلان 2026.", ["food", "date-night"], MICHELIN, { priceLevel: 3 }),
  mk("mirzam", "restaurant", "Mirzam", "مرزم", "north", 24.7750, 46.6300, "Michelin Bib Gourmand 2026 pick.", "من اختيارات بيب غورماند ميشلان 2026.", ["food"], MICHELIN, { priceLevel: 2 }),
  mk("sasani", "restaurant", "Sasani", "ساساني", "north", 24.7650, 46.6550, "Persian-inspired cooking. Michelin Bib Gourmand 2026.", "طبخ مستوحى من المطبخ الفارسي. بيب غورماند ميشلان 2026.", ["food", "date-night"], MICHELIN, { priceLevel: 3 }),
  mk("tofareya", "restaurant", "Tofareya", "طفرية", "north", 24.7600, 46.6500, "Modern Saudi kitchen often named a must-try.", "مطبخ سعودي عصري يُذكر دائمًا كتجربة لازم تجربها.", ["food"], NAJDI, { priceLevel: 3 }),
  mk("thara", "restaurant", "Thara", "ثرى", "north", 24.7550, 46.6450, "A love letter to Najdi culture, plate by plate.", "رسالة حب للثقافة النجدية في كل طبق.", ["food", "culture", "date-night"], NAJDI, { priceLevel: 3 }),
  mk("suhail", "restaurant", "Suhail", "سهيل", "north", 24.7700, 46.6350, "Traditional flavours with a modern twist.", "نكهات تقليدية بلمسة عصرية.", ["food", "date-night"], NAJDI, { priceLevel: 3 }),
  mk("flour-and-firewood", "restaurant", "Flour & Firewood", "فلور آند فايروود", "north", 24.7550, 46.6400, "Wood-fired cooking, featured by The World's 50 Best Discovery.", "طبخ على الحطب، مذكور في قائمة اكتشافات أفضل 50 مطعمًا في العالم.", ["food", "date-night"], "https://www.theworlds50best.com/discovery/Establishments/Saudi-Arabia/Riyadh/Flour-and-Firewood.html", { priceLevel: 3 }),
  mk("lunch-room", "restaurant", "Lunch Room", "لنش روم", "north", 24.7600, 46.6350, "Relaxed all-day dining on MENA's 50 Best list.", "مطعم طوال اليوم بأجواء مريحة ضمن قائمة أفضل 50 مطعمًا في الشرق الأوسط.", ["food", "family"], "https://www.theworlds50best.com/mena/en/the-list/Lunch-Room.html", { priceLevel: 3 }),
  mk("maiz-bujairi", "restaurant", "Maiz, Bujairi Terrace", "ميز، مطل البجيري", "diriyah", 24.7362, 46.5772, "Homegrown Saudi dining with At-Turaif views.", "مطعم سعودي محلي بإطلالة على حي الطريف.", ["food", "date-night"], "https://www.diriyah.sa/en/bujairi-terrace", { priceLevel: 3 }),

  // ---------- malls ----------
  mk("kingdom-centre-mall", "shopping", "Kingdom Centre Mall", "مول المملكة", "olaya", 24.7114, 46.6744, "Luxury mall at the foot of Kingdom Centre, with the Sky Bridge above.", "مول فاخر أسفل برج المملكة، وفوقه جسر السماء.", ["shopping", "family"], MALLS, { approx: false, price: { kind: "free" }, priceLevel: 4 }),
  mk("al-faisaliah-mall", "shopping", "Al Faisaliah Mall", "مول الفيصلية", "olaya", 24.6905, 46.6853, "Designer shopping under Al Faisaliah tower, next to King Fahad Library.", "تسوق ماركات أسفل برج الفيصلية بجوار مكتبة الملك فهد.", ["shopping"], MALLS, { approx: false, price: { kind: "free" }, priceLevel: 4 }),
  mk("riyadh-park", "shopping", "Riyadh Park", "الرياض بارك", "north", 24.7560, 46.6290, "One of the city's newest big malls, near KAFD, with cinemas and kids' attractions.", "من أحدث المولات الكبيرة قرب كافد، فيه سينما وألعاب أطفال.", ["shopping", "family", "kids"], MALLS, { price: { kind: "free" } }),
  mk("al-nakheel-mall", "shopping", "Al Nakheel Mall", "النخيل مول", "north", 24.7700, 46.7140, "Family favourite with 200+ stores, a cinema and bowling.", "مول عائلي فيه أكثر من 200 محل وسينما وبولينج.", ["shopping", "family", "kids"], MALLS, { price: { kind: "free" } }),
  mk("panorama-mall", "shopping", "Panorama Mall", "بانوراما مول", "olaya", 24.6930, 46.6700, "Big mall on Takhassusi Road: fashion, supermarket, home and food.", "مول كبير على طريق التخصصي: أزياء وسوبرماركت وأثاث ومطاعم.", ["shopping", "family"], MALLS, { price: { kind: "free" } }),
  mk("granada-center", "shopping", "Granada Center", "غرناطة مول", "north", 24.7850, 46.7300, "East Riyadh mall with cinema and kids' amusement area. Eastern Ring Road, exit 9.", "مول شرق الرياض فيه سينما وألعاب أطفال. الدائري الشرقي مخرج 9.", ["shopping", "family", "kids"], MALLS, { price: { kind: "free" }, photo: null }),
  mk("hayat-mall", "shopping", "Hayat Mall", "حياة مول", "north", 24.7440, 46.6830, "Long-running family mall on King Abdulaziz Road.", "مول عائلي قديم ومعروف على طريق الملك عبدالعزيز.", ["shopping", "family"], MALLS, { price: { kind: "free" } }),
  mk("riyadh-gallery-mall", "shopping", "Riyadh Gallery Mall", "رياض جاليري", "north", 24.7430, 46.6580, "Mid-range mall on King Fahd Road, popular for cafés.", "مول متوسط على طريق الملك فهد، مشهور بمقاهيه.", ["shopping", "food"], MALLS, { price: { kind: "free" } }),

  // ---------- fun, gaming and family entertainment ----------
  mk("gravity-riyadh", "fun", "Gravity Riyadh", "جرافيتي الرياض", "north", 24.8250, 46.6400, "Trampolines, climbing walls, zip line, ropes course, bowling, soft play and arcade. Al Yasmin.", "ترامبولين وجدران تسلق وزيب لاين وحبال وبولينج وألعاب أطفال وأركيد. الياسمين.", ["kids", "family", "sports"], "https://www.tripadvisor.com/Attraction_Review-g293995-d32997044-Reviews-Gravity_Riyadh-Riyadh_Riyadh_Province.html", { featured: true }),
  mk("bounce-riyadh", "fun", "Bounce Riyadh", "باونس الرياض", "north", 24.7700, 46.6500, "Indoor trampoline park for kids, teens and adults.", "حديقة ترامبولين داخلية للأطفال والمراهقين والكبار.", ["kids", "sports", "family"], FUN),
  mk("sky-zone-riyadh", "fun", "Sky Zone", "سكاي زون", "north", 24.7650, 46.6600, "Trampoline park with dodgeball and foam pits.", "حديقة ترامبولين مع دودج بول وحفر إسفنج.", ["kids", "sports"], FUN),
  mk("hoba-loba", "fun", "Hoba Loba", "هوبا لوبا", "north", 24.7600, 46.6700, "Trampoline and play park for kids.", "حديقة ترامبولين وألعاب للأطفال.", ["kids", "family"], FUN),
  mk("billy-beez", "fun", "Billy Beez", "بيلي بيز", "north", 24.7560, 46.6290, "Giant indoor climbing playground for little ones.", "ملعب تسلق داخلي ضخم للصغار.", ["kids", "family"], FUN),
  mk("superpark-riyadh", "fun", "SuperPark Riyadh", "سوبر بارك الرياض", "north", 24.7700, 46.6400, "Finnish-style activity park: climbing, skating, ball games.", "حديقة أنشطة على الطريقة الفنلندية: تسلق وتزلج وألعاب كرة.", ["kids", "family", "sports"], FUN),
  mk("strike-bowling", "fun", "Strike Bowling, The Ritz-Carlton", "سترايك بولينج، ريتز كارلتون", "olaya", 24.6650, 46.6330, "All-weather bowling at The Ritz-Carlton Riyadh.", "بولينج في كل الأجواء داخل فندق ريتز كارلتون الرياض.", ["sports", "family", "date-night"], FUN),
  mk("battlekart-riyadh", "fun", "BattleKart", "باتل كارت", "north", 24.7900, 46.6600, "Indoor karting mixed with a video game projected on the track.", "سباق كارتينج داخلي مع لعبة فيديو معروضة على المضمار.", ["sports", "date-night"], FUN),
  mk("sala-karting", "fun", "Sala Karting", "صالة كارتينج", "north", 24.8000, 46.7000, "Professional karting track; ages 10 and up.", "مضمار كارتينج احترافي، للأعمار 10 سنوات وأكثر.", ["sports"], FUN),
  mk("al-hokair-land", "fun", "Al Hokair Land", "الحكير لاند", "north", 24.7900, 46.7400, "Indoor-outdoor amusement park: rides, skating, trampolines, arcade and a 4D cinema.", "مدينة ملاهي داخلية وخارجية: ألعاب وتزلج وترامبولين وأركيد وسينما رباعية الأبعاد.", ["kids", "family"], FUN),
  mk("magic-planet", "fun", "Magic Planet", "ماجيك بلانيت", "north", 24.7560, 46.6290, "Mall arcade with laser tag and bumper cars.", "صالة ألعاب في المولات فيها ليزر تاق وسيارات تصادم.", ["kids", "family"], FUN, { tags: ["chain"] }),
  mk("sparkys", "fun", "Sparky's", "سباركيز", "north", 24.7700, 46.7140, "Reliable mall arcade: bumper cars, soft play, mini rides, prize games.", "أركيد مولات مضمون: سيارات تصادم وألعاب ناعمة وألعاب صغيرة وجوائز.", ["kids", "family"], FUN, { tags: ["chain"] }),
  mk("go4fun", "fun", "Go4Fun", "قو فور فن", "north", 24.7650, 46.7200, "Trampolines, arcade games and go-karts under one roof.", "ترامبولين وألعاب أركيد وكارتينج تحت سقف واحد.", ["kids", "sports", "family"], FUN)
];
