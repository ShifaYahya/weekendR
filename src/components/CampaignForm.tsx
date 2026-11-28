"use client";
import { useActionState } from "react";
import { requestCampaignAction, type FormState } from "@/app/business/actions";

export function CampaignForm({ items, ar }: { items: { id: string; type: string; title: string }[]; ar: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(requestCampaignAction, {});
  if (!items.length) return <p className="text-sm text-muted">{ar ? "تقدر تروّج بعد نشر أول إدراج." : "You can promote once a listing is published."}</p>;
  if (state.ok) return <p className="rounded-2xl bg-mint/15 p-3 font-semibold text-ok">{ar ? "وصل طلبك. بنراجعه ونرد عليك." : "Request sent. We'll review it and get back to you."}</p>;
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-2">
      <input type="hidden" name="itemType" value="event" />
      <div className="sm:col-span-2"><label htmlFor="c-item" className="label">{ar ? "الإدراج" : "Listing"}</label><select id="c-item" name="itemId" className="input">{items.map(i => <option key={i.id} value={i.id}>{i.title}</option>)}</select></div>
      <div><label htmlFor="c-pl" className="label">{ar ? "مكان الظهور" : "Placement"}</label><select id="c-pl" name="placement" className="input"><option value="home_picks">{ar ? "اختيارات الرئيسية" : "Homepage picks"}</option><option value="explore_top">{ar ? "أعلى الاستكشاف" : "Top of Explore"}</option><option value="newsletter">{ar ? "نشرة الخميس" : "Thursday newsletter"}</option></select></div>
      <div><label htmlFor="c-b" className="label">{ar ? "الميزانية (ريال)" : "Budget (SAR)"}</label><input id="c-b" name="budget" type="number" min={100} defaultValue={500} className="input" /></div>
      <div><label htmlFor="c-s" className="label">{ar ? "من" : "From"}</label><input id="c-s" name="startsOn" type="date" min={today} defaultValue={today} className="input" /></div>
      <div><label htmlFor="c-e" className="label">{ar ? "إلى" : "To"}</label><input id="c-e" name="endsOn" type="date" min={today} defaultValue={today} className="input" /></div>
      {state.error && <p role="alert" className="sm:col-span-2 text-sm text-pink-ink">{state.error}</p>}
      <button className="btn-plum sm:col-span-2" disabled={pending}>{ar ? "اطلب الترويج" : "Request promotion"}</button>
    </form>
  );
}
