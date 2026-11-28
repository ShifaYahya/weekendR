import { NextResponse } from "next/server";
import { z } from "zod";
import { aiPlan, hasAI, type Plan } from "@/lib/ai";
import { findEvents, findPlaces } from "@/lib/repo";
import { scopeRange, fromIsoDate, isoDate, placeOpenAt } from "@/lib/time";
import { haversineKm, driveMin } from "@/lib/format";
import type { EventItem, Place } from "@/lib/types";

const Body = z.object({
  text: z.string().max(600).default(""),
  budget: z.number().min(0).max(20000).default(300),
  who: z.enum(["solo", "couple", "family", "friends"]).default("family"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  start: z.string().regex(/^\d{2}:\d{2}$/).default("16:00"),
  hours: z.number().min(2).max(12).default(5),
  carFree: z.boolean().default(false),
  lang: z.enum(["en", "ar"]).default("en")
});

const cost = (p: { price: Place["price"] }, people: number) => (p.price.kind === "from" ? p.price.amount * people : 0);

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Check the form and try again." }, { status: 400 });
  const b = parsed.data;
  const date = b.date ?? isoDate(new Date());
  const [ds] = scopeRange("date", new Date(), date);
  const startAt = new Date(fromIsoDate(date).getTime() + (Number(b.start.slice(0, 2)) * 60 + Number(b.start.slice(3))) * 60_000);
  const endAt = new Date(startAt.getTime() + b.hours * 3600_000);
  const people = b.who === "solo" ? 1 : b.who === "couple" ? 2 : b.who === "family" ? 4 : 3;
  const wantKids = b.who === "family" || /kid|child|طفل|أطفال|عيال/i.test(b.text);

  const [events, places] = await Promise.all([findEvents({ scope: "date", date }), findPlaces({ metro: b.carFree || undefined })]);
  const evs = events.filter(e => new Date(e.startsAt) < endAt && new Date(e.endsAt) > startAt && (!b.carFree || false || places.some(p => p.id === e.placeId)));
  const pls = places.filter(p => p.area !== "desert" || b.hours >= 6);

  const candidates = [
    ...evs.map(e => ({ id: e.id, type: "event", title: e.title.en, area: e.area, categories: e.categories, price: e.price, startsAt: e.startsAt, endsAt: e.endsAt, dailyHours: e.dailyHours, timeTBA: e.timeTBA, lat: e.lat, lng: e.lng })),
    ...pls.map(p => ({ id: p.id, type: "place", kind: p.kind, title: p.name.en, area: p.area, categories: p.categories, price: p.price, priceLevel: p.priceLevel, hours: p.hours, metro: p.metro, lat: p.lat, lng: p.lng, openAtStart: placeOpenAt(p.hours, startAt) }))
  ];

  const request = `${b.text || "A good outing"}. Budget SAR ${b.budget} total for ${people} ${people === 1 ? "person" : "people"} (${b.who}). Date ${date}, from ${b.start} for about ${b.hours} hours.${b.carFree ? " No car: metro and walking only." : ""}`;
  let plan: Plan | null = hasAI ? await aiPlan(request, b.lang, candidates) : null;
  const source = plan ? "ai" : "rules";
  if (!plan) plan = rulesPlan({ evs, pls, startAt, endAt, budget: b.budget, people, wantKids, lang: b.lang, carFree: b.carFree });
  void ds;
  return NextResponse.json({ plan, source, date });
}

/** Simple, honest fallback planner: fit live events and open places into the window within budget. */
function rulesPlan(o: { evs: EventItem[]; pls: Place[]; startAt: Date; endAt: Date; budget: number; people: number; wantKids: boolean; lang: "en" | "ar"; carFree: boolean }): Plan {
  const ar = o.lang === "ar";
  const score = (cats: string[]) => (o.wantKids ? (cats.includes("kids") ? 3 : cats.includes("family") ? 2 : 0) : cats.includes("date-night") ? 2 : 1);
  const pool = [
    ...o.evs.map(e => ({ id: e.id, title: ar ? e.title.ar : e.title.en, cats: e.categories, price: e.price, lat: e.lat, lng: e.lng, food: e.categories.includes("food") })),
    ...o.pls.filter(p => placeOpenAt(p.hours, o.startAt) !== false).map(p => ({ id: p.id, title: ar ? p.name.ar : p.name.en, cats: p.categories, price: p.price, lat: p.lat, lng: p.lng, food: p.kind === "cafe" || p.kind === "restaurant" }))
  ].sort((a, b) => score(b.cats) - score(a.cats));
  const steps: Plan["steps"] = []; let spent = 0; let t = o.startAt.getTime(); let prev: { lat: number; lng: number } | null = null;
  const slot = Math.max(90, ((o.endAt.getTime() - o.startAt.getTime()) / 60000) / 3);
  const pick = (food: boolean) => pool.find(x => x.food === food && !steps.some(s => s.itemId === x.id) && spent + cost(x, o.people) <= o.budget && (!prev || haversineKm(prev, x) < 15));
  for (const food of [false, true, false]) {
    const x = pick(food) ?? pick(!food); if (!x || t >= o.endAt.getTime()) break;
    const km = prev ? haversineKm(prev, x) : 0; t += km ? driveMin(km) * 60_000 : 0;
    const c = cost(x, o.people); spent += c;
    steps.push({ time: new Date(t + 3 * 3600_000).toISOString().slice(11, 16), itemId: x.id, title: x.title, why: ar ? "يناسب وقتك وميزانيتك" : "Fits your time and budget", costSar: c,
      travel: !prev ? (ar ? "نقطة البداية" : "Start here") : o.carFree ? (ar ? "بالمترو والمشي" : "By metro and on foot") : `~${driveMin(km)} ${ar ? "دقيقة بالسيارة" : "min drive"}` });
    prev = x; t += slot * 60_000;
  }
  const alternatives = pool.filter(x => !steps.some(s => s.itemId === x.id)).slice(0, 3).map(x => ({ itemId: x.id, title: x.title, why: ar ? "خيار بديل قريب" : "A good backup nearby" }));
  return {
    title: ar ? "خطتك" : "Your plan", summary: ar ? "خطة مبنية على الفعاليات والأماكن المفتوحة في وقتك." : "Built from what's actually on and open in your time window.",
    steps, alternatives, totalSar: spent,
    tips: [ar ? "تأكد من الأسعار والأوقات في صفحة المصدر قبل الذهاب." : "Check prices and times on each source page before you go.", ar ? "بعض الأماكن تغلق وقت الصلاة." : "Some places close briefly at prayer times."]
  };
}
