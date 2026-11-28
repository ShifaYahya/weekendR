import Link from "next/link";
import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { AREAS, CATEGORIES, dayCounts, findEvents, findPlaces, getPlaceById } from "@/lib/repo";
import type { Scope } from "@/lib/time";
import { EventCard, PlaceCard } from "@/components/Cards";
import { DayStrip, Empty } from "@/components/Bits";
import { Stagger } from "@/components/Reveal";
import { Search } from "lucide-react";

export const metadata: Metadata = { title: "Explore events in Riyadh" };
type SP = Promise<Record<string, string | undefined>>;
const SCOPES: Scope[] = ["now", "today", "tomorrow", "week", "weekend", "all"];

export default async function Explore({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { l, d } = await getDict();
  const scope = (SCOPES.includes(sp.when as Scope) || sp.when === "date" ? sp.when : sp.q || sp.cat || sp.area || sp.free ? "all" : "week") as Scope;
  const f = { scope, date: sp.date, cat: sp.cat, area: sp.area, free: sp.free === "1", metro: sp.metro === "1", q: sp.q };
  const [events, places, days] = await Promise.all([findEvents(f), findPlaces({ cat: f.cat, area: f.area, free: f.free, metro: f.metro, q: f.q }), dayCounts(7)]);
  const evPlaces = await Promise.all(events.map(e => getPlaceById(e.placeId)));
  const metroEvents = f.metro ? events.filter((_, i) => evPlaces[i]?.metro) : events;

  const href = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams(Object.entries({ ...sp, ...patch }).filter(([, v]) => v) as [string, string][]);
    return `/explore?${p}`;
  };
  const title = f.q ? `“${f.q}”` : scope === "date" && f.date ? f.date : d.scope[scope];

  return (
    <div className="container pt-8 md:pt-12 space-y-8">
      <header className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow mb-1">{d.nav.explore}</p><h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{title}</h1></div>
          <p className="text-muted font-semibold" aria-live="polite">{d.filters.results(metroEvents.length + places.length)}</p>
        </div>
        <form action="/explore" className="flex items-center gap-2 rounded-full border border-line bg-surface p-1.5 ps-4 max-w-2xl focus-within:border-pink" role="search">
          <Search className="size-5 text-muted shrink-0" aria-hidden />
          <label htmlFor="q" className="sr-only">{d.filters.search}</label>
          <input id="q" name="q" defaultValue={f.q} placeholder={d.home.searchPh} className="min-w-0 flex-1 h-10 bg-transparent outline-none" />
          {Object.entries(sp).filter(([k, v]) => k !== "q" && v).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
          <button className="btn-primary btn-sm">{d.filters.search}</button>
        </form>
      </header>

      <div className="sticky top-16 z-30 -mx-4 px-4 py-3 bg-bg/92 backdrop-blur border-b border-line space-y-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label={d.filters.when}>
          {SCOPES.map(s => <Link key={s} href={href({ when: s, date: undefined })} data-on={scope === s} className="chip">{d.scope[s]}</Link>)}
          <span className="w-px bg-line mx-1 shrink-0" />
          <Link href={href({ free: f.free ? undefined : "1" })} data-on={f.free} className="chip">{d.filters.freeOnly}</Link>
          <Link href={href({ metro: f.metro ? undefined : "1" })} data-on={f.metro} className="chip">{d.filters.metroOnly}</Link>
          {(f.cat || f.area || f.free || f.metro || f.q) && <Link href="/explore" className="chip text-pink-ink">{d.filters.clear}</Link>}
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label={d.filters.category}>
          {CATEGORIES.map(c => <Link key={c.slug} href={href({ cat: f.cat === c.slug ? undefined : c.slug })} data-on={f.cat === c.slug} className="chip">{c.name[l]}</Link>)}
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label={d.filters.area}>
          {AREAS.map(a => <Link key={a.slug} href={href({ area: f.area === a.slug ? undefined : a.slug })} data-on={f.area === a.slug} className="chip !h-8 !text-[13px]">{a.name[l]}</Link>)}
        </div>
      </div>

      {(scope === "date" || scope === "today" || scope === "tomorrow" || scope === "week") && <DayStrip days={days} l={l} d={d} activeDate={f.date} />}

      <section>
        {metroEvents.length ? (
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {metroEvents.map(e => <EventCard key={e.id} e={e} l={l} d={d} metroStation={evPlaces[events.indexOf(e)]?.metro?.station} />)}
          </Stagger>
        ) : (
          <Empty title={l === "ar" ? "ما فيه فعاليات بهذه الفلاتر" : "No events match these filters"}
            body={l === "ar" ? "جرّب يومًا آخر أو أزل فلترًا. الأماكن تحت مفتوحة غالبًا." : "Try another day or remove a filter. The places below are usually open."}
            action={<Link href="/explore?when=all" className="btn-ghost btn-sm mt-2">{d.scope.all}</Link>} />
        )}
      </section>

      {places.length > 0 && (
        <section>
          <h2 className="section-title mb-5">{d.nav.places}</h2>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{places.map(p => <PlaceCard key={p.id} p={p} l={l} d={d} />)}</Stagger>
        </section>
      )}
    </div>
  );
}
