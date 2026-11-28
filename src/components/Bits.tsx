import Link from "next/link";
import * as Icons from "lucide-react";
import type { Dict } from "@/lib/i18n";
import type { Category, Locale } from "@/lib/types";
import type { Scope } from "@/lib/time";
import { fmtDay } from "@/lib/time";

export function SectionHead({ title, eyebrow, href, more }: { title: string; eyebrow?: string; href?: string; more?: string }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-5">
      <div>{eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}<h2 className="section-title">{title}</h2></div>
      {href && <Link href={href} className="shrink-0 text-sm font-bold text-pink-ink hover:underline underline-offset-4">{more} →</Link>}
    </div>
  );
}

export function ScopeLinks({ d, active, base = "/explore", extra = "" }: { d: Dict; active?: Scope; base?: string; extra?: string }) {
  const scopes: Scope[] = ["now", "today", "tomorrow", "week", "weekend", "all"];
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label={d.filters.when}>
      {scopes.map(s => <Link key={s} href={`${base}?when=${s}${extra}`} data-on={active === s} className="chip">{d.scope[s]}</Link>)}
    </div>
  );
}

export function DayStrip({ days, l, d, activeDate }: { days: { date: Date; count: number }[]; l: Locale; d: Dict; activeDate?: string }) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label={d.home.dayStrip}>
      {days.map((x, i) => {
        const iso = new Date(x.date.getTime() + 3 * 3600_000).toISOString().slice(0, 10);
        const on = activeDate ? activeDate === iso : false;
        return (
          <Link key={iso} href={`/explore?when=date&date=${iso}`} data-on={on}
            className="group min-w-[88px] flex-1 rounded-2xl border border-line bg-surface px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-pink/50 data-[on=true]:bg-plum data-[on=true]:text-cream data-[on=true]:border-plum">
            <span className="block font-display font-extrabold text-[15px] leading-tight">{i === 0 ? d.common.today : i === 1 ? d.common.tomorrow : fmtDay(x.date, l, { weekday: "short" })}</span>
            <span className="block font-mono text-[11px] opacity-70">{fmtDay(x.date, l, { day: "numeric", month: "short" })}</span>
            <span className="block text-xs font-semibold mt-1 text-pink-ink group-data-[on=true]:text-sorbet">{d.home.thingsOn(x.count)}</span>
          </Link>
        );
      })}
    </div>
  );
}

const TINT: Record<string, string> = { peach: "bg-peach", mango: "bg-mango/80", sorbet: "bg-sorbet", mint: "bg-mint/60", lilac: "bg-lilac", sky: "bg-sky" };
export function CategoryTile({ c, l, count }: { c: Category; l: Locale; count?: number }) {
  const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[c.icon] ?? Icons.Sparkles;
  return (
    <Link href={`/explore?cat=${c.slug}`} className={`group relative overflow-hidden rounded-xl2 p-4 h-28 flex flex-col justify-between text-plum transition hover:-translate-y-1 hover:shadow-lift ${TINT[c.tint] ?? "bg-peach"}`}>
      <Icon className="size-6 transition group-hover:rotate-[-8deg] group-hover:scale-110" />
      <span><span className="block font-display font-extrabold text-lg leading-tight">{c.name[l]}</span>{count !== undefined && <span className="text-xs font-semibold opacity-70">{count}</span>}</span>
      <span aria-hidden className="absolute -end-6 -bottom-6 size-20 rounded-full bg-white/30 transition group-hover:scale-125" />
    </Link>
  );
}

export function Empty({ title, body, action }: { title: string; body?: string; action?: React.ReactNode }) {
  return (
    <div className="card p-8 text-center grid place-items-center gap-2">
      <p className="font-display font-extrabold text-xl">{title}</p>
      {body && <p className="text-muted max-w-md">{body}</p>}
      {action}
    </div>
  );
}
