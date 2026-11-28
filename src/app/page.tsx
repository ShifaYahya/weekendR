import Link from "next/link";
import { ArrowRight, Search, Sparkles, TrainFront } from "lucide-react";
import { getDict } from "@/lib/locale";
import { AREAS, CATEGORIES, dayCounts, findEvents, findPlaces, getPlaceById, recommendFor, stats } from "@/lib/repo";
import { currentUser } from "@/lib/auth";
import { isLive, fmtTime } from "@/lib/time";
import { SkylineHero } from "@/components/SkylineHero";
import { EventCard, NowRow, PlaceCard } from "@/components/Cards";
import { CategoryTile, DayStrip, ScopeLinks, SectionHead } from "@/components/Bits";
import { Reveal, Stagger } from "@/components/Reveal";
import { Photo } from "@/components/Photo";
import { NewsletterForm } from "@/components/NewsletterForm";
import { METRO_LINES } from "@/lib/data/taxonomy";

export const revalidate = 300;

const PIN_SPOT: Record<string, [number, number, number]> = {
  hittin: [-9, 4.2, -6], diriyah: [-13, 3.2, 1], kafd: [6.4, 7.4, -4], downtown: [11, 3.2, 0.5], olaya: [0.6, 8.4, -1], murabba: [9, 3.4, -2], north: [-3, 3.8, -10], malaz: [13, 3, -5], desert: [-16, 3, -9]
};

export default async function Home() {
  const { l, d } = await getDict();
  const [today, week, live, days, free, places, s] = await Promise.all([
    findEvents({ scope: "today" }), findEvents({ scope: "week" }), findEvents({ scope: "now" }), dayCounts(7),
    findEvents({ scope: "week", free: true }), findPlaces(), stats()
  ]);
  const shopping = await findEvents({ scope: "all", cat: "shopping" });
  const user = await currentUser();
  const forYou = user ? await recommendFor(user.id) : [];
  const pool = today.length >= 4 ? today : week;
  const picks = pool.slice(0, pool.length >= 8 ? 8 : Math.max(4, Math.floor(pool.length / 4) * 4));
  const usedAreas = new Set<string>();
  const pins = week.filter(e => { if (usedAreas.has(e.area) || !PIN_SPOT[e.area]) return false; usedAreas.add(e.area); return true; }).slice(0, 4).map(e => {
    const [x, y, z] = PIN_SPOT[e.area];
    return { label: `${e.title[l]} · ${isLive(e) ? d.card.live : e.timeTBA ? d.card.timeTBA : fmtTime(e.startsAt, l)}`, x, y, z, href: `/events/${e.slug}` };
  });
  const metroFriendly = places.filter(p => p.metro).slice(0, 3);
  const pickPlaces = await Promise.all(picks.map(e => getPlaceById(e.placeId)));
  const catCounts = Object.fromEntries(CATEGORIES.map(c => [c.slug, week.filter(e => e.categories.includes(c.slug)).length + places.filter(p => p.categories.includes(c.slug)).length]));
  const updated = fmtTime(new Date(new Date().setUTCHours(3, 0, 0, 0)), l);

  return (
    <>
      <SkylineHero pins={pins}>
        <div className="container min-h-[620px] md:min-h-[680px] flex flex-col justify-end pb-10 pt-24 text-plum">
          <div className="max-w-2xl pointer-events-auto">
            <p className="inline-flex items-center gap-2 rounded-full bg-cream/80 px-3 py-1 text-xs font-bold backdrop-blur"><i className="size-2 rounded-full bg-mint animate-live" />{d.home.updated(updated, s.events + s.places)}</p>
            <p className="mt-4 font-display font-extrabold text-2xl md:text-3xl text-pink-ink" lang={l === "ar" ? "en" : "ar"}>{d.home.titleAr}</p>
            <h1 className="font-display font-extrabold text-[44px] leading-[0.95] md:text-[84px] tracking-tight">{d.home.title}</h1>
            <p className="mt-4 text-lg max-w-xl text-plum/85">{d.home.sub}</p>
            <form action="/explore" className="mt-6 flex items-center gap-2 rounded-full bg-cream p-1.5 ps-5 shadow-lift max-w-xl" role="search">
              <Search className="size-5 text-muted shrink-0" aria-hidden />
              <label htmlFor="hero-q" className="sr-only">{d.filters.search}</label>
              <input id="hero-q" name="q" placeholder={d.home.searchPh} className="min-w-0 flex-1 bg-transparent h-11 outline-none text-plum placeholder:text-plum/50" />
              <button className="btn-primary">{d.filters.search}</button>
            </form>
            <div className="mt-4 [&_.chip]:bg-cream/85 [&_.chip]:border-transparent [&_.chip]:text-plum"><ScopeLinks d={d} /></div>
          </div>
        </div>
      </SkylineHero>

      <div className="container -mt-px space-y-20 pt-10">
        <Reveal>
          <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-extrabold text-xl">{d.home.happeningNow}</h2>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ok"><i className="size-2 rounded-full bg-mint animate-live" />{d.home.liveCount(live.length)}</span>
              </div>
              <div className="divide-y divide-line">{live.slice(0, 4).map(e => <NowRow key={e.id} e={e} l={l} d={d} />)}</div>
              {live.length > 4 && <Link href="/explore?when=now" className="mt-2 inline-block text-sm font-bold text-pink-ink">{d.home.seeAll} →</Link>}
            </div>
            <div className="card p-5 flex flex-col gap-4">
              <h2 className="font-display font-extrabold text-xl">{d.home.dayStrip}</h2>
              <DayStrip days={days} l={l} d={d} />
              <p className="text-sm text-muted">{d.footer.sources}</p>
            </div>
          </section>
        </Reveal>

        <section>
          <SectionHead title={d.home.picks} eyebrow={d.scope.today} href="/explore?when=today" more={d.home.seeAll} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((e, i) => <EventCard key={e.id} e={e} l={l} d={d} metroStation={pickPlaces[i]?.metro?.station} />)}
          </Stagger>
        </section>

        {forYou.length > 0 && (
          <section>
            <SectionHead title={l === "ar" ? "مختارة لك" : "For you"} eyebrow={l === "ar" ? "حسب اهتماماتك" : "Based on what you like"} href="/account" more={l === "ar" ? "عدّل اهتماماتك" : "Edit interests"} />
            <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{forYou.map(e => <EventCard key={e.id} e={e} l={l} d={d} />)}</Stagger>
          </section>
        )}

        <section>
          <SectionHead title={d.home.categories} />
          <Stagger className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map(c => <CategoryTile key={c.slug} c={c} l={l} count={catCounts[c.slug]} />)}
          </Stagger>
        </section>

        <section>
          <SectionHead title={d.home.free} eyebrow={d.card.free} href="/explore?when=week&free=1" more={d.home.seeAll} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[...free.slice(0, 2).map(e => <EventCard key={e.id} e={e} l={l} d={d} />), ...places.filter(p => p.price.kind === "free").slice(0, 4 - Math.min(2, free.length)).map(p => <PlaceCard key={p.id} p={p} l={l} d={d} />)]}
          </Stagger>
        </section>

        <section>
          <SectionHead title={l === "ar" ? "أسواق وتسوق" : "Markets & shopping"} eyebrow={l === "ar" ? "بوتيكات، أسواق، أوتلت" : "Pop-ups, souqs, outlets"} href="/explore?cat=shopping&when=all" more={d.home.seeAll} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[...shopping.slice(0, 3).map(e => <EventCard key={e.id} e={e} l={l} d={d} />), ...places.filter(p => p.categories.includes("shopping")).slice(0, Math.max(1, 4 - Math.min(3, shopping.length))).map(p => <PlaceCard key={p.id} p={p} l={l} d={d} />)]}
          </Stagger>
        </section>

        <section>
          <SectionHead title={d.home.areas} href="/areas" more={d.home.seeAll} />
          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x pb-2 -mx-4 px-4">
            {AREAS.map(a => {
              const p = places.find(x => x.area === a.slug && x.photo);
              return (
                <Link key={a.slug} href={`/areas/${a.slug}`} className="snap-start shrink-0 w-[260px] group card overflow-hidden hover:shadow-lift transition">
                  <Photo photo={p?.photo} alt={a.name[l]} cat="outdoor" className="aspect-[5/4] transition duration-500 group-hover:scale-[1.03]" />
                  <div className="p-4"><h3 className="font-display font-extrabold text-lg">{a.name[l]}</h3><p className="text-sm text-muted line-clamp-2">{a.blurb[l]}</p></div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-xl3 bg-plum text-cream p-6 md:p-8 flex flex-col gap-5 overflow-hidden relative">
            <div className="flex gap-1.5">{METRO_LINES.map(x => <span key={x.id} className="h-2 w-8 rounded-full" style={{ background: x.color }} />)}</div>
            <div><h2 className="font-display font-extrabold text-3xl">{d.home.metro}</h2><p className="mt-2 text-cream/80 max-w-md">{d.home.metroSub}</p></div>
            <ul className="space-y-2">
              {metroFriendly.map(p => <li key={p.id}><Link href={`/places/${p.slug}`} className="flex items-center gap-2 text-cream/90 hover:text-sorbet"><TrainFront className="size-4" />{p.name[l]} · {d.card.walk(p.metro!.walkMin)}</Link></li>)}
            </ul>
            <Link href="/metro" className="btn bg-cream text-plum w-fit">{d.nav.metro} <ArrowRight className="size-4 rtl:rotate-180" /></Link>
          </Reveal>
          <Reveal delay={0.08} className="rounded-xl3 overflow-hidden text-plum">
            <div className="p-6 md:p-8 h-full flex flex-col gap-5" style={{ background: "linear-gradient(135deg,#FFAFCC,#FFC4A8 55%,#FFE29A)" }}>
              <Sparkles className="size-8" />
              <div><h2 className="font-display font-extrabold text-3xl">{d.home.planner}</h2><p className="mt-2 text-plum/80 max-w-md">{d.home.plannerSub}</p></div>
              <p className="font-mono text-sm rounded-2xl bg-cream/70 p-3">“{d.planner.ph}”</p>
              <Link href="/planner" className="btn-plum w-fit">{d.home.plannerCta} <ArrowRight className="size-4 rtl:rotate-180" /></Link>
            </div>
          </Reveal>
        </section>

        <Reveal>
          <section className="rounded-xl3 border border-line bg-surface p-6 md:p-10 grid gap-6 md:grid-cols-[1.2fr_1fr] items-center">
            <div><p className="eyebrow mb-2">{l === "ar" ? "كل خميس" : "Every Thursday"}</p><h2 className="section-title">{d.home.newsletter}</h2><p className="mt-2 text-muted max-w-md">{d.home.newsletterSub}</p></div>
            <NewsletterForm l={l} />
          </section>
        </Reveal>
      </div>
    </>
  );
}
