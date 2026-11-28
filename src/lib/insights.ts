import "server-only";
import { hasDb, q } from "./db";
import { allEvents, allPlaces } from "./repo";

export type Counts = { view: number; book: number; share: number; calendar: number; directions: number; save: number; lead: number };
const zero = (): Counts => ({ view: 0, book: 0, share: 0, calendar: 0, directions: 0, save: 0, lead: 0 });

/** Totals per kind for a set of items over the last `days` days, plus a daily view series. */
export async function itemStats(ids: string[], days = 30) {
  const totals = zero(); const series: { day: string; views: number; clicks: number }[] = [];
  if (!hasDb || !ids.length) {
    for (let i = days - 1; i >= 0; i--) series.push({ day: new Date(Date.now() - i * 86400_000).toISOString().slice(0, 10), views: 0, clicks: 0 });
    return { totals, series, perItem: {} as Record<string, Counts> };
  }
  const rows = await q<{ item_id: string; kind: keyof Counts; day: string; n: string }>(
    `select item_id, kind, to_char(date_trunc('day', created_at at time zone 'Asia/Riyadh'), 'YYYY-MM-DD') as day, count(*) as n
     from interactions where item_id = any($1) and created_at > now() - ($2 || ' days')::interval group by 1,2,3`, [ids, String(days)]);
  const perItem: Record<string, Counts> = {};
  const byDay = new Map<string, { views: number; clicks: number }>();
  for (const r of rows) {
    const n = Number(r.n); totals[r.kind] = (totals[r.kind] ?? 0) + n;
    (perItem[r.item_id] ??= zero())[r.kind] += n;
    const d = byDay.get(r.day) ?? { views: 0, clicks: 0 };
    if (r.kind === "view") d.views += n; else d.clicks += n; byDay.set(r.day, d);
  }
  for (let i = days - 1; i >= 0; i--) { const day = new Date(Date.now() + 3 * 3600_000 - i * 86400_000).toISOString().slice(0, 10); series.push({ day, ...(byDay.get(day) ?? { views: 0, clicks: 0 }) }); }
  return { totals, series, perItem };
}

/** Rising categories and areas: listings and interactions this week vs last week. */
export async function trends() {
  const [events, places] = await Promise.all([allEvents(), allPlaces()]);
  const all = [...events.map(e => ({ id: e.id, cats: e.categories, area: e.area })), ...places.map(p => ({ id: p.id, cats: p.categories, area: p.area }))];
  let views: { item_id: string; wk: string; n: string }[] = [];
  if (hasDb) views = await q(`select item_id, case when created_at > now() - interval '7 days' then 'this' else 'last' end as wk, count(*) as n
                              from interactions where created_at > now() - interval '14 days' group by 1,2`);
  const score = (key: (x: (typeof all)[number]) => string[]) => {
    const m = new Map<string, { this: number; last: number; listings: number }>();
    for (const x of all) for (const k of key(x)) { const v = m.get(k) ?? { this: 0, last: 0, listings: 0 }; v.listings++; m.set(k, v); }
    for (const r of views) { const x = all.find(a => a.id === r.item_id); if (!x) continue; for (const k of key(x)) { const v = m.get(k)!; v[r.wk as "this" | "last"] += Number(r.n); } }
    return [...m.entries()].map(([k, v]) => ({ key: k, ...v, change: v.last ? (v.this - v.last) / v.last : v.this ? 1 : 0 })).sort((a, b) => b.change - a.change || b.listings - a.listings);
  };
  return { categories: score(x => x.cats), areas: score(x => [x.area]) };
}
