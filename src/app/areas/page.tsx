import Link from "next/link";
import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { AREAS, allEvents, findPlaces } from "@/lib/repo";
import { Photo } from "@/components/Photo";
import { Stagger } from "@/components/Reveal";

export const metadata: Metadata = { title: "Riyadh neighborhood guides" };

export default async function Areas() {
  const { l, d } = await getDict();
  const [places, events] = await Promise.all([findPlaces(), allEvents()]);
  return (
    <div className="container pt-10 space-y-8">
      <header><p className="eyebrow mb-1">{d.nav.areas}</p><h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{l === "ar" ? "أدلة الأحياء" : "Neighborhood guides"}</h1>
        <p className="mt-2 text-muted max-w-2xl">{l === "ar" ? "وش تسوي في كل حي، من الدرعية إلى البر." : "What to do in each part of the city, from Diriyah to the desert."}</p></header>
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AREAS.map(a => {
          const ps = places.filter(p => p.area === a.slug); const es = events.filter(e => e.area === a.slug && new Date(e.endsAt) > new Date());
          return (
            <Link key={a.slug} href={`/areas/${a.slug}`} className="group block card overflow-hidden hover:shadow-lift hover:-translate-y-1 transition">
              <Photo photo={ps.find(p => p.photo)?.photo} alt={a.name[l]} cat="outdoor" className="aspect-[16/10]" />
              <div className="p-5"><h2 className="font-display font-extrabold text-2xl">{a.name[l]}</h2><p className="text-muted mt-1">{a.blurb[l]}</p>
                <p className="mt-3 text-sm font-semibold text-pink-ink">{ps.length} {d.nav.places.toLowerCase()} · {es.length} {l === "ar" ? "فعالية" : "events"}</p></div>
            </Link>
          );
        })}
      </Stagger>
    </div>
  );
}
