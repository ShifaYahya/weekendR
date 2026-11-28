import Link from "next/link";
import type { Metadata } from "next";
import { TrainFront } from "lucide-react";
import { getDict } from "@/lib/locale";
import { findPlaces } from "@/lib/repo";
import { METRO_LINES, stationBySlug } from "@/lib/data/taxonomy";
import { MetroSearch } from "@/components/MetroSearch";
import { METRO_STATIONS } from "@/lib/data/taxonomy";
import { stationInfo } from "@/lib/metro";

export const metadata: Metadata = { title: "Riyadh Metro guide: what's near every station" };

export default async function Metro() {
  const { l, d } = await getDict();
  const places = await findPlaces({ metro: true });
  const withPlaces = new Map<string, number>();
  places.forEach(p => withPlaces.set(p.metro!.station, (withPlaces.get(p.metro!.station) ?? 0) + 1));
  return (
    <div className="container pt-10 space-y-10">
      <header className="grid gap-6 md:grid-cols-[1.3fr_1fr] items-end">
        <div><p className="eyebrow mb-1">{d.nav.metro}</p><h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{d.metro.title}</h1><p className="mt-2 text-muted max-w-xl">{d.metro.sub}</p></div>
        <MetroSearch stations={METRO_STATIONS.map(s => ({ slug: s.slug, name: s.name[l], lines: s.lines }))} placeholder={d.metro.search} colors={Object.fromEntries(METRO_LINES.map(x => [x.id, x.color]))} />
      </header>

      <h2 className="section-title -mb-4">{l === "ar" ? "أكثر المحطات حيوية" : "Busiest stations for going out"}</h2>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {METRO_STATIONS.map(st => [st.slug, withPlaces.get(st.slug) ?? 0] as [string, number]).sort((a, b) => (b[1] * 3 + (stationInfo(b[0])?.near.length ?? 0)) - (a[1] * 3 + (stationInfo(a[0])?.near.length ?? 0))).slice(0, 9).map(([slug, n]) => {
          const s = stationBySlug(slug)!;
          return (
            <Link key={slug} href={`/metro/${slug}`} className="card p-4 flex items-center gap-4 hover:shadow-lift hover:-translate-y-0.5 transition">
              <span className="grid place-items-center size-12 rounded-2xl bg-plum text-cream"><TrainFront className="size-6" /></span>
              <span className="min-w-0 flex-1"><span className="block font-display font-extrabold text-lg">{s.name[l]}</span><span className="text-sm text-muted">{n + (stationInfo(slug)?.near.length ?? 0)} {l === "ar" ? "مكان قريب" : "things nearby"}</span></span>
              <span className="flex flex-col gap-1">{s.lines.map(id => <i key={id} className="h-1.5 w-7 rounded-full" style={{ background: METRO_LINES.find(x => x.id === id)!.color }} />)}</span>
            </Link>
          );
        })}
      </section>

      <section className="space-y-8">
        <h2 className="section-title">{d.metro.lines}</h2>
        {METRO_LINES.map(line => (
          <div key={line.id} className="card p-5">
            <h3 className="font-display font-extrabold text-xl mb-4 inline-flex items-center gap-2"><i className="h-3 w-10 rounded-full" style={{ background: line.color }} />{line.name[l]} <span className="text-sm font-sans font-normal text-muted">· {line.stations.length} {l === "ar" ? "محطة" : "stations"}</span></h3>
            <div className="overflow-x-auto no-scrollbar -mx-5 px-5">
              <ol className="relative inline-flex min-w-max items-start gap-0 pt-2">
                <span aria-hidden className="absolute start-12 end-12 top-[17px] h-1.5 rounded-full" style={{ background: line.color }} />
                {line.stations.map(slug => {
                  const s = stationBySlug(slug)!; const ix = s.lines.length > 1; const has = withPlaces.has(slug) || (stationInfo(slug)?.near.length ?? 0) > 0;
                  return (
                    <li key={slug} className="relative w-24 shrink-0 text-center">
                      <Link href={`/metro/${slug}`} className="group flex flex-col items-center gap-2 px-1">
                        <span className={`relative z-[1] rounded-full border-[3px] bg-surface transition group-hover:scale-125 ${ix ? "size-6 border-plum" : "size-5 mt-0.5 border-current"}`} style={ix ? undefined : { color: line.color }}>
                          {has && <span className="absolute -top-1 -end-1 size-2.5 rounded-full bg-pink" />}
                        </span>
                        <span className={`text-xs leading-tight ${ix ? "font-bold" : ""}`}>{s.name[l]}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        ))}
        <p className="text-sm text-muted">{l === "ar" ? "المصدر: مقالات مسارات مترو الرياض في ويكيبيديا، تمت المراجعة 28 نوفمبر 2026. النقطة الوردية = معالم أو أماكن قريبة مشيًا. اضغط أي محطة." : "Source: the Riyadh Metro line articles on Wikipedia, checked 28 Nov 2026. A pink dot means there are landmarks or listings within walking distance. Tap any station."}</p>
      </section>
    </div>
  );
}
