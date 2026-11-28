import "server-only";
import { cache } from "react";
import { hasDb, q } from "./db";
import { EVENTS } from "./data/events";
import { PLACES } from "./data/places";
import { AREAS, CATEGORIES } from "./data/taxonomy";
import type { EventItem, Place } from "./types";
import { isLive, overlaps, scopeRange, type Scope } from "./time";
import { nearestStation } from "./metro";

const withMetro = <T extends { lat: number; lng: number; metro?: unknown; approx?: boolean }>(x: T): T => {
  if (x.approx) return { ...x, metro: null };
  const n = nearestStation(x.lat, x.lng, 1.2);
  return { ...x, metro: n ? { station: n.station, walkMin: n.walkMin } : null };
};

const SEED_VERSION = "2026-11-28.3";

/** Insert built-in listings once per seed version. Admin edits are kept (on conflict do nothing). */
const ensureSeed = cache(async () => {
  if (!hasDb) return;
  const [m] = await q<{ value: string }>(`select value from meta where key = 'seed_version'`);
  if (m?.value === SEED_VERSION) return;
  for (const p of PLACES)
    await q(`insert into places (id, slug, data, status, featured) values ($1,$2,$3,'published',$4) on conflict (id) do update set data = excluded.data where places.owner_id is null`,
      [p.id, p.slug, JSON.stringify(p), !!p.featured]);
  for (const e of EVENTS)
    await q(`insert into events (id, slug, data, status, featured, starts_at, ends_at, dedupe_key) values ($1,$2,$3,'published',$4,$5,$6,$7)
             on conflict (id) do update set data = excluded.data, starts_at = excluded.starts_at, ends_at = excluded.ends_at where events.owner_id is null`,
      [e.id, e.slug, JSON.stringify(e), !!e.featured, e.startsAt, e.endsAt, dedupeKey(e)]);
  await q(`insert into meta (key, value) values ('seed_version', $1) on conflict (key) do update set value = excluded.value`, [SEED_VERSION]);
});

export const dedupeKey = (e: Pick<EventItem, "title" | "startsAt" | "venueName">) =>
  `${e.title.en} ${e.venueName.en} ${e.startsAt.slice(0, 10)}`.toLowerCase().replace(/[^a-z0-9؀-ۿ ]/g, "");

type Row<T> = { data: T; status: string; featured: boolean; sponsored?: boolean; owner_id: string | null; created_at?: string };
const merge = <T extends object>(r: Row<T>): T => ({ ...r.data, status: r.status, featured: r.featured, sponsored: r.sponsored, ownerId: r.owner_id, createdAt: r.created_at } as T);

export const allEvents = cache(async (includeAll = false): Promise<EventItem[]> => {
  if (!hasDb) return EVENTS.map(e => withMetro({ ...e, status: "published" as const }));
  await ensureSeed();
  const rows = await q<Row<EventItem>>(`select data, status, featured, sponsored, owner_id, created_at from events ${includeAll ? "" : "where status = 'published'"} order by starts_at`);
  return rows.map(merge).map(withMetro);
});

export const allPlaces = cache(async (includeAll = false): Promise<Place[]> => {
  if (!hasDb) return PLACES.map(p => withMetro({ ...p, status: "published" as const }));
  await ensureSeed();
  const rows = await q<Row<Place>>(`select data, status, featured, owner_id, created_at from places ${includeAll ? "" : "where status = 'published'"}`);
  return rows.map(merge).map(withMetro);
});

export type EventFilter = { scope?: Scope; date?: string; cat?: string; area?: string; free?: boolean; metro?: boolean; q?: string; now?: Date };

export function matchText(hay: string, needle: string) {
  const n = needle.toLowerCase().trim();
  if (!n) return true;
  const h = hay.toLowerCase();
  if (n.includes("free") || n.includes("مجان")) return h.includes("free") || h.includes("مجاني");
  return n.split(/\s+/).every(w => h.includes(w));
}

export async function findEvents(f: EventFilter = {}) {
  const now = f.now ?? new Date();
  const range = scopeRange(f.scope ?? "all", now, f.date);
  const list = (await allEvents()).filter(e => {
    if (new Date(e.endsAt) <= now) return false;
    if (f.scope === "now" ? !isLive(e, now) : !overlaps(e, range)) return false;
    if (f.cat && !e.categories.includes(f.cat)) return false;
    if (f.area && e.area !== f.area) return false;
    if (f.free && e.price.kind !== "free") return false;
    if (f.metro && !e.metro) return false;
    if (f.q) {
      const hay = [e.title.en, e.title.ar, e.summary.en, e.summary.ar, e.venueName.en, e.venueName.ar, e.area, ...e.categories, e.price.kind === "free" ? "free مجاني" : ""].join(" ");
      if (!matchText(hay, f.q)) return false;
    }
    return true;
  });
  // sponsored first, then featured, then soonest to end for multi-day runs and soonest start otherwise
  return list.sort((a, b) => Number(!!b.sponsored) - Number(!!a.sponsored) || Number(!!b.featured) - Number(!!a.featured) || +new Date(a.startsAt) - +new Date(b.startsAt));
}

export async function findPlaces(f: { cat?: string; area?: string; free?: boolean; metro?: boolean; q?: string; kind?: string } = {}) {
  return (await allPlaces()).filter(p => {
    if (f.cat && !p.categories.includes(f.cat)) return false;
    if (f.area && p.area !== f.area) return false;
    if (f.kind && p.kind !== f.kind) return false;
    if (f.free && p.price.kind !== "free") return false;
    if (f.metro && !p.metro) return false;
    if (f.q && !matchText([p.name.en, p.name.ar, p.summary.en, p.summary.ar, p.area, ...p.categories, ...(p.tags ?? []), p.price.kind === "free" ? "free مجاني" : ""].join(" "), f.q)) return false;
    return true;
  }).sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
}

export const getEvent = async (slug: string) => (await allEvents(true)).find(e => e.slug === slug) ?? null;
export const getPlace = async (slug: string) => (await allPlaces(true)).find(p => p.slug === slug) ?? null;
export const getPlaceById = async (id?: string | null) => (id ? (await allPlaces(true)).find(p => p.id === id) ?? null : null);

/** Count of listings per day for the next n days (multi-day runs count on each day). */
export async function dayCounts(n = 7, now = new Date()) {
  const evs = await allEvents();
  const out: { date: Date; count: number }[] = [];
  for (let i = 0; i < n; i++) {
    const [a, b] = scopeRange("date", now, undefined);
    const start = new Date(a.getTime() + i * 86400_000), end = new Date(b.getTime() + i * 86400_000);
    out.push({ date: start, count: evs.filter(e => overlaps(e, [i === 0 ? now : start, end])).length });
  }
  return out;
}

export async function stats() {
  const [e, p] = await Promise.all([allEvents(), allPlaces()]);
  return { events: e.length, places: p.length, live: e.filter(x => isLive(x)).length };
}

export { AREAS, CATEGORIES };

/* ---------- writes (need a database) ---------- */
export async function track(itemType: "event" | "place", itemId: string, kind: string, userId?: string | null) {
  if (!hasDb) return;
  await q(`insert into interactions (item_type, item_id, kind, user_id) values ($1,$2,$3,$4)`, [itemType, itemId, kind, userId ?? null]);
}

export async function upsertEvent(e: EventItem, ownerId: string | null, status: string) {
  await q(`insert into events (id, slug, data, status, owner_id, featured, sponsored, starts_at, ends_at, dedupe_key)
           values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
           on conflict (id) do update set data = excluded.data, status = excluded.status, starts_at = excluded.starts_at, ends_at = excluded.ends_at, dedupe_key = excluded.dedupe_key, updated_at = now()`,
    [e.id, e.slug, JSON.stringify(e), status, ownerId, !!e.featured, !!e.sponsored, e.startsAt, e.endsAt, dedupeKey(e)]);
}

export async function upsertPlace(p: Place, ownerId: string | null, status: string) {
  await q(`insert into places (id, slug, data, status, owner_id, featured) values ($1,$2,$3,$4,$5,$6)
           on conflict (id) do update set data = excluded.data, status = excluded.status, updated_at = now()`,
    [p.id, p.slug, JSON.stringify(p), status, ownerId, !!p.featured]);
}

/** Possible duplicates: same day and a similar title + venue (trigram similarity), or same slug. */
export async function findDuplicates(e: Pick<EventItem, "title" | "startsAt" | "venueName" | "id">) {
  const key = dedupeKey(e);
  if (hasDb) {
    return q<{ id: string; slug: string; score: number; title: string }>(
      `select id, slug, similarity(dedupe_key, $1) as score, data->'title'->>'en' as title from events
       where id <> $2 and status <> 'rejected' and similarity(dedupe_key, $1) > 0.45 order by score desc limit 5`, [key, e.id]);
  }
  const words = new Set(key.split(" "));
  return EVENTS.filter(x => x.id !== e.id).map(x => {
    const w = dedupeKey(x).split(" "); const inter = w.filter(t => words.has(t)).length;
    return { id: x.id, slug: x.slug, title: x.title.en, score: inter / Math.max(words.size, w.length) };
  }).filter(x => x.score > 0.45).sort((a, b) => b.score - a.score);
}

/** Personalized feed: weight categories from the user's alert picks and from what they saved, then rank this week's listings. */
export async function recommendFor(userId: string) {
  if (!hasDb) return [];
  const [u] = await q<{ prefs: { categories?: string[] } }>(`select prefs from users where id = $1`, [userId]);
  const favs = await q<{ item_type: string; item_id: string }>(`select item_type, item_id from favorites where user_id = $1`, [userId]);
  const [events, places] = await Promise.all([allEvents(), allPlaces()]);
  const w = new Map<string, number>();
  (u?.prefs?.categories ?? []).forEach(c => w.set(c, (w.get(c) ?? 0) + 2));
  for (const f of favs) {
    const cats = f.item_type === "event" ? events.find(e => e.id === f.item_id)?.categories : places.find(p => p.id === f.item_id)?.categories;
    cats?.forEach(c => w.set(c, (w.get(c) ?? 0) + 1));
  }
  if (!w.size) return [];
  const saved = new Set(favs.map(f => f.item_id));
  return (await findEvents({ scope: "week" })).filter(e => !saved.has(e.id))
    .map(e => ({ e, s: e.categories.reduce((a, c) => a + (w.get(c) ?? 0), 0) })).filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s).slice(0, 4).map(x => x.e);
}
