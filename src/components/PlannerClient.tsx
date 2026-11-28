"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, MapPin, RotateCcw, Sparkles } from "lucide-react";
import { DICTS } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import type { Plan } from "@/lib/ai";

type Idx = Record<string, { href: string; photo: string | null; title: string }>;
const WHO = ["solo", "couple", "family", "friends"] as const;

export function PlannerClient({ l, index, today }: { l: Locale; index: Idx; today: string }) {
  const d = DICTS[l];
  const [form, setForm] = useState({ text: "", budget: 300, who: "family" as (typeof WHO)[number], date: today, start: "16:00", hours: 5, carFree: false });
  const [plan, setPlan] = useState<Plan | null>(null);
  const [source, setSource] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm(f => ({ ...f, [k]: v }));

  async function go(e?: React.FormEvent) {
    e?.preventDefault(); setBusy(true); setErr("");
    const r = await fetch("/api/planner", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...form, lang: l }) }).catch(() => null);
    const j = r ? await r.json().catch(() => null) : null;
    setBusy(false);
    if (!r?.ok || !j?.plan) { setErr(j?.error ?? d.common.error); return; }
    setPlan(j.plan); setSource(j.source);
    requestAnimationFrame(() => document.getElementById("plan")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] items-start">
      <form onSubmit={go} className="card p-5 space-y-4 lg:sticky lg:top-24 shadow-soft">
        <div><label htmlFor="pt" className="label">{l === "ar" ? "وش تبي؟" : "What do you have in mind?"}</label>
          <textarea id="pt" rows={3} value={form.text} onChange={e => set("text", e.target.value)} placeholder={d.planner.ph} className="input !h-auto py-3 resize-none" /></div>
        <div><label htmlFor="pb" className="label flex justify-between"><span>{d.planner.budget}</span><span className="font-mono tabular text-pink-ink">{form.budget}</span></label>
          <input id="pb" type="range" min={0} max={2000} step={50} value={form.budget} onChange={e => set("budget", Number(e.target.value))} className="w-full accent-pink" /></div>
        <fieldset><legend className="label">{d.planner.who}</legend>
          <div className="grid grid-cols-2 gap-2">{WHO.map(w => <button type="button" key={w} aria-pressed={form.who === w} onClick={() => set("who", w)} className="chip justify-center">{d.planner.who_opts[w]}</button>)}</div></fieldset>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-3 sm:col-span-1"><label htmlFor="pd" className="label">{d.planner.when}</label><input id="pd" type="date" value={form.date} min={today} onChange={e => set("date", e.target.value)} className="input !px-3" /></div>
          <div><label htmlFor="ps" className="label">{d.planner.start}</label><input id="ps" type="time" value={form.start} onChange={e => set("start", e.target.value)} className="input !px-3" /></div>
          <div><label htmlFor="ph" className="label">{d.planner.hours}</label><select id="ph" value={form.hours} onChange={e => set("hours", Number(e.target.value))} className="input !px-3">{[2, 3, 4, 5, 6, 8, 10].map(h => <option key={h} value={h}>{h} h</option>)}</select></div>
        </div>
        <label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={form.carFree} onChange={e => set("carFree", e.target.checked)} className="size-5 accent-pink" />{d.planner.carFree}</label>
        <button className="btn-primary w-full" disabled={busy}>{busy ? <Loader2 className="size-5 animate-spin" /> : <Sparkles className="size-5" />}{busy ? d.common.loading : d.planner.go}</button>
        {err && <p role="alert" className="text-sm text-pink-ink">{err}</p>}
      </form>

      <div id="plan" className="min-h-[300px] scroll-mt-24" aria-live="polite">
        <AnimatePresence mode="wait">
          {!plan ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="rounded-xl3 p-8 text-plum" style={{ background: "linear-gradient(135deg,#FFAFCC55,#FFC4A855 55%,#FFE29A55)" }}>
              <p className="font-display font-extrabold text-2xl">{l === "ar" ? "مثال لخطة" : "What you'll get"}</p>
              <ol className="mt-4 space-y-3 text-plum/85">
                <li><b className="font-mono">16:00</b> · {l === "ar" ? "نشاط يناسب أعمار العائلة" : "An activity that suits your group"}</li>
                <li><b className="font-mono">18:30</b> · {l === "ar" ? "وقفة أكل بالقرب" : "A food stop close by"}</li>
                <li><b className="font-mono">20:00</b> · {l === "ar" ? "ختام الليلة مع بدائل إذا زحمة" : "An evening finale, with backups if it's busy"}</li>
              </ol>
            </motion.div>
          ) : (
            <motion.div key="plan" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><p className="eyebrow">{source === "ai" ? (l === "ar" ? "مقترح من الذكاء الاصطناعي" : "Planned by AI") : (l === "ar" ? "خطة تلقائية" : "Auto plan")}</p><h2 className="font-display font-extrabold text-3xl">{plan.title}</h2><p className="text-muted">{plan.summary}</p></div>
                <p className="rounded-2xl bg-plum text-cream px-4 py-2 font-display font-bold">{d.planner.total}: SAR {plan.totalSar}</p>
              </div>
              <ol className="relative space-y-4 before:absolute before:start-[27px] before:top-3 before:bottom-3 before:w-0.5 before:bg-sorbet">
                {plan.steps.map((s, i) => {
                  const it = index[s.itemId];
                  return (
                    <motion.li key={i} initial={{ opacity: 0, x: l === "ar" ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="relative flex gap-4">
                      <span className="relative z-[1] grid place-items-center size-14 shrink-0 rounded-2xl bg-pink text-white font-mono font-bold text-sm">{s.time}</span>
                      <div className="card flex-1 p-4 flex gap-4 min-w-0">
                        {it?.photo && <img src={it.photo} alt="" className="hidden sm:block size-20 rounded-xl object-cover" />}
                        <div className="min-w-0">
                          <p className="text-xs font-mono text-muted inline-flex items-center gap-1"><MapPin className="size-3" />{s.travel}</p>
                          {it ? <Link href={it.href} className="block font-display font-extrabold text-lg hover:text-pink-ink">{s.title}</Link> : <p className="font-display font-extrabold text-lg">{s.title}</p>}
                          <p className="text-sm text-muted">{s.why}</p>
                          <p className="text-sm font-semibold mt-1">{s.costSar ? `SAR ${s.costSar}` : d.card.free}</p>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
              {plan.alternatives.length > 0 && (
                <div className="card p-5"><h3 className="font-display font-extrabold text-xl mb-2">{d.planner.alt}</h3>
                  <ul className="space-y-1.5">{plan.alternatives.map(a => <li key={a.itemId}>{index[a.itemId] ? <Link className="font-semibold hover:text-pink-ink" href={index[a.itemId].href}>{a.title}</Link> : a.title} <span className="text-muted">· {a.why}</span></li>)}</ul></div>
              )}
              {plan.tips.length > 0 && <ul className="text-sm text-muted list-disc ps-5">{plan.tips.map(t => <li key={t}>{t}</li>)}</ul>}
              <button type="button" onClick={() => go()} className="btn-ghost"><RotateCcw className="size-4" />{d.planner.again}</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
