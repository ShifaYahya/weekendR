import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { Check, Star, X, Megaphone, Rss, Play, Mail, TrendingUp, Archive } from "lucide-react";
import { getDict } from "@/lib/locale";
import { currentUser } from "@/lib/auth";
import { hasDb, q } from "@/lib/db";
import { AREAS, CATEGORIES, allEvents, allPlaces, findDuplicates, findEvents } from "@/lib/repo";
import { itemStats, trends } from "@/lib/insights";
import { hasAI } from "@/lib/ai";
import { whenLabel } from "@/lib/format";
import { AreaSpark, Stat, StatusPill } from "@/components/Charts";
import { addFeed, decideCampaign, removeFeed, runJob, saveNewsletter, setStatus, toggleFlag } from "./actions";

export const metadata: Metadata = { title: "Admin" };
export const dynamic = "force-dynamic";

export default async function Admin() {
  const u = await currentUser();
  if (!u) redirect("/login?next=/admin");
  if (u.role !== "admin") redirect("/");
  const { l, d } = await getDict();
  const [events, places] = await Promise.all([allEvents(true), allPlaces(true)]);
  const pending = events.filter(e => e.status === "pending");
  const pendingDup = await Promise.all(pending.map(e => findDuplicates(e)));
  const published = events.filter(e => e.status === "published");
  const { totals, series } = await itemStats([...events.map(e => e.id), ...places.map(p => p.id)], 30);
  const tr = await trends();
  const weekend = await findEvents({ scope: "weekend" });
  const [counts] = hasDb ? await q<{ users: string; venues: string; subs: string }>(`select (select count(*) from users) users, (select count(*) from users where role = 'venue') venues, (select count(*) from subscribers where not unsubscribed) subs`) : [{ users: "0", venues: "0", subs: "0" }];
  const campaigns = hasDb ? await q<{ id: number; item_id: string; placement: string; budget_sar: number; starts_on: string; ends_on: string; status: string }>(`select * from campaigns order by created_at desc limit 20`) : [];
  const feeds = hasDb ? await q<{ id: number; url: string; label: string; last_run: string | null; last_status: string | null }>(`select * from feeds order by id`) : [];
  const jobs = hasDb ? await q<{ job: string; summary: object; ran_at: string }>(`select job, summary, ran_at from jobs_log order by ran_at desc limit 12`) : [];
  const outbox = hasDb ? await q<{ to_email: string; subject: string; kind: string; status: string; created_at: string }>(`select to_email, subject, kind, status, created_at from outbox order by created_at desc limit 12`) : [];
  const letters = hasDb ? await q<{ id: number; title: string; status: string; scheduled_for: string | null }>(`select id, title, status, scheduled_for from newsletters order by created_at desc limit 6`) : [];
  const posts = hasDb ? await q<{ event_id: string; caption_en: string; caption_ar: string }>(`select event_id, caption_en, caption_ar from social_posts order by created_at desc limit 6`) : [];
  const title = (id: string) => events.find(e => e.id === id)?.title[l] ?? places.find(p => p.id === id)?.name[l] ?? id;
  const nav = [["#queue", `Moderation (${pending.length})`], ["#listings", "Listings & featured"], ["#campaigns", "Campaigns"], ["#newsletter", "Newsletter"], ["#trends", "Trends"], ["#feeds", "Feeds & automations"], ["#taxonomy", "Categories & areas"]];

  return (
    <div className="container pt-10 space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow mb-1">{d.nav.admin}</p><h1 className="font-display font-extrabold text-4xl">{l === "ar" ? "لوحة الإدارة" : "Admin"}</h1></div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className={`rounded-full px-3 py-1 ${hasDb ? "bg-mint/20 text-ok" : "bg-pink/15 text-pink-ink"}`}>Database {hasDb ? "connected" : "not connected"}</span>
          <span className={`rounded-full px-3 py-1 ${hasAI ? "bg-mint/20 text-ok" : "bg-mango/30"}`}>AI {hasAI ? "on" : "off (rules fallback)"}</span>
          <span className={`rounded-full px-3 py-1 ${process.env.RESEND_API_KEY ? "bg-mint/20 text-ok" : "bg-mango/30"}`}>Email {process.env.RESEND_API_KEY ? "sending" : "stored in outbox"}</span>
        </div>
      </header>
      <nav className="flex gap-2 overflow-x-auto no-scrollbar sticky top-16 z-20 bg-bg/90 backdrop-blur py-2 -mx-4 px-4">{nav.map(([h, t]) => <a key={h} href={h} className="chip">{t}</a>)}</nav>

      <section className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        <Stat label="Live listings" value={published.length + places.filter(p => p.status === "published").length} />
        <Stat label="Pending" value={pending.length} />
        <Stat label="Views 30d" value={totals.view} />
        <Stat label="Saves 30d" value={totals.save} />
        <Stat label="Accounts" value={`${counts.users}`} sub={`${counts.venues} venues`} />
        <Stat label="Subscribers" value={counts.subs} />
      </section>
      <section className="card p-5"><h2 className="font-display font-extrabold text-xl mb-2">Traffic · last 30 days</h2><AreaSpark series={series} label="Site views and clicks per day" /></section>

      <section id="queue" className="scroll-mt-32 space-y-3">
        <h2 className="section-title">Moderation queue</h2>
        {pending.length === 0 ? <p className="card p-5 text-muted">Nothing waiting. New venue submissions and imported feed events land here.</p> : pending.map((e, i) => (
          <article key={e.id} className="card p-4 grid gap-3 md:grid-cols-[1fr_auto] items-start">
            <div className="min-w-0"><p className="font-mono text-xs text-pink-ink">{whenLabel(e, l, d)} · {e.venueName[l]}</p><h3 className="font-display font-extrabold text-lg">{e.title[l]}</h3><p className="text-sm text-muted line-clamp-2">{e.summary[l]}</p>
              <p className="text-xs mt-1">{e.organizer} · <a className="underline" href={e.sourceUrl} target="_blank" rel="noopener">source</a> · <Link className="underline" href={`/events/${e.slug}`}>preview</Link> · <Link className="underline" href={`/business/edit/${e.id}`}>edit</Link></p>
              {pendingDup[i].length > 0 && <p className="mt-2 rounded-xl bg-mango/25 px-3 py-2 text-xs font-semibold">Possible duplicate of {pendingDup[i].map(x => `“${x.title}” (${Math.round(x.score * 100)}%)`).join(", ")}</p>}</div>
            <div className="flex gap-2">
              <form action={setStatus}><input type="hidden" name="id" value={e.id} /><input type="hidden" name="status" value="published" /><button className="btn-primary btn-sm"><Check className="size-4" />Approve</button></form>
              <form action={setStatus}><input type="hidden" name="id" value={e.id} /><input type="hidden" name="status" value="rejected" /><button className="btn-ghost btn-sm"><X className="size-4" />Reject</button></form>
            </div>
          </article>
        ))}
      </section>

      <section id="listings" className="scroll-mt-32 card overflow-hidden">
        <h2 className="section-title p-5 pb-3">Listings & featured placements</h2>
        <div className="overflow-x-auto"><table className="w-full text-sm min-w-[720px]">
          <thead className="text-xs font-mono uppercase text-muted"><tr className="border-y border-line"><th className="p-3 text-start">Event</th><th className="p-3 text-start">Status</th><th className="p-3 text-start">When</th><th className="p-3" /></tr></thead>
          <tbody>{events.filter(e => e.status !== "pending").slice(0, 60).map(e => (
            <tr key={e.id} className="border-b border-line"><td className="p-3"><Link className="font-semibold hover:text-pink-ink" href={`/events/${e.slug}`}>{e.title[l]}</Link>{e.featured && <Star className="inline size-4 ms-1 fill-mango text-mango" />}{e.sponsored && <Megaphone className="inline size-4 ms-1 text-grape" />}</td>
              <td className="p-3"><StatusPill s={e.status} /></td><td className="p-3 text-muted">{whenLabel(e, l, d)}</td>
              <td className="p-3"><div className="flex justify-end gap-1.5">
                <form action={toggleFlag}><input type="hidden" name="id" value={e.id} /><input type="hidden" name="flag" value="featured" /><button className="btn-ghost btn-sm" title="Toggle featured"><Star className="size-4" /></button></form>
                <form action={toggleFlag}><input type="hidden" name="id" value={e.id} /><input type="hidden" name="flag" value="sponsored" /><button className="btn-ghost btn-sm" title="Toggle sponsored"><Megaphone className="size-4" /></button></form>
                <form action={setStatus}><input type="hidden" name="id" value={e.id} /><input type="hidden" name="status" value={e.status === "archived" ? "published" : "archived"} /><button className="btn-ghost btn-sm" title="Archive or restore"><Archive className="size-4" /></button></form>
              </div></td></tr>))}</tbody>
        </table></div>
      </section>

      <section id="campaigns" className="scroll-mt-32 card p-5">
        <h2 className="section-title mb-3">Sponsored campaigns</h2>
        {campaigns.length ? <ul className="divide-y divide-line">{campaigns.map(c => (
          <li key={c.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"><span><b>{title(c.item_id)}</b> · {c.placement.replace("_", " ")} · SAR {c.budget_sar}<br /><span className="text-muted">{String(c.starts_on).slice(0, 10)} → {String(c.ends_on).slice(0, 10)}</span></span>
            <span className="flex items-center gap-2"><StatusPill s={c.status} />{c.status === "pending" && <>
              <form action={decideCampaign}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="decision" value="approve" /><button className="btn-primary btn-sm">Approve</button></form>
              <form action={decideCampaign}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="decision" value="reject" /><button className="btn-ghost btn-sm">Reject</button></form></>}</span></li>))}</ul>
          : <p className="text-muted text-sm">No campaign requests yet. Venues request them from their dashboard.</p>}
      </section>

      <section id="newsletter" className="scroll-mt-32 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <form action={saveNewsletter} className="card p-5 space-y-3">
          <h2 className="section-title inline-flex items-center gap-2"><Mail className="size-6" />Newsletter builder</h2>
          <p className="text-sm text-muted">Every Thursday at 06:00 the daily job sends the latest scheduled issue, or builds one from the weekend's top listings if none is scheduled.</p>
          <div><label htmlFor="nl-title" className="label">Subject</label><input id="nl-title" name="title" defaultValue="Your weekend in Riyadh" className="input" /></div>
          <div><label htmlFor="nl-intro" className="label">Intro</label><textarea id="nl-intro" name="intro" rows={3} className="input !h-auto py-2" defaultValue="Here's what we'd do in Riyadh this weekend." /></div>
          <fieldset><legend className="label">Pick listings</legend><div className="max-h-64 overflow-y-auto rounded-xl border border-line divide-y divide-line">{published.map(e => (
            <label key={e.id} className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-sunk"><input type="checkbox" name="items" value={e.id} defaultChecked={weekend.some(w => w.id === e.id)} className="accent-pink size-4" /><span className="flex-1">{e.title[l]}</span><span className="text-xs text-muted">{whenLabel(e, l, d)}</span></label>))}</div></fieldset>
          <div className="flex flex-wrap items-end gap-2"><div><label htmlFor="nl-date" className="label">Send on</label><input id="nl-date" name="date" type="date" className="input" /></div>
            <button name="intent" value="draft" className="btn-ghost">Save draft</button><button name="intent" value="schedule" className="btn-plum">Schedule</button><button name="intent" value="send" className="btn-primary">Send now</button></div>
        </form>
        <div className="card p-5"><h3 className="font-display font-extrabold text-lg mb-2">Recent issues</h3>
          {letters.length ? <ul className="divide-y divide-line text-sm">{letters.map(n => <li key={n.id} className="py-2 flex justify-between gap-2"><span>{n.title}<br /><span className="text-muted">{n.scheduled_for ? String(n.scheduled_for).slice(0, 10) : ""}</span></span><StatusPill s={n.status} /></li>)}</ul> : <p className="text-sm text-muted">No issues yet.</p>}
          <h3 className="font-display font-extrabold text-lg mt-5 mb-2">Social posts (auto)</h3>
          {posts.length ? <ul className="space-y-2 text-sm">{posts.map(p => <li key={p.event_id} className="rounded-xl bg-sunk p-3 whitespace-pre-line">{p.caption_en}</li>)}</ul> : <p className="text-sm text-muted">Generated for each approved event by the daily job.</p>}
        </div>
      </section>

      <section id="trends" className="scroll-mt-32 grid gap-5 md:grid-cols-2">
        {([["Rising categories", tr.categories, (k: string) => CATEGORIES.find(c => c.slug === k)?.name[l] ?? k], ["Rising areas", tr.areas, (k: string) => AREAS.find(a => a.slug === k)?.name[l] ?? k]] as const).map(([t, rows, name]) => (
          <div key={t} className="card p-5"><h2 className="font-display font-extrabold text-xl mb-3 inline-flex items-center gap-2"><TrendingUp className="size-5" />{t}</h2>
            <ul className="space-y-2">{rows.slice(0, 6).map(r => { const max = Math.max(1, ...rows.map(x => x.this + x.listings)); return (
              <li key={r.key} className="text-sm"><div className="flex justify-between"><span className="font-semibold">{name(r.key)}</span><span className={`tabular ${r.change > 0 ? "text-ok" : "text-muted"}`}>{r.change > 0 ? "+" : ""}{Math.round(r.change * 100)}% · {r.listings} listings</span></div>
                <div className="h-2 rounded-full bg-sunk mt-1"><div className="h-2 rounded-full bg-pink" style={{ width: `${((r.this + r.listings) / max) * 100}%` }} /></div></li>); })}</ul>
            <p className="text-xs text-muted mt-3">Views this week vs last week, from on-site interactions.</p></div>))}
      </section>

      <section id="feeds" className="scroll-mt-32 grid gap-5 lg:grid-cols-2">
        <div className="card p-5 space-y-3"><h2 className="font-display font-extrabold text-xl inline-flex items-center gap-2"><Rss className="size-5" />Daily import feeds</h2>
          <p className="text-sm text-muted">Add organizer calendar links (.ics). Every morning new events are imported as pending, with duplicates skipped.</p>
          <form action={addFeed} className="flex flex-col sm:flex-row gap-2"><label htmlFor="f-url" className="sr-only">Feed URL</label><input id="f-url" name="url" type="url" required placeholder="https://…/calendar.ics" className="input flex-1" /><input name="label" aria-label="Label" placeholder="Organizer" className="input sm:w-40" /><button className="btn-plum">Add</button></form>
          <ul className="divide-y divide-line text-sm">{feeds.map(f => <li key={f.id} className="py-2 flex justify-between gap-3"><span className="min-w-0"><span className="block truncate">{f.label || f.url}</span><span className="text-xs text-muted">{f.last_run ? `${String(f.last_run).slice(0, 16)} · ${f.last_status}` : "Not run yet"}</span></span><form action={removeFeed}><input type="hidden" name="id" value={f.id} /><button className="btn-ghost btn-sm">Remove</button></form></li>)}</ul>
        </div>
        <div className="card p-5 space-y-3"><h2 className="font-display font-extrabold text-xl inline-flex items-center gap-2"><Play className="size-5" />Automations</h2>
          <p className="text-sm text-muted">Daily at 06:00 Riyadh: archive ended events, import feeds, new-event alerts, social posts, Thursday newsletter, Sunday venue reports. Hourly: 24 h and 2 h reminders.</p>
          <div className="flex flex-wrap gap-2">{[["daily", "Run all daily jobs"], ["import", "Import feeds"], ["archive", "Archive ended"], ["social", "Make social posts"], ["newsletter", "Send newsletter now"]].map(([j, t]) => <form key={j} action={runJob}><input type="hidden" name="job" value={j} /><button className="btn-ghost btn-sm">{t}</button></form>)}</div>
          <h3 className="font-semibold pt-2">Job log</h3>
          <ul className="text-xs font-mono space-y-1 max-h-40 overflow-y-auto">{jobs.map((j, i) => <li key={i}>{String(j.ran_at).slice(0, 16)} · {j.job} · {JSON.stringify(j.summary)}</li>)}</ul>
          <h3 className="font-semibold pt-2">Outbox</h3>
          <ul className="text-xs space-y-1 max-h-40 overflow-y-auto">{outbox.map((o, i) => <li key={i} className="flex justify-between gap-2"><span className="truncate">{o.kind} · {o.subject} → {o.to_email}</span><StatusPill s={o.status} /></li>)}</ul>
        </div>
      </section>

      <section id="taxonomy" className="scroll-mt-32 card p-5">
        <h2 className="section-title mb-3">Categories & areas</h2>
        <div className="grid gap-6 md:grid-cols-2 text-sm">
          <ul className="divide-y divide-line">{CATEGORIES.map(c => <li key={c.slug} className="py-1.5 flex justify-between"><span>{c.name.en} · {c.name.ar}</span><span className="tabular text-muted">{published.filter(e => e.categories.includes(c.slug)).length} events</span></li>)}</ul>
          <ul className="divide-y divide-line">{AREAS.map(a => <li key={a.slug} className="py-1.5 flex justify-between"><span>{a.name.en} · {a.name.ar}</span><span className="tabular text-muted">{published.filter(e => e.area === a.slug).length} events · {places.filter(p => p.area === a.slug).length} places</span></li>)}</ul>
        </div>
        <p className="text-xs text-muted mt-3">Categories and areas are defined in <code>src/lib/data/taxonomy.ts</code>, so the URLs and translations stay consistent.</p>
      </section>
    </div>
  );
}
