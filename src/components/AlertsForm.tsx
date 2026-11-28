"use client";
import { useState } from "react";
export function AlertsForm({ cats, initial, saveLabel }: { cats: { slug: string; name: string }[]; initial: string[]; saveLabel: string }) {
  const [on, setOn] = useState<string[]>(initial); const [ok, setOk] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">{cats.map(c => <button type="button" key={c.slug} aria-pressed={on.includes(c.slug)} onClick={() => { setOk(false); setOn(x => x.includes(c.slug) ? x.filter(y => y !== c.slug) : [...x, c.slug]); }} className="chip">{c.name}</button>)}</div>
      <button type="button" className="btn-plum btn-sm" onClick={async () => { const r = await fetch("/api/alerts", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ categories: on }) }); setOk(r.ok); }}>{ok ? "✓" : saveLabel}</button>
    </div>
  );
}
