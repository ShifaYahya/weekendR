export type Locale = "en" | "ar";
export type L10n = { en: string; ar: string };

export type Photo = {
  url: string;          // full-size or 1600px thumbnail
  credit: string;       // author, plain text
  license: string;      // e.g. "CC BY-SA 4.0"
  source: string;       // file page for attribution
};

export type Category = { slug: string; name: L10n; icon: string; tint: string };

export type Area = {
  slug: string;
  name: L10n;
  blurb: L10n;
  lat: number;
  lng: number;
  photo?: Photo | null;
};

export type MetroLine = { id: string; name: L10n; color: string; stations: string[] };
export type MetroStation = {
  slug: string;
  name: L10n;
  lines: string[];      // line ids
  note?: L10n;          // fact about the station itself
};

export type NearMetro = { station: string; walkMin: number };

export type Price =
  | { kind: "free"; note?: L10n }
  | { kind: "from"; amount: number; note?: L10n }
  | { kind: "tba"; note?: L10n };

export type OpeningHours = { days: number[]; open: string; close: string }[]; // days 0=Sun..6=Sat, Riyadh time

export type Place = {
  id: string;
  slug: string;
  kind: "attraction" | "cafe" | "restaurant" | "park" | "museum" | "shopping" | "zone" | "venue" | "fun";
  approx?: boolean;   // pin placed at the district, not the exact door
  name: L10n;
  summary: L10n;
  description: L10n;
  area: string;
  categories: string[];
  lat: number;
  lng: number;
  price: Price;
  priceLevel?: 1 | 2 | 3 | 4;
  hours?: OpeningHours | null;
  hoursNote?: L10n;
  metro?: NearMetro | null;
  website?: string | null;
  booking?: string | null;
  photo?: Photo | null;
  sourceUrl: string;
  checkedAt: string;   // ISO date the facts were last checked
  featured?: boolean;
  tags?: string[];
  ownerId?: string | null;
  status?: "published" | "pending" | "rejected" | "archived";
};

export type EventItem = {
  id: string;
  slug: string;
  title: L10n;
  summary: L10n;
  description: L10n;
  placeId?: string | null;   // links to a place for map, metro and photo
  venueName: L10n;
  area: string;
  lat: number;
  lng: number;
  startsAt: string;          // ISO with +03:00
  endsAt: string;
  dailyHours?: { open: string; close: string } | null; // for multi-day runs
  timeTBA?: boolean;         // source gives dates but no confirmed time
  metro?: NearMetro | null;  // computed from coordinates
  categories: string[];
  price: Price;
  organizer: string;
  booking?: string | null;
  photo?: Photo | null;
  sourceUrl: string;
  checkedAt: string;
  featured?: boolean;
  sponsored?: boolean;
  status?: "published" | "pending" | "rejected" | "archived";
  ownerId?: string | null;
  createdAt?: string;
};
