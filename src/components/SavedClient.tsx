"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";
import { readSaved, SaveButton, type SavedRef } from "./SaveButton";

type Item = { key: string; href: string; title: string; meta: string; price: string; photo: string | null; ended: boolean };

export function SavedClient({ items, empty, signedIn, signinNote, ended }: { items: Item[]; empty: string; signedIn: boolean; signinNote: string; ended: string }) {
  const [refs, setRefs] = useState<SavedRef[] | null>(null);
  useEffect(() => {
    const sync = () => setRefs(readSaved());
    sync(); window.addEventListener("wr-saved", sync);
    if (signedIn) fetch("/api/favorites").then(r => r.json()).then((j: { items: SavedRef[] }) => {
      const local = readSaved(); const merged = [...local, ...j.items.filter(x => !local.some(y => y.type === x.type && y.id === x.id))];
      try { localStorage.setItem("wr_saved", JSON.stringify(merged)); } catch {}
      setRefs(merged);
      local.filter(x => !j.items.some(y => y.type === x.type && y.id === x.id)).forEach(x => fetch("/api/favorites", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) }));
    }).catch(() => {});
    return () => window.removeEventListener("wr-saved", sync);
  }, [signedIn]);
  if (refs === null) return <div className="h-40 rounded-xl2 bg-sunk animate-pulse" />;
  const list = refs.map(r => items.find(i => i.key === `${r.type}:${r.id}`)).filter(Boolean) as Item[];
  return (
    <div className="space-y-4">
      {!signedIn && <p className="rounded-2xl bg-sunk p-4 text-sm"><Link href="/login?next=/saved" className="font-bold text-pink-ink">{signinNote}</Link></p>}
      {list.length === 0 ? <p className="card p-8 text-center text-muted">{empty}</p> : (
        <ul className="grid gap-3">
          {list.map(i => { const [type, id] = i.key.split(":") as ["event" | "place", string]; return (
            <li key={i.key} className={`card p-3 flex items-center gap-4 ${i.ended ? "opacity-60" : ""}`}>
              {i.photo ? <img src={i.photo} alt="" className="size-20 rounded-xl object-cover" /> : <span className="size-20 rounded-xl" style={{ background: "linear-gradient(#FFC4A8,#FFAFCC)" }} />}
              <Link href={i.href} className="min-w-0 flex-1"><p className="font-display font-extrabold text-lg truncate">{i.title}</p><p className="text-sm text-muted truncate">{i.ended ? ended : i.meta}</p><p className="text-sm font-semibold">{i.price}</p></Link>
              <SaveButton type={type} id={id} label="Save" savedLabel="Saved" />
            </li>); })}
        </ul>
      )}
    </div>
  );
}
