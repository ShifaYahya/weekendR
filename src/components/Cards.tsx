import Link from "next/link";
import { Clock, MapPin, TrainFront } from "lucide-react";
import type { Dict } from "@/lib/i18n";
import type { EventItem, Locale, Place } from "@/lib/types";
import { AREAS, stationBySlug } from "@/lib/data/taxonomy";
import { priceShort, whenLabel } from "@/lib/format";
import { isLive, placeOpenAt, fmtTime } from "@/lib/time";
import { Photo } from "./Photo";
import { SaveButton } from "./SaveButton";

const areaName = (slug: string, l: Locale) => AREAS.find(a => a.slug === slug)?.name[l] ?? slug;

export function EventCard({ e, l, d, metroStation, size = "md" }: { e: EventItem; l: Locale; d: Dict; metroStation?: string | null; size?: "md" | "lg" }) {
  const live = isLive(e);
  const st = (metroStation ?? e.metro?.station) ? stationBySlug((metroStation ?? e.metro?.station)!) : null;
  return (
    <article className="group relative">
      <Link href={`/events/${e.slug}`} className="block card overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:-translate-y-1">
        <div className="relative">
          <Photo photo={e.photo} alt={e.title[l]} cat={e.categories[0]} className={size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]"} />
          <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
            {live && <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-ok shadow-soft"><i className="size-2 rounded-full bg-mint animate-live" />{d.card.live}</span>}
            {e.sponsored && <span className="rounded-full bg-mango px-2.5 py-1 text-xs font-bold text-plum">{l === "ar" ? "إعلان" : "Sponsored"}</span>}
          </div>
        </div>
        <div className="p-4 space-y-1.5">
          <p className="font-mono text-xs text-pink-ink">{whenLabel(e, l, d)}</p>
          <h3 className={`font-display font-extrabold leading-tight ${size === "lg" ? "text-2xl" : "text-lg"}`}>{e.title[l]}</h3>
          <p className="text-sm text-muted line-clamp-2">{e.summary[l]}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-sm">
            <span className="font-semibold">{priceShort(e.price, d)}</span>
            <span className="inline-flex items-center gap-1 text-muted"><MapPin className="size-3.5" />{areaName(e.area, l)}</span>
            {st && <span className="inline-flex items-center gap-1 text-muted"><TrainFront className="size-3.5" />{st.name[l]}</span>}
          </div>
        </div>
      </Link>
      <div className="absolute top-3 end-3"><SaveButton type="event" id={e.id} label={d.event.save} savedLabel={d.event.saved} /></div>
    </article>
  );
}

export function PlaceCard({ p, l, d }: { p: Place; l: Locale; d: Dict }) {
  const open = placeOpenAt(p.hours);
  const st = p.metro ? stationBySlug(p.metro.station) : null;
  return (
    <article className="group relative">
      <Link href={`/places/${p.slug}`} className="block card overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
        <Photo photo={p.photo} alt={p.name[l]} cat={p.categories[0]} className="aspect-[4/3]" />
        <div className="p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            {open !== null && <span className={open ? "text-ok" : "text-muted"}>{open ? d.card.openNow : d.card.closed}</span>}
            <span className="text-muted capitalize">{areaName(p.area, l)}</span>
          </div>
          <h3 className="font-display font-extrabold text-lg leading-tight">{p.name[l]}</h3>
          <p className="text-sm text-muted line-clamp-2">{p.summary[l]}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-sm">
            {(p.priceLevel || p.price.kind !== "tba") && <span className="font-semibold">{p.priceLevel ? "$".repeat(p.priceLevel) : priceShort(p.price, d)}</span>}
            {st && p.metro && <span className="inline-flex items-center gap-1 text-muted"><TrainFront className="size-3.5" />{st.name[l]} · {d.card.walk(p.metro.walkMin)}</span>}
          </div>
        </div>
      </Link>
      <div className="absolute top-3 end-3"><SaveButton type="place" id={p.id} label={d.event.save} savedLabel={d.event.saved} /></div>
      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name.en}, Riyadh`)}`} target="_blank" rel="noopener" aria-label={`${p.name[l]} · Google Maps`}
        className="absolute bottom-3 end-3 inline-flex items-center gap-1 rounded-full bg-surface border border-line px-2.5 py-1 text-xs font-bold hover:border-pink/60"><MapPin className="size-3.5 text-pink-ink" />{l === "ar" ? "الخريطة" : "Map"}</a>
    </article>
  );
}

export function NowRow({ e, l, d }: { e: EventItem; l: Locale; d: Dict }) {
  return (
    <Link href={`/events/${e.slug}`} className="flex items-center gap-3 rounded-xl p-2 -mx-2 hover:bg-sunk transition">
      <Photo photo={e.photo} alt="" cat={e.categories[0]} className="size-14 shrink-0 rounded-xl [&_figcaption]:hidden" />
      <div className="min-w-0 flex-1">
        <p className="font-display font-bold leading-tight truncate">{e.title[l]}</p>
        <p className="text-xs text-muted truncate inline-flex items-center gap-1"><Clock className="size-3" />{e.dailyHours ? d.card.until(e.dailyHours.close) : d.card.until(fmtTime(e.endsAt, l))} · {areaName(e.area, l)}</p>
      </div>
      <span className="text-sm font-semibold shrink-0">{priceShort(e.price, d)}</span>
    </Link>
  );
}
