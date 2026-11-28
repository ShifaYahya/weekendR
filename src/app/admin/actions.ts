"use server";
import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { q } from "@/lib/db";
import { archiveExpired, importFeeds, runDaily, socialPostsForApproved, thursdayNewsletter } from "@/lib/jobs";

async function admin() { const u = await requireRole(["admin"]); if (!u) throw new Error("Not allowed"); return u; }
const done = () => { revalidatePath("/admin"); revalidatePath("/"); revalidatePath("/explore"); };

export async function setStatus(f: FormData) {
  await admin();
  const table = f.get("table") === "places" ? "places" : "events";
  const status = String(f.get("status"));
  if (!["published", "rejected", "archived", "pending"].includes(status)) return;
  await q(`update ${table} set status = $2, updated_at = now() where id = $1`, [String(f.get("id")), status]);
  done();
}

export async function toggleFlag(f: FormData) {
  await admin();
  const table = f.get("table") === "places" ? "places" : "events";
  const flag = f.get("flag") === "sponsored" && table === "events" ? "sponsored" : "featured";
  await q(`update ${table} set ${flag} = not ${flag}, data = jsonb_set(data, '{${flag}}', to_jsonb(not ${flag})), updated_at = now() where id = $1`, [String(f.get("id"))]);
  done();
}

export async function decideCampaign(f: FormData) {
  await admin();
  const id = Number(f.get("id")); const ok = f.get("decision") === "approve";
  const [c] = await q<{ item_id: string; item_type: string }>(`update campaigns set status = $2 where id = $1 returning item_id, item_type`, [id, ok ? "approved" : "rejected"]);
  if (ok && c?.item_type === "event") await q(`update events set sponsored = true, data = jsonb_set(data, '{sponsored}', 'true') where id = $1`, [c.item_id]);
  done();
}

export async function saveNewsletter(f: FormData) {
  await admin();
  const ids = f.getAll("items").map(String);
  const status = f.get("intent") === "schedule" ? "scheduled" : "draft";
  await q(`insert into newsletters (title, intro, item_ids, status, scheduled_for) values ($1,$2,$3,$4,$5)`,
    [String(f.get("title") || "Your weekend in Riyadh"), String(f.get("intro") || ""), ids, status, String(f.get("date") || new Date().toISOString().slice(0, 10))]);
  if (f.get("intent") === "send") await thursdayNewsletter(true);
  done();
}

export async function addFeed(f: FormData) {
  await admin();
  const url = String(f.get("url") || "");
  if (!/^https:\/\//.test(url)) return;
  await q(`insert into feeds (url, label) values ($1,$2) on conflict (url) do nothing`, [url, String(f.get("label") || "")]);
  done();
}
export async function removeFeed(f: FormData) { await admin(); await q(`delete from feeds where id = $1`, [Number(f.get("id"))]); done(); }

export async function runJob(f: FormData) {
  await admin();
  const job = String(f.get("job"));
  if (job === "daily") await runDaily();
  else if (job === "import") await importFeeds();
  else if (job === "archive") await archiveExpired();
  else if (job === "social") await socialPostsForApproved();
  else if (job === "newsletter") await thursdayNewsletter(true);
  done();
}
