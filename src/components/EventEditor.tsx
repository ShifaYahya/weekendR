"use client";
import { useActionState, useRef, useState } from "react";
import { AlertTriangle, Link2, Loader2, Sparkles, Wand2 } from "lucide-react";
import { saveEventAction, type FormState } from "@/app/business/actions";
import type { EventItem } from "@/lib/types";

type Opt = { slug: string; name: string };
type Draft = Partial<Record<string, string | number | string[]>>;

const toParts = (iso?: string) => (iso ? { date: iso.slice(0, 10), time: iso.slice(11, 16) } : { date: "", time: "" });

export function EventEditor({ areas, cats, initial, ar }: { areas: Opt[]; cats: Opt[]; initial?: EventItem | null; ar: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveEventAction, {});
  const formRef = useRef<HTMLFormElement>(null);
  const [paste, setPaste] = useState(""); const [url, setUrl] = useState("");
  const [busy, setBusy] = useState<"" | "extract" | "copy">(""); const [note, setNote] = useState("");
  const [dups, setDups] = useState<{ slug: string; title: string; score: number }[]>([]);
  const [chosen, setChosen] = useState<string[]>(initial?.categories ?? []);
  const [copy, setCopy] = useState<Record<string, string> | null>(null);
  const s = toParts(initial?.startsAt), e = toParts(initial?.endsAt);
  const T = ar ? { paste: "الصق منشور إنستغرام أو نص الفلاير أو رابط الفعالية", go: "استخرج التفاصيل", link: "أو رابط الصفحة", filled: "عبّينا النموذج، راجعه قبل الإرسال.", dup: "يمكن هذي الفعالية موجودة:", save: "أرسل للمراجعة", copy: "اكتب الوصف والكابشن", en: "بالإنجليزي", arL: "بالعربي" }
    : { paste: "Paste an Instagram post, flyer text or event details", go: "Extract details", link: "or a page link", filled: "We filled the form. Check it before you submit.", dup: "This may already be listed:", save: "Submit for review", copy: "Write description & captions", en: "English", arL: "Arabic" };

  const setField = (name: string, value: string | number) => { const el = formRef.current?.elements.namedItem(name) as HTMLInputElement | null; if (el) el.value = String(value ?? ""); };

  async function extract() {
    setBusy("extract"); setNote(""); setDups([]);
    const r = await fetch("/api/ai/extract", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: paste, url }) });
    const j = await r.json().catch(() => ({})); setBusy("");
    if (!r.ok) { setNote(j.error ?? "Error"); return; }
    const d: Draft = j.draft;
    const map: Record<string, string> = { titleEn: "titleEn", titleAr: "titleAr", summaryEn: "summaryEn", summaryAr: "summaryAr", descriptionEn: "descriptionEn", descriptionAr: "descriptionAr", venue: "venueEn", startDate: "startDate", startTime: "startTime", endDate: "endDate", endTime: "endTime", priceKind: "priceKind", priceSar: "priceSar", bookingUrl: "booking", organizer: "organizer", area: "area" };
    Object.entries(map).forEach(([k, n]) => d[k] !== undefined && setField(n, d[k] as string));
    if (j.image) setField("photoUrl", j.image);
    setChosen(((d.categories as string[]) ?? []).filter(c => cats.some(x => x.slug === c)));
    setDups(j.duplicates ?? []);
    setNote(`${T.filled}${j.source === "rules" ? (ar ? " (بدون ذكاء اصطناعي: راجع كل الحقول)" : " (AI is off, so check every field)") : ""}`);
  }
  async function writeCopy() {
    const f = new FormData(formRef.current!); setBusy("copy");
    const r = await fetch("/api/ai/copy", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: f.get("titleEn"), when: `${f.get("startDate")} ${f.get("startTime")}`, where: f.get("venueEn"), price: f.get("priceKind") === "from" ? `From SAR ${f.get("priceSar")}` : String(f.get("priceKind")), details: f.get("summaryEn") }) });
    const j = await r.json().catch(() => ({})); setBusy("");
    if (r.ok) { setCopy(j.copy); setField("descriptionEn", j.copy.descriptionEn); setField("descriptionAr", j.copy.descriptionAr); }
  }

  return (
    <div className="space-y-6">
      {!initial && (
        <section className="rounded-xl3 p-5 md:p-6 space-y-3" style={{ background: "linear-gradient(135deg,#FFAFCC44,#FFC4A844,#FFE29A44)" }}>
          <label htmlFor="paste" className="font-display font-extrabold text-xl flex items-center gap-2"><Wand2 className="size-5 text-pink-ink" />{T.paste}</label>
          <textarea id="paste" rows={5} value={paste} onChange={x => setPaste(x.target.value)} className="input !h-auto py-3" placeholder={ar ? "مثال: ليلة جاز في مطل البجيري، الخميس 8 مساءً، الدخول مجاني…" : "e.g. Jazz night at Bujairi Terrace this Thursday 8pm, free entry…"} />
          <div className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="url" className="sr-only">{T.link}</label>
            <div className="flex-1 flex items-center gap-2 input"><Link2 className="size-4 text-muted" /><input id="url" value={url} onChange={x => setUrl(x.target.value)} placeholder={T.link} className="flex-1 bg-transparent outline-none" /></div>
            <button type="button" onClick={extract} disabled={busy !== "" || (!paste && !url)} className="btn-primary">{busy === "extract" ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}{T.go}</button>
          </div>
          {note && <p className="text-sm font-semibold" role="status">{note}</p>}
          {dups.length > 0 && <div className="rounded-2xl bg-mango/25 p-3 text-sm"><p className="font-bold inline-flex items-center gap-1.5"><AlertTriangle className="size-4" />{T.dup}</p><ul className="mt-1">{dups.map(x => <li key={x.slug}><a className="underline" href={`/events/${x.slug}`} target="_blank">{x.title}</a> ({Math.round(x.score * 100)}%)</li>)}</ul></div>}
        </section>
      )}

      <form ref={formRef} action={action} className="card p-5 md:p-6 space-y-5">
        {initial && <input type="hidden" name="id" value={initial.id} />}
        <Pair a={<F n="titleEn" l={`Title · ${T.en}`} req dv={initial?.title.en} />} b={<F n="titleAr" l={`العنوان · ${T.arL}`} dir="rtl" dv={initial?.title.ar} />} />
        <Pair a={<F n="summaryEn" l={`Short summary · ${T.en}`} req dv={initial?.summary.en} />} b={<F n="summaryAr" l={`ملخص · ${T.arL}`} dir="rtl" dv={initial?.summary.ar} />} />
        <Pair a={<A n="descriptionEn" l={`Description · ${T.en}`} dv={initial?.description.en} />} b={<A n="descriptionAr" l={`الوصف · ${T.arL}`} dir="rtl" dv={initial?.description.ar} />} />
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={writeCopy} disabled={busy !== ""} className="btn-ghost btn-sm">{busy === "copy" ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}{T.copy}</button>
          {copy && <details className="text-sm"><summary className="cursor-pointer font-semibold">Instagram · Newsletter</summary><div className="mt-2 grid gap-2 md:grid-cols-2">{["instagramEn", "instagramAr", "newsletterEn", "newsletterAr"].map(k => <textarea key={k} readOnly rows={4} value={copy[k]} className="input !h-auto py-2 text-sm" dir={k.endsWith("Ar") ? "rtl" : "ltr"} />)}</div></details>}
        </div>
        <Pair a={<F n="venueEn" l={ar ? "المكان (إنجليزي)" : "Venue"} req dv={initial?.venueName.en} />} b={
          <div><label htmlFor="area" className="label">{ar ? "الحي" : "Area"}</label><select id="area" name="area" defaultValue={initial?.area ?? "north"} className="input">{areas.map(a => <option key={a.slug} value={a.slug}>{a.name}</option>)}</select></div>} />
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
          <F n="startDate" l={ar ? "تاريخ البداية" : "Start date"} type="date" req dv={s.date} /><F n="startTime" l={ar ? "الوقت (اختياري)" : "Time (optional)"} type="time" dv={initial?.timeTBA ? "" : s.time} />
          <F n="endDate" l={ar ? "تاريخ النهاية" : "End date"} type="date" req dv={e.date} /><F n="endTime" l={ar ? "وقت النهاية" : "End time"} type="time" dv={e.time} />
        </div>
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
          <div><label htmlFor="priceKind" className="label">{ar ? "السعر" : "Price"}</label><select id="priceKind" name="priceKind" defaultValue={initial?.price.kind ?? "tba"} className="input"><option value="free">{ar ? "مجاني" : "Free"}</option><option value="from">{ar ? "يبدأ من" : "From"}</option><option value="tba">{ar ? "لاحقًا" : "TBA"}</option></select></div>
          <F n="priceSar" l="SAR" type="number" dv={initial?.price.kind === "from" ? String(initial.price.amount) : "0"} />
          <div className="col-span-2"><F n="booking" l={ar ? "رابط الحجز" : "Booking link"} type="url" dv={initial?.booking ?? ""} /></div>
        </div>
        <fieldset><legend className="label">{ar ? "التصنيفات (حتى 5)" : "Categories (up to 5)"}</legend>
          <div className="flex flex-wrap gap-2">{cats.map(c => (
            <label key={c.slug} className="chip cursor-pointer has-[:checked]:bg-plum has-[:checked]:text-cream">
              <input type="checkbox" name="categories" value={c.slug} checked={chosen.includes(c.slug)} onChange={x => setChosen(v => x.target.checked ? [...v, c.slug].slice(0, 5) : v.filter(y => y !== c.slug))} className="sr-only" />{c.name}
            </label>))}</div></fieldset>
        <Pair a={<F n="photoUrl" l={ar ? "رابط صورة (تملك حقها)" : "Photo URL (you own the rights)"} type="url" dv={initial?.photo?.url ?? ""} />} b={<F n="photoCredit" l={ar ? "حقوق الصورة" : "Photo credit"} dv={initial?.photo?.credit ?? ""} />} />
        <Pair a={<F n="organizer" l={ar ? "المنظم" : "Organizer"} dv={initial?.organizer ?? ""} />} b={<div className="grid grid-cols-2 gap-2"><F n="lat" l="Lat" type="number" step="any" dv={String(initial?.lat ?? 24.7136)} /><F n="lng" l="Lng" type="number" step="any" dv={String(initial?.lng ?? 46.6753)} /></div>} />
        {state.error && <p role="alert" className="rounded-xl bg-pink/10 p-3 text-sm text-pink-ink">{state.error}</p>}
        <button className="btn-primary" disabled={pending}>{pending ? <Loader2 className="size-4 animate-spin" /> : null}{T.save}</button>
      </form>
    </div>
  );
}

function Pair({ a, b }: { a: React.ReactNode; b: React.ReactNode }) { return <div className="grid gap-3 md:grid-cols-2">{a}{b}</div>; }
function F({ n, l, type = "text", req, dv, dir, step }: { n: string; l: string; type?: string; req?: boolean; dv?: string; dir?: string; step?: string }) {
  return <div><label htmlFor={n} className="label">{l}{req && <span className="text-pink-ink"> *</span>}</label><input id={n} name={n} type={type} required={req} defaultValue={dv} dir={dir} step={step} className="input" /></div>;
}
function A({ n, l, dv, dir }: { n: string; l: string; dv?: string; dir?: string }) {
  return <div><label htmlFor={n} className="label">{l}</label><textarea id={n} name={n} rows={5} defaultValue={dv} dir={dir} className="input !h-auto py-3" /></div>;
}
