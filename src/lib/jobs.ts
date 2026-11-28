import "server-only";
import { hasDb, q } from "./db";
import { allEvents, dedupeKey, findDuplicates, findEvents, upsertEvent } from "./repo";
import { aiCopy, hasAI, heuristicCopy } from "./ai";
import { itemStats } from "./insights";
import { priceShort, siteUrl, whenLabel } from "./format";
import { DICTS } from "./i18n";
import { riyadhParts } from "./time";
import type { EventItem } from "./types";

/* ---------- email: Resend when configured, otherwise kept in the admin outbox ---------- */
export async function sendEmail(to: string, subject: string, html: string, kind: string) {
  const [row] = await q<{ id: number }>(`insert into outbox (to_email, subject, html, kind) values ($1,$2,$3,$4) returning id`, [to, subject, html, kind]);
  const key = process.env.RESEND_API_KEY, from = process.env.EMAIL_FROM;
  if (!key || !from) { await q(`update outbox set status = 'stored' where id = $1`, [row.id]); return "stored"; }
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": "application/json" }, body: JSON.stringify({ from, to, subject, html }) }).catch(e => ({ ok: false, text: async () => String(e) }) as Response);
  if (r.ok) { await q(`update outbox set status = 'sent', sent_at = now() where id = $1`, [row.id]); return "sent"; }
  await q(`update outbox set status = 'failed', error = $2 where id = $1`, [row.id, (await r.text()).slice(0, 500)]);
  return "failed";
}

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export function emailShell(title: string, intro: string, items: EventItem[], lang: "en" | "ar") {
  const d = DICTS[lang], dir = lang === "ar" ? "rtl" : "ltr", base = siteUrl();
  const rows = items.map(e => `<tr><td style="padding:14px 0;border-bottom:1px solid #EEDDE2">
    ${e.photo ? `<img src="${esc(e.photo.url)}" width="560" style="width:100%;max-width:560px;height:200px;object-fit:cover;border-radius:16px;display:block" alt="">` : ""}
    <p style="margin:10px 0 2px;font:600 12px monospace;color:#C2185B">${esc(whenLabel(e, lang, d))}</p>
    <a href="${base}/events/${e.slug}" style="font:800 20px Arial,sans-serif;color:#3D1F4D;text-decoration:none">${esc(e.title[lang])}</a>
    <p style="margin:4px 0;font:15px/1.5 Arial,sans-serif;color:#3D1F4D">${esc(e.summary[lang])}</p>
    <p style="margin:0;font:600 14px Arial,sans-serif;color:#3D1F4D">${esc(priceShort(e.price, d))} · ${esc(e.venueName[lang])}</p></td></tr>`).join("");
  return `<!doctype html><html dir="${dir}"><body style="margin:0;background:#FFF8F3"><table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:24px;padding:28px" dir="${dir}">
    <tr><td style="background:linear-gradient(#9FCBFF,#FFC4A8,#FFAFCC);border-radius:18px;padding:24px"><p style="margin:0;font:800 14px Arial;color:#3D1F4D">${esc(d.brand)}</p><h1 style="margin:6px 0 0;font:800 30px Arial;color:#3D1F4D">${esc(title)}</h1></td></tr>
    <tr><td style="padding:18px 0 4px;font:16px/1.6 Arial;color:#3D1F4D">${esc(intro)}</td></tr>${rows}
    <tr><td style="padding-top:18px;font:12px Arial;color:#765C80"><a href="${base}" style="color:#C2185B">${base.replace(/^https?:\/\//, "")}</a> · ${esc(d.footer.sources)}</td></tr></table></td></tr></table></body></html>`;
}

const log = (job: string, summary: object) => q(`insert into jobs_log (job, summary) values ($1,$2)`, [job, JSON.stringify(summary)]);

/* ---------- jobs ---------- */
export async function archiveExpired() {
  const rows = await q(`update events set status = 'archived', updated_at = now() where status = 'published' and ends_at < now() returning id`);
  await log("archive", { archived: rows.length }); return rows.length;
}

export async function sendDueReminders() {
  const due = await q<{ id: number; email: string; event_id: string; kind: string; lang: string }>(
    `select r.id, u.email, r.event_id, r.kind, coalesce(u.prefs->>'lang','en') as lang from reminders r join users u on u.id = r.user_id where not r.sent and r.remind_at <= now() limit 200`);
  const events = await allEvents(true); let sent = 0;
  for (const r of due) {
    const e = events.find(x => x.id === r.event_id); const lang = (r.lang === "ar" ? "ar" : "en") as "en" | "ar";
    if (e) { await sendEmail(r.email, `${r.kind === "2h" ? (lang === "ar" ? "بعد ساعتين" : "In 2 hours") : (lang === "ar" ? "بكرة" : "Tomorrow")}: ${e.title[lang]}`, emailShell(e.title[lang], lang === "ar" ? "تذكير بفعاليتك المحفوظة." : "A reminder for your saved event.", [e], lang), "reminder"); sent++; }
    await q(`update reminders set sent = true where id = $1`, [r.id]);
  }
  await log("reminders", { sent }); return sent;
}

export async function thursdayNewsletter(force = false) {
  if (!force && riyadhParts().dow !== 4) return 0;
  const weekKey = `newsletter_${new Date().toISOString().slice(0, 10)}`;
  if (!force && (await q(`select 1 from meta where key = $1`, [weekKey])).length) return 0;
  // an admin-built draft for today wins; otherwise build from the weekend's best listings
  const [draft] = await q<{ id: number; title: string; intro: string; item_ids: string[] }>(`select * from newsletters where status = 'scheduled' and scheduled_for <= current_date order by scheduled_for desc limit 1`);
  const all = await allEvents();
  const items = draft?.item_ids?.length ? all.filter(e => draft.item_ids.includes(e.id)) : (await findEvents({ scope: "weekend" })).slice(0, 8);
  const subs = await q<{ email: string; lang: string }>(`select email, lang from subscribers where not unsubscribed`);
  for (const s of subs) {
    const lang = s.lang === "ar" ? "ar" : "en";
    await sendEmail(s.email, draft?.title || (lang === "ar" ? "ويكندك في الرياض" : "Your weekend in Riyadh"), emailShell(draft?.title || (lang === "ar" ? "ويكندك في الرياض" : "Your weekend in Riyadh"), draft?.intro || (lang === "ar" ? "أفضل ما في الرياض هالويكند." : "The best of Riyadh this weekend."), items, lang), "newsletter");
  }
  if (draft) await q(`update newsletters set status = 'sent', sent_at = now() where id = $1`, [draft.id]);
  await q(`insert into meta (key, value) values ($1, $2) on conflict do nothing`, [weekKey, String(subs.length)]);
  await log("newsletter", { recipients: subs.length, items: items.length }); return subs.length;
}

export async function newEventAlerts() {
  const fresh = await q<{ id: string }>(`select id from events where status = 'published' and updated_at > now() - interval '24 hours' and created_at > now() - interval '24 hours'`);
  if (!fresh.length) return 0;
  const evs = (await allEvents()).filter(e => fresh.some(f => f.id === e.id));
  const users = await q<{ email: string; cats: string[]; lang: string }>(`select u.email, array_agg(a.category) as cats, coalesce(u.prefs->>'lang','en') as lang from alerts a join users u on u.id = a.user_id group by u.email, u.prefs`);
  let n = 0;
  for (const u of users) {
    const match = evs.filter(e => e.categories.some(c => u.cats.includes(c))); if (!match.length) continue;
    const lang = u.lang === "ar" ? "ar" : "en";
    await sendEmail(u.email, lang === "ar" ? "فعاليات جديدة تهمك" : "New events you'll like", emailShell(lang === "ar" ? "جديد في الرياض" : "New in Riyadh", "", match, lang), "alert"); n++;
  }
  await log("alerts", { emails: n }); return n;
}

export async function weeklyVenueReports(force = false) {
  if (!force && riyadhParts().dow !== 0) return 0;
  const venues = await q<{ id: string; email: string }>(`select id, email from users where role = 'venue'`);
  const events = await allEvents(true); let n = 0;
  for (const v of venues) {
    const mine = events.filter(e => e.ownerId === v.id); if (!mine.length) continue;
    const { totals } = await itemStats(mine.map(e => e.id), 7);
    const html = `<div style="font:16px/1.6 Arial;color:#3D1F4D"><h1 style="font:800 26px Arial">Your week on Weekend Riyadh</h1><p>Across ${mine.length} listing(s) in the last 7 days:</p>
      <ul><li><b>${totals.view}</b> views</li><li><b>${totals.book + totals.lead}</b> booking and website clicks (leads)</li><li><b>${totals.directions}</b> directions</li><li><b>${totals.save}</b> saves</li><li><b>${totals.share}</b> shares</li></ul>
      <p><a href="${siteUrl()}/business" style="color:#C2185B">Open your dashboard</a></p></div>`;
    await sendEmail(v.email, "Your weekly report", html, "venue_report"); n++;
  }
  await log("venue_reports", { sent: n }); return n;
}

export async function socialPostsForApproved() {
  const done = new Set((await q<{ event_id: string }>(`select event_id from social_posts`)).map(r => r.event_id));
  const todo = (await allEvents()).filter(e => !done.has(e.id)).slice(0, 10);
  for (const e of todo) {
    const facts = `Title: ${e.title.en}\nWhen: ${whenLabel(e, "en", DICTS.en)}\nWhere: ${e.venueName.en}\nPrice: ${priceShort(e.price, DICTS.en)}\nDetails: ${e.summary.en}`;
    const c = (hasAI ? await aiCopy(facts) : null) ?? heuristicCopy(e.title.en, whenLabel(e, "en", DICTS.en), e.venueName.en, priceShort(e.price, DICTS.en));
    await q(`insert into social_posts (event_id, caption_en, caption_ar) values ($1,$2,$3) on conflict do nothing`, [e.id, c.instagramEn, c.instagramAr]);
  }
  await log("social_posts", { created: todo.length }); return todo.length;
}

/* Organizer calendars (ICS) the admin adds are imported every morning as pending listings. */
function parseIcs(text: string) {
  const unfold = text.replace(/\r?\n[ \t]/g, "");
  return unfold.split("BEGIN:VEVENT").slice(1).map(block => {
    const get = (k: string) => block.match(new RegExp(`^${k}(?:;[^:]*)?:(.*)$`, "m"))?.[1]?.trim() ?? "";
    const dt = (v: string) => { const m = v.match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/); if (!m) return null; return v.endsWith("Z") ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] ?? 0), +(m[5] ?? 0))).toISOString() : `${m[1]}-${m[2]}-${m[3]}T${m[4] ?? "00"}:${m[5] ?? "00"}:00+03:00`; };
    return { uid: get("UID"), title: get("SUMMARY").replace(/\\,/g, ","), desc: get("DESCRIPTION").replace(/\\n/g, "\n").replace(/\\,/g, ","), loc: get("LOCATION").replace(/\\,/g, ","), start: dt(get("DTSTART")), end: dt(get("DTEND")), url: get("URL") };
  }).filter(e => e.title && e.start);
}

export async function importFeeds() {
  const feeds = await q<{ id: number; url: string; label: string }>(`select id, url, label from feeds`);
  let added = 0, skipped = 0;
  for (const f of feeds) {
    try {
      const txt = await (await fetch(f.url, { signal: AbortSignal.timeout(10000) })).text();
      for (const x of parseIcs(txt).slice(0, 100)) {
        if (new Date(x.end ?? x.start!) < new Date()) continue;
        const id = `feed-${f.id}-${Buffer.from(x.uid || x.title + x.start).toString("base64url").slice(0, 16)}`;
        const e: EventItem = { id, slug: `${x.title.toLowerCase().replace(/[^\w]+/g, "-").slice(0, 50)}-${id.slice(-5)}`, title: { en: x.title, ar: x.title }, summary: { en: x.desc.slice(0, 200) || x.title, ar: x.desc.slice(0, 200) || x.title }, description: { en: x.desc, ar: x.desc },
          venueName: { en: x.loc || f.label, ar: x.loc || f.label }, area: "north", lat: 24.7136, lng: 46.6753, startsAt: x.start!, endsAt: x.end ?? x.start!, categories: [], price: { kind: "tba" }, organizer: f.label, booking: x.url || null, sourceUrl: x.url || f.url, checkedAt: new Date().toISOString().slice(0, 10) };
        const dup = (await findDuplicates(e)).find(dd => dd.score > 0.7 && dd.id !== id);
        if (dup) { skipped++; continue; }
        const exists = await q(`select 1 from events where id = $1`, [id]);
        if (!exists.length) { await upsertEvent(e, null, "pending"); added++; }
      }
      await q(`update feeds set last_run = now(), last_status = $2 where id = $1`, [f.id, "ok"]);
    } catch (err) { await q(`update feeds set last_run = now(), last_status = $2 where id = $1`, [f.id, String(err).slice(0, 200)]); }
  }
  await log("import", { feeds: feeds.length, added, skipped }); return added;
}

export async function runDaily() {
  if (!hasDb) return { skipped: "no database" };
  return { archived: await archiveExpired(), imported: await importFeeds(), alerts: await newEventAlerts(), social: await socialPostsForApproved(), newsletter: await thursdayNewsletter(), venueReports: await weeklyVenueReports(), reminders: await sendDueReminders() };
}
export async function runHourly() {
  if (!hasDb) return { skipped: "no database" };
  return { reminders: await sendDueReminders(), archived: await archiveExpired() };
}
export { dedupeKey };
