import type { MetadataRoute } from "next";
import { allEvents, allPlaces } from "@/lib/repo";
import { AREAS, METRO_STATIONS } from "@/lib/data/taxonomy";
import { siteUrl } from "@/lib/format";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const b = siteUrl();
  const [e, p] = await Promise.all([allEvents(), allPlaces()]);
  return [
    ...["", "/explore", "/places", "/areas", "/metro", "/planner", "/newsletter"].map(x => ({ url: b + x, changeFrequency: "daily" as const })),
    ...e.map(x => ({ url: `${b}/events/${x.slug}` })), ...p.map(x => ({ url: `${b}/places/${x.slug}` })),
    ...AREAS.map(a => ({ url: `${b}/areas/${a.slug}` })), ...METRO_STATIONS.map(s => ({ url: `${b}/metro/${s.slug}` }))
  ];
}
