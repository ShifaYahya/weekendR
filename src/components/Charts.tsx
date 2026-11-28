/** Small, dependency-free charts drawn to one scale. Colors come from theme tokens. */
export function AreaSpark({ series, label }: { series: { day: string; views: number; clicks: number }[]; label: string }) {
  const W = 600, H = 140, P = 24;
  const max = Math.max(4, ...series.map(s => s.views));
  const x = (i: number) => P + (i / Math.max(1, series.length - 1)) * (W - 2 * P);
  const y = (v: number) => H - P - (v / max) * (H - 2 * P);
  const line = series.map((s, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(s.views).toFixed(1)}`).join(" ");
  const clicks = series.map((s, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(s.clicks).toFixed(1)}`).join(" ");
  const last = series[series.length - 1];
  return (
    <figure className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[420px] h-auto" role="img" aria-label={label}>
        {[0, 0.5, 1].map(t => <g key={t}><line x1={P} x2={W - P} y1={y(max * t)} y2={y(max * t)} stroke="rgb(var(--line))" /><text x={P - 6} y={y(max * t) + 4} textAnchor="end" fontSize="10" fill="rgb(var(--muted))">{Math.round(max * t)}</text></g>)}
        <path d={`${line} L${x(series.length - 1)},${H - P} L${x(0)},${H - P} Z`} fill="rgb(var(--pink) / 0.12)" />
        <path d={line} fill="none" stroke="rgb(var(--pink))" strokeWidth="2.5" strokeLinejoin="round" />
        <path d={clicks} fill="none" stroke="rgb(var(--grape))" strokeWidth="2" strokeDasharray="4 4" />
        {last && <circle cx={x(series.length - 1)} cy={y(last.views)} r="4.5" fill="rgb(var(--pink))" />}
        <text x={P} y={H - 6} fontSize="10" fill="rgb(var(--muted))">{series[0]?.day}</text>
        <text x={W - P} y={H - 6} fontSize="10" textAnchor="end" fill="rgb(var(--muted))">{last?.day}</text>
      </svg>
      <figcaption className="flex gap-4 text-xs text-muted mt-1"><span className="inline-flex items-center gap-1.5"><i className="h-0.5 w-4 bg-pink" />Views</span><span className="inline-flex items-center gap-1.5"><i className="h-0.5 w-4 border-t-2 border-dashed border-grape" />Clicks</span></figcaption>
    </figure>
  );
}

export function Stat({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return <div className="card p-4"><p className="text-xs font-mono uppercase tracking-wider text-muted">{label}</p><p className="font-display font-extrabold text-3xl tabular mt-1">{value}</p>{sub && <p className="text-xs text-muted">{sub}</p>}</div>;
}

export function StatusPill({ s }: { s?: string }) {
  const map: Record<string, string> = { published: "bg-mint/20 text-ok", pending: "bg-mango/30 text-plum", rejected: "bg-pink/15 text-pink-ink", archived: "bg-sunk text-muted", approved: "bg-mint/20 text-ok", draft: "bg-sunk text-muted", sent: "bg-mint/20 text-ok", queued: "bg-mango/30 text-plum", failed: "bg-pink/15 text-pink-ink" };
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${map[s ?? "pending"] ?? "bg-sunk"}`}>{s ?? "pending"}</span>;
}
