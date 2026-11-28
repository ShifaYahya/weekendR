import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock, ExternalLink, Globe, MapPin, Navigation, ShieldCheck, Tag, Ticket, TrainFront } from "lucide-react";
import { getDict } from "@/lib/locale";
import { AREAS, CATEGORIES, allEvents, findPlaces, getPlace } from "@/lib/repo";
import { METRO_LINES, stationBySlug } from "@/lib/data/taxonomy";
import { haversineKm, driveMin, mapsUrl, priceLabel } from "@/lib/format";
import { fmtDay, placeOpenAt } from "@/lib/time";
import { Photo } from "@/components/Photo";
import { SaveButton } from "@/components/SaveButton";
import { EventCard, PlaceCard } from "@/components/Cards";
import { Track } from "@/components/Track";

type P = { params: Promise<{ slug: string }> };
const DAY = { en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"] };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getPlace((await params).slug);
  return p ? { title: p.name.en, description: p.summary.en, openGraph: { images: p.photo ? [p.photo.url] : [] } } : {};
}

export default async function PlacePage({ params }: P) {
  const { l, d } = await getDict();
  const p = await getPlace((await params).slug);
  if (!p || p.status === "rejected") notFound();
  const open = placeOpenAt(p.hours);
  const station = p.metro ? stationBySlug(p.metro.station) : null;
  const events = (await allEvents()).filter(e => e.placeId === p.id && new Date(e.endsAt) > new Date());
  const nearby = (await findPlaces()).filter(x => x.id !== p.id && !x.approx && !p.approx).map(x => ({ x, km: haversineKm(p, x) })).sort((a, b) => a.km - b.km).slice(0, 4);
  return (
    <article>
      <Track type="place" id={p.id} />
      <div className="container pt-6 grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <nav className="text-sm text-muted" aria-label="Breadcrumb"><Link href="/places" className="hover:text-ink">{d.nav.places}</Link> / <Link href={`/areas/${p.area}`} className="hover:text-ink">{AREAS.find(a => a.slug === p.area)?.name[l]}</Link></nav>
          <Photo photo={p.photo} alt={p.name[l]} cat={p.categories[0]} priority className="aspect-[16/10] rounded-xl3 shadow-soft" />
          <div className="flex flex-wrap gap-2">{p.categories.map(c => <Link key={c} href={`/explore?cat=${c}`} className="chip !h-8">{CATEGORIES.find(x => x.slug === c)?.name[l]}</Link>)}</div>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{p.name[l]}</h1>
          <p className="text-xl text-muted">{p.summary[l]}</p>
          <p className="max-w-[65ch] text-[17px] leading-relaxed">{p.description[l]}</p>
          <a href={mapsUrl(p.name.en)} target="_blank" rel="noopener" data-track="directions" className="btn-primary w-fit"><Navigation className="size-5" />{l === "ar" ? "افتح في خرائط جوجل" : "Open in Google Maps"}</a>
          {p.approx && <p className="text-xs text-muted">{l === "ar" ? "خرائط جوجل تعرض الفرع الأقرب لك." : "Google Maps shows the exact location and the branch nearest you."}</p>}
        </div>
        <aside className="lg:sticky lg:top-24 h-fit space-y-4 lg:mt-12">
          <div className="card p-5 space-y-4 shadow-soft">
            {open !== null && <p className={`inline-flex items-center gap-2 font-bold ${open ? "text-ok" : "text-muted"}`}><i className={`size-2 rounded-full ${open ? "bg-mint animate-live" : "bg-muted"}`} />{open ? d.card.openNow : d.card.closed}</p>}
            <Row icon={<Tag className="size-5" />} label={d.place.price} value={p.price.kind === "tba" ? (p.priceLevel ? "$".repeat(p.priceLevel) : (l === "ar" ? "شوف المنيو" : "See menu")) : priceLabel(p.price, d, l) + (p.priceLevel ? ` · ${"$".repeat(p.priceLevel)}` : "")} />
            <Row icon={<Clock className="size-5" />} label={d.place.hours} value={p.hours?.length ? (
              <ul className="space-y-0.5">{p.hours.map((h, i) => <li key={i} className="tabular">{h.days.length === 7 ? d.card.daily : h.days.map(x => DAY[l][x]).join(l === "ar" ? "، " : ", ")} · {h.open}–{h.close}</li>)}</ul>
            ) : p.hoursNote?.[l] ?? "—"} />
            <Row icon={<MapPin className="size-5" />} label={d.event.where} value={AREAS.find(a => a.slug === p.area)?.name[l]} />
            {station && p.metro && <Row icon={<TrainFront className="size-5" />} label={d.nav.metro} value={<><Link href={`/metro/${station.slug}`} className="text-pink-ink">{station.name[l]}</Link> · {d.card.walk(p.metro.walkMin)}<span className="flex gap-1.5 mt-1">{station.lines.map(id => <i key={id} className="h-1.5 w-6 rounded-full" style={{ background: METRO_LINES.find(x => x.id === id)!.color }} />)}</span></>} />}
            <div className="grid gap-2">
              {p.booking && <a href={p.booking} target="_blank" rel="noopener" data-track="book" className="btn-primary"><Ticket className="size-5" />{d.event.book}<ExternalLink className="size-4 opacity-70" /></a>}
              <SaveButton type="place" id={p.id} label={d.event.save} savedLabel={d.event.saved} variant="button" />
              <div className="grid grid-cols-2 gap-2">
                <a href={mapsUrl(p.name.en)} target="_blank" rel="noopener" data-track="directions" className="btn-ghost btn-sm"><Navigation className="size-4" />{d.event.directions}</a>
                {p.website && <a href={p.website} target="_blank" rel="noopener" data-track="lead" className="btn-ghost btn-sm"><Globe className="size-4" />{d.place.website}</a>}
              </div>
            </div>
          </div>
          <p className="text-xs text-muted flex items-start gap-1.5 px-1"><ShieldCheck className="size-4 shrink-0" /><span>{d.event.checked(fmtDay(p.checkedAt + "T12:00:00+03:00", l, { day: "numeric", month: "long", year: "numeric" }))} · <a className="underline" href={p.sourceUrl} target="_blank" rel="noopener">{d.event.source}</a>{p.photo && <> · <a className="underline" href={p.photo.source} target="_blank" rel="noopener">{p.photo.credit}, {p.photo.license}</a></>}</span></p>
        </aside>
      </div>
      {events.length > 0 && <section className="container mt-14"><h2 className="section-title mb-5">{d.place.whatsOn}</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{events.map(e => <EventCard key={e.id} e={e} l={l} d={d} />)}</div></section>}
      {nearby.length === 0 && <section className="container mt-14"><h2 className="section-title mb-5">{d.event.similar}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{(await findPlaces({ kind: p.kind })).filter(x => x.id !== p.id).slice(0, 4).map(x => <PlaceCard key={x.id} p={x} l={l} d={d} />)}</div></section>}
      {nearby.length > 0 && <section className="container mt-14">
        <h2 className="section-title mb-5">{d.event.nearby}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{nearby.map(({ x, km }) => <div key={x.id} className="space-y-1.5"><PlaceCard p={x} l={l} d={d} /><p className="text-xs text-muted px-1 font-mono">{km < 1.2 ? d.card.walk(Math.max(2, Math.round(km * 13))) : `~${driveMin(km)} ${d.common.minutes} ${l === "ar" ? "بالسيارة" : "drive"}`}</p></div>)}</div>
      </section>}
    </article>
  );
}
function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return <div className="flex gap-3"><span className="mt-0.5 text-pink-ink">{icon}</span><div className="min-w-0"><p className="text-xs font-mono uppercase tracking-wider text-muted">{label}</p><div className="font-semibold">{value}</div></div></div>;
}
