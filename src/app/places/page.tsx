import Link from "next/link";
import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { CATEGORIES, findPlaces } from "@/lib/repo";
import { PlaceCard } from "@/components/Cards";
import { Stagger } from "@/components/Reveal";
import { Empty } from "@/components/Bits";

export const metadata: Metadata = { title: "Places to go in Riyadh" };
const KINDS = ["cafe", "restaurant", "shopping", "fun", "attraction", "museum", "park", "zone"] as const;
const KIND_L: Record<string, { en: string; ar: string }> = {
  attraction: { en: "Attractions", ar: "معالم" }, museum: { en: "Museums", ar: "متاحف" }, park: { en: "Parks", ar: "حدائق" }, cafe: { en: "Cafés", ar: "مقاهي" },
  restaurant: { en: "Restaurants", ar: "مطاعم" }, zone: { en: "Riyadh Season zones", ar: "مناطق الموسم" }, shopping: { en: "Malls & shopping", ar: "مولات وتسوق" }, fun: { en: "Gaming & fun", ar: "ألعاب وترفيه" }
};

export default async function Places({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const { l, d } = await getDict();
  const places = await findPlaces({ kind: sp.kind, cat: sp.cat, free: sp.free === "1", metro: sp.metro === "1" });
  const link = (k?: string) => (k ? `/places?kind=${k}` : "/places");
  return (
    <div className="container pt-10 space-y-8">
      <header><p className="eyebrow mb-1">{d.nav.places}</p><h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{l === "ar" ? "أماكن تستاهل الزيارة" : "Places worth going to"}</h1>
        <p className="mt-2 text-muted max-w-2xl">{l === "ar" ? "معالم ومتاحف وحدائق ومقاهٍ، بأسعار وأوقات راجعناها ومصدر لكل معلومة." : "Attractions, museums, parks and cafés, with checked prices and hours and a source for every fact."}</p></header>
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        <Link href={link()} data-on={!sp.kind && !sp.free && !sp.metro} className="chip">{l === "ar" ? "الكل" : "All"}</Link>
        {KINDS.map(k => <Link key={k} href={link(k)} data-on={sp.kind === k} className="chip">{KIND_L[k][l]}</Link>)}
        <Link href="/places?free=1" data-on={sp.free === "1"} className="chip">{d.card.free}</Link>
        <Link href="/places?metro=1" data-on={sp.metro === "1"} className="chip">{d.filters.metroOnly}</Link>
      </div>
      {!places.length ? <Empty title={l === "ar" ? "لا توجد أماكن هنا بعد" : "No places here yet"} body={CATEGORIES.length ? undefined : ""} />
        : sp.kind || sp.free || sp.metro ? <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{places.map(p => <PlaceCard key={p.id} p={p} l={l} d={d} />)}</Stagger>
        : KINDS.map(k => { const list = places.filter(p => p.kind === k); if (!list.length) return null; return (
            <section key={k} id={k} className="space-y-4 scroll-mt-24">
              <div className="flex items-end justify-between gap-3"><h2 className="section-title">{KIND_L[k][l]} <span className="text-muted font-sans text-base font-normal">· {list.length}</span></h2><Link href={link(k)} className="text-sm font-bold text-pink-ink">{l === "ar" ? "عرض الكل" : "See all"} →</Link></div>
              <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.slice(0, 8).map(p => <PlaceCard key={p.id} p={p} l={l} d={d} />)}</Stagger>
            </section>); })}
    </div>
  );
}
