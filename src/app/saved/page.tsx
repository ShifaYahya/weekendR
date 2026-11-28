import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { allEvents, allPlaces } from "@/lib/repo";
import { currentUser } from "@/lib/auth";
import { SavedClient } from "@/components/SavedClient";
import { priceShort, whenLabel } from "@/lib/format";

export const metadata: Metadata = { title: "Saved" };

export default async function Saved() {
  const { l, d } = await getDict();
  const [events, places, user] = await Promise.all([allEvents(), allPlaces(), currentUser()]);
  const items = [
    ...events.map(e => ({ key: `event:${e.id}`, href: `/events/${e.slug}`, title: e.title[l], meta: whenLabel(e, l, d), price: priceShort(e.price, d), photo: e.photo?.url ?? null, ended: new Date(e.endsAt) < new Date() })),
    ...places.map(p => ({ key: `place:${p.id}`, href: `/places/${p.slug}`, title: p.name[l], meta: p.summary[l], price: priceShort(p.price, d), photo: p.photo?.url ?? null, ended: false }))
  ];
  return (
    <div className="container pt-10 max-w-4xl space-y-6">
      <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight">{d.saved.title}</h1>
      <SavedClient items={items} empty={d.saved.empty} signedIn={!!user} signinNote={d.saved.signin} ended={l === "ar" ? "انتهت" : "Ended"} />
    </div>
  );
}
