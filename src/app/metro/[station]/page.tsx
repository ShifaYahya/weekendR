import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Car, Footprints, MapPin, Navigation, Store, TrainFront, Landmark as LandmarkIcon } from "lucide-react";
import { getDict } from "@/lib/locale";
import { allEvents, findPlaces } from "@/lib/repo";
import { METRO_LINES, METRO_STATIONS, stationBySlug } from "@/lib/data/taxonomy";
import { stationInfo, walkMin, type Landmark } from "@/lib/metro";
import { haversineKm, driveMin } from "@/lib/format";
import { photo } from "@/lib/data/photos";
import { Photo } from "@/components/Photo";
import { EventCard, PlaceCard } from "@/components/Cards";

type P = { params: Promise<{ station: string }> };
export function generateStaticParams() { return METRO_STATIONS.map(s => ({ station: s.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = stationBySlug((await params).station);
  return s ? { title: `What's near ${s.name.en} metro station`, description: `Landmarks, places and events within walking distance of ${s.name.en} station on the Riyadh Metro.` } : {};
}

export default async function StationPage({ params }: P) {
  const s = stationBySlug((await params).station);
  if (!s) notFound();
  const { l, d } = await getDict();
  const ar = l === "ar";
  const info = stationInfo(s.slug);
  const [places, events] = await Promise.all([findPlaces(), allEvents()]);
  const live = events.filter(e => new Date(e.endsAt) > new Date());

  const ours = info ? places.map(p => ({ p, km: haversineKm(info, p) })).filter(x => x.km <= 1.2).sort((a, b) => a.km - b.km) : [];
  const ourEvents = info ? live.filter(e => haversineKm(info, e) <= 1.2) : [];
  const rides = info ? places.map(p => ({ p, km: haversineKm(info, p) })).filter(x => x.km > 1.2 && x.km <= 7).sort((a, b) => a.km - b.km).slice(0, 6) : [];
  const ourNames = new Set(ours.map(x => x.p.name.en.toLowerCase()));
  const landmarks = (info?.near ?? []).filter(x => ![...ourNames].some(n => n.includes(x.en.toLowerCase().split(" ")[0]) && x.m < 700 && n.includes(x.en.toLowerCase())));
  const band = (a: number, b: number) => landmarks.filter(x => x.walk > a && x.walk <= b);
  const bands: [string, Landmark[]][] = [[ar ? "خلال 5 دقائق مشي" : "Within a 5 min walk", band(0, 5)], [ar ? "خلال 10 دقائق مشي" : "Within a 10 min walk", band(5, 10)], [ar ? "خلال 20 دقيقة مشي" : "Within a 20 min walk", band(10, 20)], [ar ? "أبعد قليلًا" : "A bit further", band(20, 99)]];
  const neighbors = s.lines.map(id => { const ln = METRO_LINES.find(x => x.id === id)!; const i = ln.stations.indexOf(s.slug); return { ln, prev: ln.stations[i - 1], next: ln.stations[i + 1] }; });
  const stPhoto = s.slug === "kafd" ? photo("metro_kafd") : s.slug === "qasr-al-hokm" ? photo("metro_qasr") : null;
  const mapHref = info ? `https://www.google.com/maps/search/?api=1&query=${info.lat},${info.lng}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name.en} metro station, Riyadh`)}`;

  return (
    <div className="container pt-10 space-y-8 max-w-5xl">
      <nav className="text-sm text-muted"><Link href="/metro" className="hover:text-ink">{d.nav.metro}</Link></nav>
      <header className="flex flex-wrap items-center gap-5">
        <span className="grid place-items-center size-16 rounded-3xl bg-plum text-cream"><TrainFront className="size-8" /></span>
        <div className="min-w-0 flex-1">
          <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{s.name[l]}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {s.lines.map(id => { const ln = METRO_LINES.find(x => x.id === id)!; return <span key={id} className="inline-flex items-center gap-1.5 text-sm font-semibold"><i className="h-2 w-7 rounded-full" style={{ background: ln.color }} />{ln.name[l]}</span>; })}
            {s.lines.length > 1 && <span className="rounded-full bg-mango/30 px-2.5 py-0.5 text-sm font-bold">{d.metro.interchange}</span>}
            {info?.hood && <span className="inline-flex items-center gap-1 text-sm text-muted"><MapPin className="size-4" />{ar ? `حي ${info.hood.ar}` : info.hood.en}</span>}
          </div>
        </div>
        <a href={mapHref} target="_blank" rel="noopener" className="btn-ghost btn-sm"><Navigation className="size-4" />{d.event.directions}</a>
      </header>
      {s.note && <p className="text-lg text-muted max-w-2xl">{s.note[l]}</p>}
      {stPhoto && <Photo photo={stPhoto} alt={s.name[l]} className="aspect-[16/9] rounded-xl3" />}

      <section className="grid gap-4 md:grid-cols-3">
        <div className="card p-4"><p className="text-xs font-mono uppercase text-muted">{ar ? "معالم قريبة" : "Landmarks nearby"}</p><p className="font-display font-extrabold text-3xl">{landmarks.length + ours.length}</p></div>
        <div className="card p-4"><p className="text-xs font-mono uppercase text-muted">{ar ? "أقرب مسجد" : "Nearest mosque"}</p>
          {info?.mosque ? <><p className="font-display font-bold text-lg leading-tight">{ar ? info.mosque.ar : info.mosque.en}</p><p className="text-sm text-muted">{d.card.walk(info.mosque.walk)} · {ar ? `${info.mosques} مسجد خلال 900 م` : `${info.mosques} mosques within 900 m`}</p></> : <p className="text-muted">—</p>}</div>
        <div className="card p-4"><p className="text-xs font-mono uppercase text-muted">{ar ? "المحطات المجاورة" : "Next stops"}</p>
          <ul className="mt-1 space-y-1 text-sm">{neighbors.map(({ ln, prev, next }) => <li key={ln.id} className="flex items-center gap-2"><i className="h-1.5 w-5 rounded-full shrink-0" style={{ background: ln.color }} />
            {prev ? <Link className="hover:text-pink-ink inline-flex items-center gap-0.5" href={`/metro/${prev}`}><ArrowLeft className="size-3 rtl:rotate-180" />{stationBySlug(prev)?.name[l]}</Link> : <span className="text-muted">{ar ? "بداية" : "Start"}</span>}
            <span className="text-muted">·</span>
            {next ? <Link className="hover:text-pink-ink inline-flex items-center gap-0.5" href={`/metro/${next}`}>{stationBySlug(next)?.name[l]}<ArrowRight className="size-3 rtl:rotate-180" /></Link> : <span className="text-muted">{ar ? "نهاية" : "End"}</span>}</li>)}</ul></div>
      </section>

      <Group icon={<Store className="size-5" />} title={d.metro.inside} sub={ar ? "قبل البوابات أو بعدها" : "Before or after the gates"}>
        <div className="rounded-2xl bg-sunk p-4 text-sm">
          <p>{ar ? "ما عندنا بعد قائمة مؤكدة للمحلات داخل هذه المحطة، فما نعرض شي غير مؤكد." : "We don't have a confirmed list of shops inside this station yet, so we don't show anything unverified."}</p>
          <Link href={`/business/new?station=${s.slug}`} className="mt-2 inline-block font-bold text-pink-ink">{d.metro.addYours} →</Link>
        </div>
      </Group>

      {(ours.length > 0 || ourEvents.length > 0) && (
        <section className="space-y-4">
          <h2 className="section-title">{ar ? "من دليلنا، مشيًا من المحطة" : "From our guide, walkable from here"}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ourEvents.map(e => <EventCard key={e.id} e={e} l={l} d={d} metroStation={s.slug} />)}
            {ours.map(({ p, km }) => <div key={p.id} className="space-y-1"><PlaceCard p={p} l={l} d={d} /><p className="px-1 font-mono text-xs text-muted">{d.card.walk(walkMin(km))}</p></div>)}
          </div>
        </section>
      )}

      <Group icon={<LandmarkIcon className="size-5" />} title={ar ? "معالم حول المحطة" : "Landmarks around the station"} sub="Wikidata">
        {landmarks.length ? (
          <div className="space-y-4">{bands.filter(([, xs]) => xs.length).map(([label, xs]) => (
            <div key={label}><h3 className="text-xs font-mono uppercase tracking-wider text-muted mb-1 inline-flex items-center gap-1.5"><Footprints className="size-3.5" />{label}</h3>
              <ul>{xs.map(x => (
                <li key={x.wd} className="flex items-center justify-between gap-4 py-2.5 border-b border-line last:border-0">
                  <div className="min-w-0"><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${x.en}, Riyadh`)}`} target="_blank" rel="noopener" className="font-display font-bold text-lg hover:text-pink-ink">{ar ? x.ar : x.en}</a>
                    <p className="text-xs text-muted">{ar ? x.typeAr : x.type} · {x.m < 1000 ? `${x.m} ${ar ? "م" : "m"}` : `${(x.m / 1000).toFixed(1)} ${ar ? "كم" : "km"}`}</p></div>
                  <span className="shrink-0 font-mono text-sm text-muted">{d.card.walk(x.walk)}</span>
                </li>))}</ul></div>))}</div>
        ) : <p className="text-sm text-muted">{ar ? "هذه المحطة في حي سكني هادئ، ما فيه معالم مسجلة قريبة. شوف المشاوير القصيرة تحت." : "This station is in a quiet residential area with no listed landmarks close by. See the short rides below."}</p>}
      </Group>

      <Group icon={<Car className="size-5" />} title={d.metro.ride} sub={ar ? "تقدير بالسيارة" : "Estimated drive"}>
        {rides.length ? <ul>{rides.map(({ p, km }) => (
          <li key={p.id} className="flex items-center justify-between gap-4 py-2.5 border-b border-line last:border-0">
            <div className="min-w-0"><Link href={`/places/${p.slug}`} className="font-display font-bold text-lg hover:text-pink-ink">{p.name[l]}</Link><p className="text-xs text-muted line-clamp-1">{p.summary[l]}</p></div>
            <span className="shrink-0 font-mono text-sm text-muted">~{driveMin(km)} {d.common.minutes}</span>
          </li>))}</ul> : <p className="text-sm text-muted">{d.metro.none}</p>}
      </Group>

      <p className="text-xs text-muted">{ar ? "مواقع المحطات والمعالم من ويكي بيانات (CC0). أوقات المشي تقديرية (المسافة × 1.3 لتعرجات الشوارع) وتختلف حسب المخرج." : "Station positions and landmarks from Wikidata (CC0). Walking times are estimates (distance × 1.3 for street detours) and depend on the exit you use."}</p>
    </div>
  );
}

function Group({ icon, title, sub, children }: { icon: React.ReactNode; title: string; sub: string; children: React.ReactNode }) {
  return (
    <section className="card p-5">
      <h2 className="font-display font-extrabold text-xl flex items-center gap-2 mb-2"><span className="text-pink-ink">{icon}</span>{title}<span className="ms-auto text-xs font-mono font-normal text-muted">{sub}</span></h2>
      {children}
    </section>
  );
}
