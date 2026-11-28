import type { Metadata } from "next";
import Link from "next/link";
import { getDict } from "@/lib/locale";
import { findEvents } from "@/lib/repo";
import { NewsletterForm } from "@/components/NewsletterForm";
import { priceShort, whenLabel } from "@/lib/format";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = { title: "The Thursday guide" };

export default async function Newsletter() {
  const { l, d } = await getDict();
  const picks = (await findEvents({ scope: "weekend" })).slice(0, 6);
  return (
    <div className="container pt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr] items-start">
      <div className="space-y-4 lg:sticky lg:top-24">
        <p className="eyebrow">{l === "ar" ? "كل خميس، 9 صباحًا" : "Every Thursday, 9am"}</p>
        <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight">{d.home.newsletter}</h1>
        <p className="text-lg text-muted max-w-md">{d.home.newsletterSub}</p>
        <NewsletterForm l={l} />
      </div>
      <div className="card p-6 shadow-soft">
        <p className="eyebrow mb-1">{l === "ar" ? "معاينة هذا الأسبوع" : "This week's preview"}</p>
        <h2 className="font-display font-extrabold text-2xl mb-4">{l === "ar" ? "ويكندك في الرياض" : "Your weekend in Riyadh"}</h2>
        <ul className="divide-y divide-line">
          {picks.map(e => (
            <li key={e.id} className="py-3 flex gap-4">
              <Photo photo={e.photo} alt="" cat={e.categories[0]} className="size-20 shrink-0 rounded-xl [&_figcaption]:hidden" />
              <div className="min-w-0"><Link href={`/events/${e.slug}`} className="font-display font-bold text-lg hover:text-pink-ink">{e.title[l]}</Link><p className="text-sm text-muted">{whenLabel(e, l, d)} · {priceShort(e.price, d)}</p><p className="text-sm line-clamp-2">{e.summary[l]}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
