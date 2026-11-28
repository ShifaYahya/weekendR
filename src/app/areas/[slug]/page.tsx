import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { AREAS, findEvents, findPlaces } from "@/lib/repo";
import { EventCard, PlaceCard } from "@/components/Cards";
import { Photo } from "@/components/Photo";
import { Stagger } from "@/components/Reveal";
import { Empty } from "@/components/Bits";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = AREAS.find(x => x.slug === slug);
  return a ? { title: `Things to do in ${a.name.en}`, description: a.blurb.en } : {};
}

export default async function AreaPage({ params }: P) {
  const { slug } = await params;
  const a = AREAS.find(x => x.slug === slug);
  if (!a) notFound();
  const { l, d } = await getDict();
  const [events, places] = await Promise.all([findEvents({ area: slug, scope: "all" }), findPlaces({ area: slug })]);
  const hero = places.find(p => p.photo)?.photo;
  return (
    <div>
      <section className="relative">
        <Photo photo={hero} alt={a.name[l]} cat="culture" priority className="h-[360px] md:h-[440px] [&_figcaption]:bottom-3" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/30 to-transparent pointer-events-none" />
        <div className="container absolute inset-x-0 bottom-0 pb-8 text-cream">
          <p className="eyebrow !text-sorbet mb-1">{l === "ar" ? "دليل الحي" : "Neighborhood guide"}</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight">{l === "ar" ? `وش تسوي في ${a.name.ar}` : `Things to do in ${a.name.en}`}</h1>
          <p className="mt-2 max-w-2xl text-cream/85 text-lg">{a.blurb[l]}</p>
        </div>
      </section>
      <div className="container mt-12 space-y-14">
        <section><h2 className="section-title mb-5">{l === "ar" ? "الفعاليات" : "What's on"}</h2>
          {events.length ? <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{events.map(e => <EventCard key={e.id} e={e} l={l} d={d} />)}</Stagger> : <Empty title={l === "ar" ? "لا توجد فعاليات قادمة هنا" : "No upcoming events here"} body={l === "ar" ? "الأماكن تحت تستاهل الزيارة في أي يوم." : "The places below are worth a visit any day."} />}
        </section>
        <section><h2 className="section-title mb-5">{d.nav.places}</h2><Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{places.map(p => <PlaceCard key={p.id} p={p} l={l} d={d} />)}</Stagger></section>
      </div>
    </div>
  );
}
