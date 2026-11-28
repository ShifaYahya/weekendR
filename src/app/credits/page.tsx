import type { Metadata } from "next";
import { getDict } from "@/lib/locale";
import { allPhotos } from "@/lib/data/photos";

export const metadata: Metadata = { title: "Photo credits and sources" };

export default async function Credits() {
  const { l } = await getDict();
  const list = Object.entries(allPhotos);
  return (
    <div className="container pt-10 max-w-3xl space-y-6">
      <h1 className="font-display font-extrabold text-4xl">{l === "ar" ? "حقوق الصور والمصادر" : "Photo credits & sources"}</h1>
      <p className="text-muted">{l === "ar" ? "كل الصور من ويكيميديا كومنز بتراخيص حرة. كل فعالية ومكان مربوط بمصدر معلوماته." : "Every photo comes from Wikimedia Commons under a free license. Every event and place links to the source of its facts."}</p>
      <ul className="divide-y divide-line card">
        {list.map(([k, p]) => <li key={k} className="p-4 text-sm"><a className="font-semibold underline" href={p.source} target="_blank" rel="noopener">{decodeURIComponent(p.source.split("File:")[1] ?? k).replace(/_/g, " ")}</a><span className="text-muted"> · {p.credit} · {p.license}</span></li>)}
      </ul>
    </div>
  );
}
