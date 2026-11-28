import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Car, Footprints, Store, TrainFront } from "lucide-react";
import { getDict } from "@/lib/locale";
import { allEvents, findPlaces } from "@/lib/repo";
import { METRO_LINES, stationBySlug } from "@/lib/data/taxonomy";
import { haversineKm, driveMin } from "@/lib/format";
import type { Place } from "@/lib/types";
import { photo } from "@/lib/data/photos";
import { Photo } from "@/components/Photo";

type P = { params: Promise<{ station: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = stationBySlug((await params).station);
  return s ? { title: `Near ${s.name.en} metro station`, description: `Places and events within walking distance of ${s.name.en} station on the Riyadh Metro.` } : {};
}

export default async function StationPage({ params }: P) {
  const s = stationBySlug((await params).station);
  if (!s) notFound();
  const { l, d } = await getDict();
  const places = await findPlaces();
  const events = (await allEvents()).filter(e => new Date(e.endsAt) > new Date());
  const here = places.filter(p => p.metro?.station === s.slug);
  // approximate the station's position from the places we map to it, to find short rides from the exit
  const anchor = here.length ? { lat: here.reduce((a, p) => a + p.lat, 0) / here.length, lng: here.reduce((a, p) => a + p.lng, 0) / here.length } : null;
  const ride = anchor ? places.filter(p => !here.includes(p)).map(p => ({ p, km: haversineKm(anchor, p) })).filter(x => x.km < 6).sort((a, b) => a.km - b.km).slice(0, 5) : [];
  const evFor = (p: Place) => events.filter(e => e.placeId === p.id);
  const w5 = here.filter(p => p.metro!.walkMin <= 5), w10 = here.filter(p => p.metro!.walkMin > 5);

  const Item = ({ p, meta }: { p: Place; meta: string }) => (
    <li className="flex items-center justify-between gap-4 py-3 border-b border-line last:border-0">
      <div className="min-w-0"><Link href={`/places/${p.slug}`} className="font-display font-bold text-lg hover:text-pink-ink">{p.name[l]}</Link>
        <p className="text-sm text-muted line-clamp-1">{p.summary[l]}</p>
        {evFor(p).map(e => <Link key={e.id} href={`/events/${e.slug}`} className="mt-1 inline-block me-2 rounded-full bg-sorbet/50 px-2.5 py-0.5 text-xs font-semibold">{e.title[l]}</Link>)}</div>
      <span className="shrink-0 font-mono text-sm text-muted">{meta}</span>
    </li>
  );

  return (
    <div className="container pt-10 space-y-8 max-w-4xl">
      <nav className="text-sm text-muted"><Link href="/metro" className="hover:text-ink">{d.nav.metro}</Link></nav>
      <header className="flex flex-wrap items-center gap-5">
        <span className="grid place-items-center size-16 rounded-3xl bg-plum text-cream"><TrainFront className="size-8" /></span>
        <div><h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{s.name[l]}</h1>
          <div className="mt-2 flex flex-wrap gap-3">{s.lines.map(id => { const ln = METRO_LINES.find(x => x.id === id)!; return <span key={id} className="inline-flex items-center gap-1.5 text-sm font-semibold"><i className="h-2 w-7 rounded-full" style={{ background: ln.color }} />{ln.name[l]}</span>; })}
            {s.lines.length > 1 && <span className="rounded-full bg-mango/30 px-2.5 py-0.5 text-sm font-bold">{d.metro.interchange}</span>}</div></div>
      </header>
      {s.note && <p className="text-lg text-muted max-w-2xl">{s.note[l]}</p>}
      {(s.slug === "kafd" || s.slug === "qasr-al-hokm") && <Photo photo={photo(s.slug === "kafd" ? "metro_kafd" : "metro_qasr")} alt={s.name[l]} className="aspect-[16/9] rounded-xl3" />}

      <Group icon={<Store className="size-5" />} title={d.metro.inside} sub={l === "ar" ? "قبل البوابات أو بعدها" : "Before or after the gates"}>
        <div className="rounded-2xl bg-sunk p-4 text-sm">
          <p>{l === "ar" ? "لم نتحقق بعد من المحلات داخل هذه المحطة، لذلك لا نعرض أي شيء غير مؤكد." : "We haven't verified the shops inside this station yet, so we don't list anything unconfirmed."}</p>
          <Link href={`/business/new?station=${s.slug}`} className="mt-2 inline-block font-bold text-pink-ink">{d.metro.addYours} →</Link>
        </div>
      </Group>
      <Group icon={<Footprints className="size-5" />} title={d.metro.walk5} sub="≤ 5 min">
        {w5.length ? <ul>{w5.map(p => <Item key={p.id} p={p} meta={d.card.walk(p.metro!.walkMin)} />)}</ul> : <p className="text-muted text-sm">{d.metro.none}</p>}
      </Group>
      <Group icon={<Footprints className="size-5" />} title={d.metro.walk10} sub="6–12 min">
        {w10.length ? <ul>{w10.map(p => <Item key={p.id} p={p} meta={d.card.walk(p.metro!.walkMin)} />)}</ul> : <p className="text-muted text-sm">{d.metro.none}</p>}
      </Group>
      <Group icon={<Car className="size-5" />} title={d.metro.ride} sub={l === "ar" ? "تقدير تقريبي" : "Estimated"}>
        {ride.length ? <ul>{ride.map(({ p, km }) => <Item key={p.id} p={p} meta={`~${driveMin(km)} ${d.common.minutes}`} />)}</ul> : <p className="text-muted text-sm">{d.metro.none}</p>}
      </Group>
      <p className="text-xs text-muted">{l === "ar" ? "أوقات المشي تقديرية من خريطة الموقع وقد تختلف حسب المخرج." : "Walking times are estimates from the map and depend on which exit you use."}</p>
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
