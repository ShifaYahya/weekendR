import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { allEvents, allPlaces } from "@/lib/repo";
import { PlannerClient } from "@/components/PlannerClient";
import { hasAI } from "@/lib/ai";
import { isoDate } from "@/lib/time";

export const metadata: Metadata = { title: "Weekend Planner AI" };

export default async function Planner() {
  const { l, d } = await getDict();
  const [events, places] = await Promise.all([allEvents(), allPlaces()]);
  const index = Object.fromEntries([
    ...events.map(e => [e.id, { href: `/events/${e.slug}`, photo: e.photo?.url ?? null, title: e.title[l] }]),
    ...places.map(p => [p.id, { href: `/places/${p.slug}`, photo: p.photo?.url ?? null, title: p.name[l] }])
  ]);
  return (
    <div className="container pt-10 pb-4">
      <div className="max-w-3xl">
        <p className="eyebrow mb-1">{hasAI ? "Claude" : l === "ar" ? "مخطط" : "Planner"}</p>
        <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{d.planner.title}</h1>
        <p className="mt-2 text-lg text-muted">{d.planner.sub}</p>
      </div>
      <PlannerClient l={l} index={index} today={isoDate(new Date())} />
    </div>
  );
}
