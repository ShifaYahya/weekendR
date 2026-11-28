import type { Dict } from "./i18n";
import type { EventItem, Locale, Place, Price } from "./types";
import { fmtDay, fmtTime } from "./time";

export function priceLabel(p: Price, d: Dict, l: Locale) {
  const base = p.kind === "free" ? d.card.free : p.kind === "from" ? d.card.from(p.amount) : d.card.tba;
  return p.note ? `${base} · ${p.note[l]}` : base;
}
export const priceShort = (p: Price, d: Dict) => (p.kind === "free" ? d.card.free : p.kind === "from" ? d.card.from(p.amount) : d.card.tba);

export function whenLabel(e: EventItem, l: Locale, d: Dict) {
  const multi = new Date(e.endsAt).getTime() - new Date(e.startsAt).getTime() > 36 * 3600_000;
  if (multi) {
    const range = `${fmtDay(e.startsAt, l, { day: "numeric", month: "short" })} – ${fmtDay(new Date(new Date(e.endsAt).getTime() - 1), l, { day: "numeric", month: "short", year: "numeric" })}`;
    return e.dailyHours ? `${range} · ${d.card.daily} ${e.dailyHours.open}–${e.dailyHours.close}` : range;
  }
  return e.timeTBA ? `${fmtDay(e.startsAt, l)} · ${d.card.timeTBA}` : `${fmtDay(e.startsAt, l)} · ${fmtTime(e.startsAt, l)}`;
}

export const mapsUrl = (name: string, _lat?: number, _lng?: number) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, Riyadh`)}`;

const gcalDate = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
export function gcalUrl(e: EventItem, url: string) {
  // multi-day runs become a single-day entry for the next session so the calendar isn't blocked for months
  const long = new Date(e.endsAt).getTime() - new Date(e.startsAt).getTime() > 36 * 3600_000;
  let s = e.startsAt, en = e.endsAt;
  if (long) { const start = new Date(Math.max(Date.now(), +new Date(e.startsAt))); s = start.toISOString(); en = new Date(start.getTime() + 3 * 3600_000).toISOString(); }
  const p = new URLSearchParams({ action: "TEMPLATE", text: e.title.en, dates: `${gcalDate(s)}/${gcalDate(en)}`, details: `${e.summary.en}\n\n${url}`, location: `${e.venueName.en}, Riyadh`, ctz: "Asia/Riyadh" });
  return `https://calendar.google.com/calendar/render?${p}`;
}
export const waUrl = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

export function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371, toR = (x: number) => (x * Math.PI) / 180;
  const dLat = toR(b.lat - a.lat), dLng = toR(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toR(a.lat)) * Math.cos(toR(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
/** Rough Riyadh drive time: city roads average ~30 km/h door to door plus parking. */
export const driveMin = (km: number) => Math.round(6 + km * 2);

export const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const isPlace = (x: EventItem | Place): x is Place => "kind" in x;
