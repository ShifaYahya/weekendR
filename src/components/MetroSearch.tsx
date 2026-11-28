"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export function MetroSearch({ stations, placeholder, colors }: { stations: { slug: string; name: string; lines: string[] }[]; placeholder: string; colors: Record<string, string> }) {
  const [q, setQ] = useState("");
  const hits = useMemo(() => (q.trim() ? stations.filter(s => s.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6) : []), [q, stations]);
  return (
    <div className="relative">
      <label htmlFor="ms" className="sr-only">{placeholder}</label>
      <div className="flex items-center gap-2 rounded-full border border-line bg-surface ps-4 pe-2 h-12 focus-within:border-pink">
        <Search className="size-5 text-muted" aria-hidden />
        <input id="ms" value={q} onChange={e => setQ(e.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent outline-none" autoComplete="off" role="combobox" aria-expanded={hits.length > 0} aria-controls="ms-list" />
      </div>
      {hits.length > 0 && (
        <ul id="ms-list" role="listbox" className="absolute z-20 mt-2 w-full card shadow-lift p-1.5">
          {hits.map(s => (
            <li key={s.slug} role="option" aria-selected={false}>
              <Link href={`/metro/${s.slug}`} className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-sunk">
                <span className="font-semibold">{s.name}</span>
                <span className="flex gap-1">{s.lines.map(id => <i key={id} className="h-1.5 w-5 rounded-full" style={{ background: colors[id] }} />)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
