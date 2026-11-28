import Link from "next/link";
import type { Metadata } from "next";
import { BarChart3, Megaphone, PenSquare, Sparkles, Wand2 } from "lucide-react";
import { getDict } from "@/lib/locale";
import { currentUser } from "@/lib/auth";
import { allEvents, allPlaces } from "@/lib/repo";
import { hasDb, q } from "@/lib/db";
import { itemStats } from "@/lib/insights";
import { AreaSpark, Stat, StatusPill } from "@/components/Charts";
import { CampaignForm } from "@/components/CampaignForm";
import { whenLabel } from "@/lib/format";

export const metadata: Metadata = { title: "For venues and organizers" };
export const dynamic = "force-dynamic";

export default async function Business({ searchParams }: { searchParams: Promise<{ submitted?: string }> }) {
  const { l, d } = await getDict();
  const u = await currentUser();
  const ar = l === "ar";
  if (!u || u.role === "user") return <Pitch ar={ar} signedIn={!!u} />;

  const mine = (await allEvents(true)).filter(e => u.role === "admin" ? e.ownerId : e.ownerId === u.id);
  const myPlaces = (await allPlaces(true)).filter(p => u.role === "admin" ? p.ownerId : p.ownerId === u.id);
  const ids = [...mine.map(e => e.id), ...myPlaces.map(p => p.id)];
  const { totals, series, perItem } = await itemStats(ids, 30);
  const campaigns = hasDb ? await q<{ id: number; item_id: string; placement: string; budget_sar: number; starts_on: string; ends_on: string; status: string }>(`select * from campaigns where owner_id = $1 order by created_at desc`, [u.id]) : [];
  const clicks = totals.book + totals.lead + totals.directions + totals.calendar;
  const sp = await searchParams;
  return (
    <div className="container pt-10 space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow mb-1">{d.nav.business}</p><h1 className="font-display font-extrabold text-4xl">{ar ? "لوحة المكان" : "Venue dashboard"}</h1><p className="text-muted">{u.name || u.email}</p></div>
        <Link href="/business/new" className="btn-primary"><Wand2 className="size-4" />{ar ? "أضف فعالية" : "Add an event"}</Link>
      </header>
      {sp.submitted && <p className="rounded-2xl bg-mint/15 p-4 font-semibold text-ok" role="status">{ar ? "وصلتنا! بنراجعها وننشرها غالبًا خلال 24 ساعة." : "Got it! We review new listings, usually within 24 hours."}</p>}
      {!hasDb && <p className="rounded-2xl bg-mango/25 p-4 text-sm">{ar ? "قاعدة البيانات غير مربوطة بعد، لذلك الإحصاءات فاضية." : "The database isn't connected yet, so stats are empty."}</p>}
      <section className="grid gap-3 grid-cols-2 md:grid-cols-4">
        <Stat label={ar ? "مشاهدات" : "Views"} value={totals.view} sub={ar ? "آخر 30 يوم" : "Last 30 days"} />
        <Stat label={ar ? "نقرات" : "Clicks"} value={clicks} sub={ar ? "حجز، موقع، اتجاهات، تقويم" : "Booking, site, directions, calendar"} />
        <Stat label={ar ? "حفظ" : "Saves"} value={totals.save} />
        <Stat label={ar ? "عملاء محتملين" : "Leads"} value={totals.book + totals.lead} sub={ar ? "نقرات الحجز والموقع" : "Booking + website clicks"} />
      </section>
      <section className="card p-5"><h2 className="font-display font-extrabold text-xl mb-3 inline-flex items-center gap-2"><BarChart3 className="size-5" />{ar ? "آخر 30 يوم" : "Last 30 days"}</h2><AreaSpark series={series} label="Views and clicks per day" /></section>

      <section className="card overflow-hidden">
        <h2 className="font-display font-extrabold text-xl p-5 pb-3">{ar ? "إدراجاتك" : "Your listings"}</h2>
        {mine.length === 0 && myPlaces.length === 0 ? <p className="px-5 pb-5 text-muted">{ar ? "ما عندك إدراجات بعد. أضف أول فعالية خلال دقيقة: الصق منشورك وخلّ الذكاء الاصطناعي يعبي التفاصيل." : "No listings yet. Add your first event in a minute: paste your post and let AI fill in the details."}</p> : (
          <div className="overflow-x-auto"><table className="w-full text-sm min-w-[640px]">
            <thead className="text-start text-xs font-mono uppercase text-muted"><tr className="border-y border-line"><th className="p-3 text-start">{ar ? "الإدراج" : "Listing"}</th><th className="p-3 text-start">{ar ? "الحالة" : "Status"}</th><th className="p-3 text-end">{ar ? "مشاهدات" : "Views"}</th><th className="p-3 text-end">{ar ? "نقرات" : "Clicks"}</th><th className="p-3 text-end">{ar ? "حفظ" : "Saves"}</th><th className="p-3" /></tr></thead>
            <tbody>{mine.map(e => { const c = perItem[e.id]; return (
              <tr key={e.id} className="border-b border-line">
                <td className="p-3"><Link href={`/events/${e.slug}`} className="font-semibold hover:text-pink-ink">{e.title[l]}</Link><p className="text-xs text-muted">{whenLabel(e, l, d)}</p></td>
                <td className="p-3"><StatusPill s={e.status} /></td>
                <td className="p-3 text-end tabular">{c?.view ?? 0}</td><td className="p-3 text-end tabular">{(c?.book ?? 0) + (c?.lead ?? 0) + (c?.directions ?? 0) + (c?.calendar ?? 0)}</td><td className="p-3 text-end tabular">{c?.save ?? 0}</td>
                <td className="p-3 text-end"><Link href={`/business/edit/${e.id}`} className="btn-ghost btn-sm"><PenSquare className="size-4" />{ar ? "تعديل" : "Edit"}</Link></td>
              </tr>); })}</tbody>
          </table></div>
        )}
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="card p-5 space-y-3"><h2 className="font-display font-extrabold text-xl inline-flex items-center gap-2"><Megaphone className="size-5" />{ar ? "روّج لإدراجك" : "Promote a listing"}</h2>
          <p className="text-sm text-muted">{ar ? "أماكن الظهور: اختياراتنا في الرئيسية، أعلى صفحة الاستكشاف، أو نشرة الخميس. الطلب يُراجع قبل التفعيل." : "Placements: homepage picks, top of Explore, or the Thursday newsletter. Requests are reviewed before they go live."}</p>
          <CampaignForm items={mine.filter(e => e.status === "published").map(e => ({ id: e.id, type: "event", title: e.title[l] }))} ar={ar} />
        </div>
        <div className="card p-5"><h2 className="font-display font-extrabold text-xl mb-3">{ar ? "حملاتك" : "Your campaigns"}</h2>
          {campaigns.length ? <ul className="divide-y divide-line">{campaigns.map(c => <li key={c.id} className="py-2 flex justify-between gap-3 text-sm"><span>{mine.find(e => e.id === c.item_id)?.title[l] ?? c.item_id} · {c.placement.replace("_", " ")}<br /><span className="text-muted">{String(c.starts_on).slice(0, 10)} → {String(c.ends_on).slice(0, 10)} · SAR {c.budget_sar}</span></span><StatusPill s={c.status} /></li>)}</ul> : <p className="text-sm text-muted">{ar ? "لا توجد حملات." : "No campaigns yet."}</p>}
          <p className="mt-4 text-xs text-muted inline-flex gap-1.5"><Sparkles className="size-4 shrink-0" />{ar ? "تقرير أسبوعي بالمشاهدات والنقرات يوصلك بالإيميل كل أحد." : "A weekly report with your views, clicks, saves and leads is emailed every Sunday."}</p>
        </div>
      </section>
    </div>
  );
}

function Pitch({ ar, signedIn }: { ar: boolean; signedIn: boolean }) {
  const points = ar
    ? [["الصق وانشر", "الصق منشور إنستغرام أو رابط، والذكاء الاصطناعي يعبي العنوان والتاريخ والسعر والوصف بالعربي والإنجليزي."], ["اعرف وش يصير", "مشاهدات ونقرات حجز وحفظ واتجاهات لكل إدراج، وتقرير أسبوعي."], ["روّج بسهولة", "اظهر في الرئيسية أو أعلى الاستكشاف أو نشرة الخميس."]]
    : [["Paste and publish", "Paste an Instagram post or a link. AI fills in the title, dates, price and an Arabic and English description."], ["See what works", "Views, booking clicks, saves and directions for every listing, plus a weekly report."], ["Promote when you want", "Appear in homepage picks, the top of Explore or the Thursday newsletter."]];
  return (
    <div className="container pt-12 space-y-10">
      <section className="rounded-xl3 p-8 md:p-12 text-plum" style={{ background: "linear-gradient(135deg,#9FCBFF,#CDB4DB 45%,#FFC4A8 80%,#FFAFCC)" }}>
        <p className="eyebrow !text-plum mb-2">{ar ? "للأماكن والمنظمين" : "For venues & organizers"}</p>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight max-w-3xl">{ar ? "خلّ الرياض تلقى فعاليتك" : "Get your events in front of Riyadh"}</h1>
        <p className="mt-3 text-lg max-w-2xl text-plum/85">{ar ? "الإدراج مجاني. ناس كثير يدورون كل يوم وش يسوون." : "Listing is free. Every day people come here asking what to do."}</p>
        <div className="mt-6 flex flex-wrap gap-2"><Link href={signedIn ? "/signup?role=venue" : "/signup?role=venue&next=/business"} className="btn-plum">{ar ? "أنشئ حساب مكان" : "Create a venue account"}</Link><Link href="/login?next=/business" className="btn bg-cream text-plum">{ar ? "تسجيل الدخول" : "Sign in"}</Link></div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">{points.map(([t, b]) => <div key={t} className="card p-6"><h2 className="font-display font-extrabold text-xl">{t}</h2><p className="mt-1 text-muted">{b}</p></div>)}</section>
    </div>
  );
}
