"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireRole } from "@/lib/auth";
import { hasDb, q } from "@/lib/db";
import { allEvents, upsertEvent } from "@/lib/repo";
import type { EventItem } from "@/lib/types";
import { AREAS, CATEGORIES } from "@/lib/data/taxonomy";

export type FormState = { error?: string; ok?: boolean };

const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 60) || "event";

const EventForm = z.object({
  id: z.string().optional(),
  titleEn: z.string().min(3).max(140), titleAr: z.string().max(140).default(""),
  summaryEn: z.string().min(10).max(220), summaryAr: z.string().max(220).default(""),
  descriptionEn: z.string().max(4000).default(""), descriptionAr: z.string().max(4000).default(""),
  venueEn: z.string().min(2).max(140), venueAr: z.string().max(140).default(""),
  area: z.enum(AREAS.map(a => a.slug) as [string, ...string[]]),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), startTime: z.string().regex(/^(\d{2}:\d{2})?$/).default(""),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), endTime: z.string().regex(/^(\d{2}:\d{2})?$/).default(""),
  priceKind: z.enum(["free", "from", "tba"]), priceSar: z.coerce.number().min(0).max(100000).default(0),
  categories: z.array(z.enum(CATEGORIES.map(c => c.slug) as [string, ...string[]])).min(1).max(5),
  booking: z.string().url().max(500).optional().or(z.literal("")),
  photoUrl: z.string().url().max(800).optional().or(z.literal("")),
  photoCredit: z.string().max(140).default(""),
  organizer: z.string().max(140).default(""),
  lat: z.coerce.number().min(24).max(26).default(24.7136), lng: z.coerce.number().min(45.5).max(47.5).default(46.6753)
});

export async function saveEventAction(_: FormState, f: FormData): Promise<FormState> {
  const u = await requireRole(["venue", "admin"]);
  if (!u) return { error: "Sign in as a venue first." };
  if (!hasDb) return { error: "Submissions open once the database is connected." };
  const raw = Object.fromEntries([...f.entries()].filter(([k]) => k !== "categories"));
  const parsed = EventForm.safeParse({ ...raw, categories: f.getAll("categories") });
  if (!parsed.success) { const i = parsed.error.issues[0]; return { error: `Check “${i.path.join(".")}”: ${i.message}` }; }
  const v = parsed.data;
  const existing = v.id ? (await allEvents(true)).find(e => e.id === v.id) : undefined;
  if (existing && u.role !== "admin" && existing.ownerId !== u.id) return { error: "You can only edit your own listings." };
  const startsAt = `${v.startDate}T${v.startTime || "00:00"}:00+03:00`;
  const endsAt = `${v.endDate}T${v.endTime || "23:59"}:00+03:00`;
  if (new Date(endsAt) <= new Date(startsAt)) return { error: "The end must be after the start." };
  const id = existing?.id ?? `e-${crypto.randomUUID().slice(0, 8)}`;
  const e: EventItem = {
    id, slug: existing?.slug ?? `${slugify(v.titleEn)}-${id.slice(2, 6)}`,
    title: { en: v.titleEn, ar: v.titleAr || v.titleEn }, summary: { en: v.summaryEn, ar: v.summaryAr || v.summaryEn },
    description: { en: v.descriptionEn || v.summaryEn, ar: v.descriptionAr || v.summaryAr || v.descriptionEn },
    venueName: { en: v.venueEn, ar: v.venueAr || v.venueEn }, area: v.area, lat: v.lat, lng: v.lng,
    startsAt, endsAt, timeTBA: !v.startTime, categories: v.categories,
    price: v.priceKind === "from" ? { kind: "from", amount: v.priceSar } : { kind: v.priceKind },
    organizer: v.organizer || u.name || u.email, booking: v.booking || null,
    photo: v.photoUrl ? { url: v.photoUrl, credit: v.photoCredit || v.organizer || "Organizer", license: "Provided by organizer", source: v.photoUrl } : existing?.photo ?? null,
    sourceUrl: v.booking || existing?.sourceUrl || "", checkedAt: new Date().toISOString().slice(0, 10),
    featured: existing?.featured, sponsored: existing?.sponsored, placeId: existing?.placeId ?? null
  };
  // venue edits go back to review; admins publish directly
  await upsertEvent(e, existing?.ownerId ?? u.id, u.role === "admin" ? "published" : "pending");
  revalidatePath("/business"); revalidatePath("/admin");
  redirect(u.role === "admin" ? "/admin?saved=1" : "/business?submitted=1");
}

const Campaign = z.object({ itemId: z.string().min(2), itemType: z.enum(["event", "place"]), placement: z.enum(["home_picks", "explore_top", "newsletter"]), budget: z.coerce.number().min(100).max(100000), startsOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), endsOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) });

export async function requestCampaignAction(_: FormState, f: FormData): Promise<FormState> {
  const u = await requireRole(["venue", "admin"]);
  if (!u || !hasDb) return { error: "Not available yet." };
  const p = Campaign.safeParse(Object.fromEntries(f.entries()));
  if (!p.success) return { error: "Check the campaign details." };
  if (p.data.endsOn < p.data.startsOn) return { error: "The end date must be after the start date." };
  await q(`insert into campaigns (owner_id, item_type, item_id, placement, budget_sar, starts_on, ends_on) values ($1,$2,$3,$4,$5,$6,$7)`,
    [u.id, p.data.itemType, p.data.itemId, p.data.placement, p.data.budget, p.data.startsOn, p.data.endsOn]);
  revalidatePath("/business");
  return { ok: true };
}
