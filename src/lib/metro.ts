import nearby from "./data/metro-nearby.json";
import { haversineKm } from "./format";

/* Station positions and nearby landmarks come from Wikidata (CC0), matched to the official station list.
   Walking minutes use straight-line distance × 1.3 for street detours at 80 m per minute. */
export type Landmark = { en: string; ar: string; type: string; typeAr: string; m: number; walk: number; wd: string };
export type StationInfo = {
  lat: number; lng: number;
  hood: { en: string; ar: string } | null;
  mosques: number;
  mosque: { en: string; ar: string; m: number; walk: number } | null;
  near: Landmark[];
};
const DATA = nearby as unknown as Record<string, StationInfo>;

export const stationInfo = (slug: string): StationInfo | null => DATA[slug] ?? null;
export const walkMin = (km: number) => Math.max(1, Math.round((km * 1000 * 1.3) / 80));

/** Closest station to a point, if one is within `maxKm`. */
export function nearestStation(lat: number, lng: number, maxKm = 1.5) {
  let best: { slug: string; km: number } | null = null;
  for (const [slug, s] of Object.entries(DATA)) {
    const km = haversineKm({ lat, lng }, s);
    if (km <= maxKm && (!best || km < best.km)) best = { slug, km };
  }
  return best ? { station: best.slug, km: best.km, walkMin: walkMin(best.km) } : null;
}
