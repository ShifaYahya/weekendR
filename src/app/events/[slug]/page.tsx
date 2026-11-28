import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarPlus, ExternalLink, MapPin, Navigation, Ticket, TrainFront, Clock, Tag, Building2, ShieldCheck } from "lucide-react";
import { getDict } from "@/lib/locale";
import { AREAS, CATEGORIES, findEvents, getEvent, getPlaceById } from "@/lib/repo";
import { stationBySlug, METRO_LINES } from "@/lib/data/taxonomy";
import { gcalUrl, mapsUrl, priceLabel, siteUrl, waUrl, whenLabel } from "@/lib/format";
import { fmtDay, isLive } from "@/lib/time";
import { Photo } from "@/components/Photo";
import { SaveButton } from "@/components/SaveButton";
import { EventCard } from "@/components/Cards";
import { Track } from "@/components/Track";
import { CopyLink } from "@/components/CopyLink";
import { ReminderButton } from "@/components/ReminderButton";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  if (!e) return {};
  return { title: e.title.en, description: e.summary.en, openGraph: { title: e.title.en, description: e.summary.en, images: e.photo ? [e.photo.url] : [] } };
}

export default async function EventPage({ params }: P) {
  const { slug } = await params;
  const { l, d } = await getDict();
  const e = await getEvent(slug);
  if (!e || e.status === "rejected") notFound();
  const place = await getPlaceById(e.placeId);
  const station = place?.metro ? stationBySlug(place.metro.station) : null;
  const url = `${siteUrl()}/events/${e.slug}`;
  const live = isLive(e);
  const similar = (await findEvents({ scope: "all" })).filter(x => x.id !== e.id && x.categories.some(c => e.categories.includes(c))).slice(0, 4);
  const area = AREAS.find(a => a.slug === e.area);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Event", name: e.title.en, description: e.summary.en, startDate: e.startsAt, endDate: e.endsAt,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: { "@type": "Place", name: e.venueName.en, address: "Riyadh, Saudi Arabia", geo: { "@type": "GeoCoordinates", latitude: e.lat, longitude: e.lng } },
    organizer: { "@type": "Organization", name: e.organizer }, image: e.photo?.url,
    offers: e.price.kind === "from" ? { "@type": "Offer", price: e.price.amount, priceCurrency: "SAR", url: e.booking } : e.price.kind === "free" ? { "@type": "Offer", price: 0, priceCurrency: "SAR" } : undefined
  };

  return (
    <article className="pb-6">
      <Track type="event" id={e.id} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container pt-6">
        <nav className="text-sm text-muted mb-4" aria-label="Breadcrumb"><Link href="/explore" className="hover:text-ink">{d.nav.explore}</Link> / <Link href={`/areas/${e.area}`} className="hover:text-ink">{area?.name[l]}</Link></nav>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <Photo photo={e.photo} alt={e.title[l]} cat={e.categories[0]} priority className="aspect-[16/10] rounded-xl3 shadow-soft" />
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {live && <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/15 px-3 py-1 text-sm font-bold text-ok"><i className="size-2 rounded-full bg-mint animate-live" />{d.card.live}</span>}
                {e.categories.map(c => <Link key={c} href={`/explore?cat=${c}`} className="chip !h-8">{CATEGORIES.find(x => x.slug === c)?.name[l] ?? c}</Link>)}
              </div>
              <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{e.title[l]}</h1>
              <p className="text-xl text-muted">{e.summary[l]}</p>
            </div>
            <div className="prose-lg max-w-[65ch] leading-relaxed text-[17px] whitespace-pre-line">{e.description[l]}</div>
            {station && place?.metro && (
              <section className="card p-5">
                <h2 className="font-display font-extrabold text-xl mb-3 inline-flex items-center gap-2"><TrainFront className="size-5" />{d.event.metro}</h2>
                <p><Link href={`/metro/${station.slug}`} className="font-bold hover:text-pink-ink">{station.name[l]}</Link> · {d.card.walk(place.metro.walkMin)}</p>
                <div className="mt-2 flex gap-2">{station.lines.map(id => { const ln = METRO_LINES.find(x => x.id === id)!; return <span key={id} className="inline-flex items-center gap-1.5 text-sm"><i className="h-2 w-6 rounded-full" style={{ background: ln.color }} />{ln.name[l]}</span>; })}</div>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 h-fit space-y-4">
            <div className="card p-5 space-y-4 shadow-soft">
              <Fact icon={<Clock className="size-5" />} label={d.event.when} value={whenLabel(e, l, d)} />
              <Fact icon={<MapPin className="size-5" />} label={d.event.where} value={<>{e.venueName[l]}{place && <> · <Link href={`/places/${place.slug}`} className="text-pink-ink font-semibold">{d.nav.places}</Link></>}</>} />
              <Fact icon={<Tag className="size-5" />} label={d.event.price} value={priceLabel(e.price, d, l)} />
              <Fact icon={<Building2 className="size-5" />} label={d.event.organizer} value={e.organizer} />
              <div className="grid gap-2 pt-1">
                {e.booking && <a href={e.booking} target="_blank" rel="noopener" data-track="book" className="btn-primary"><Ticket className="size-5" />{d.event.book}<ExternalLink className="size-4 opacity-70" /></a>}
                <SaveButton type="event" id={e.id} label={d.event.save} savedLabel={d.event.saved} variant="button" />
                <div className="grid grid-cols-2 gap-2">
                  <a href={waUrl(`${e.title[l]} · ${whenLabel(e, l, d)}\n${url}`)} target="_blank" rel="noopener" data-track="share" className="btn-ghost btn-sm"><WhatsApp />{l === "ar" ? "واتساب" : "WhatsApp"}</a>
                  <a href={gcalUrl(e, url)} target="_blank" rel="noopener" data-track="calendar" className="btn-ghost btn-sm"><CalendarPlus className="size-4" />{l === "ar" ? "تقويم جوجل" : "Google Cal"}</a>
                  <a href={mapsUrl(e.venueName.en)} target="_blank" rel="noopener" data-track="directions" className="btn-ghost btn-sm"><Navigation className="size-4" />{d.event.directions}</a>
                  <a href={`/api/ics/${e.slug}`} className="btn-ghost btn-sm" data-track="calendar"><CalendarPlus className="size-4" />.ics</a>
                </div>
                <CopyLink url={url} label={d.event.copy} done={d.event.copied} />
                <ReminderButton eventId={e.id} l={l} />
              </div>
            </div>
            <p className="text-xs text-muted flex items-start gap-1.5 px-1"><ShieldCheck className="size-4 shrink-0" /><span>{d.event.checked(fmtDay(e.checkedAt + "T12:00:00+03:00", l, { day: "numeric", month: "long", year: "numeric" }))} · <a className="underline" href={e.sourceUrl} target="_blank" rel="noopener">{d.event.source}</a>{e.photo && <> · <a className="underline" href={e.photo.source} target="_blank" rel="noopener">{l === "ar" ? "الصورة" : "Photo"}: {e.photo.credit}, {e.photo.license}</a></>}</span></p>
          </aside>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="container mt-16">
          <h2 className="section-title mb-5">{d.event.similar}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{similar.map(x => <EventCard key={x.id} e={x} l={l} d={d} />)}</div>
        </section>
      )}
    </article>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return <div className="flex gap-3"><span className="mt-0.5 text-pink-ink">{icon}</span><div><p className="text-xs font-mono uppercase tracking-wider text-muted">{label}</p><p className="font-semibold">{value}</p></div></div>;
}
function WhatsApp() {
  return <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" /></svg>;
}
