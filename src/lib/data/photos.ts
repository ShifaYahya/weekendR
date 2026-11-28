import type { Photo } from "../types";
import generated from "./photos.generated.json";

/* Real, freely licensed photos from Wikimedia Commons, chosen per key by scripts/build-photos.py.
   Every photo carries its author and license so the site can credit it. */
const PHOTOS = generated as Record<string, Photo>;
export const photo = (key: string): Photo | null => PHOTOS[key] ?? null;
export const allPhotos = PHOTOS;
