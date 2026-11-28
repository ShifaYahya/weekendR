// Riyadh is UTC+3 all year (no daylight saving), which keeps date math simple and exact.
export const TZ_OFFSET_H = 3;
const H = 3600_000;

export type Scope = "now" | "today" | "tomorrow" | "week" | "weekend" | "date" | "all";

/** Wall-clock parts in Riyadh for a given instant. */
export function riyadhParts(d: Date = new Date()) {
  const r = new Date(d.getTime() + TZ_OFFSET_H * H);
  return { y: r.getUTCFullYear(), m: r.getUTCMonth(), d: r.getUTCDate(), dow: r.getUTCDay(), h: r.getUTCHours(), min: r.getUTCMinutes() };
}

/** Instant of Riyadh midnight for the day containing `d`, shifted by `addDays`. */
export function riyadhMidnight(d: Date = new Date(), addDays = 0) {
  const p = riyadhParts(d);
  return new Date(Date.UTC(p.y, p.m, p.d + addDays) - TZ_OFFSET_H * H);
}

export function isoDate(d: Date) {
  const p = riyadhParts(d);
  return `${p.y}-${String(p.m + 1).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;
}

export function fromIsoDate(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) - TZ_OFFSET_H * H);
}

/** [start, end) window for a scope. The Saudi weekend is Friday and Saturday. */
export function scopeRange(scope: Scope, now = new Date(), date?: string): [Date, Date] {
  const today = riyadhMidnight(now);
  switch (scope) {
    case "now": return [now, new Date(now.getTime() + 1)];
    case "today": return [now, riyadhMidnight(now, 1)];
    case "tomorrow": return [riyadhMidnight(now, 1), riyadhMidnight(now, 2)];
    case "week": return [now, riyadhMidnight(now, 7)];
    case "weekend": {
      const dow = riyadhParts(now).dow; // 5 = Fri, 6 = Sat
      if (dow === 5 || dow === 6) return [now, riyadhMidnight(now, dow === 5 ? 2 : 1)];
      const toFri = (5 - dow + 7) % 7;
      return [new Date(today.getTime() + toFri * 24 * H), new Date(today.getTime() + (toFri + 2) * 24 * H)];
    }
    case "date": {
      const start = date ? fromIsoDate(date) : today;
      return [start, new Date(start.getTime() + 24 * H)];
    }
    default: return [now, new Date(now.getTime() + 365 * 24 * H)];
  }
}

const hm = (s: string) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

/** Is an event with optional daily hours running at instant t? */
export function isLive(e: { startsAt: string; endsAt: string; dailyHours?: { open: string; close: string } | null }, t = new Date()) {
  const s = new Date(e.startsAt), en = new Date(e.endsAt);
  if (t < s || t >= en) return false;
  if (!e.dailyHours) return true;
  const p = riyadhParts(t); const cur = p.h * 60 + p.min;
  const o = hm(e.dailyHours.open), c = hm(e.dailyHours.close === "00:00" ? "24:00" : e.dailyHours.close);
  return c > o ? cur >= o && cur < c : cur >= o || cur < c;
}

/** Does an event overlap a window? Multi-day runs count on every day they run. */
export function overlaps(e: { startsAt: string; endsAt: string }, [a, b]: [Date, Date]) {
  return new Date(e.startsAt) < b && new Date(e.endsAt) > a;
}

export function placeOpenAt(hours: { days: number[]; open: string; close: string }[] | null | undefined, t = new Date()) {
  if (!hours?.length) return null;
  const p = riyadhParts(t); const cur = p.h * 60 + p.min;
  return hours.some(r => {
    const o = hm(r.open), c = hm(r.close === "00:00" ? "24:00" : r.close);
    if (c > o) return r.days.includes(p.dow) && cur >= o && cur < c;
    const prev = (p.dow + 6) % 7;
    return (r.days.includes(p.dow) && cur >= o) || (r.days.includes(prev) && cur < c);
  });
}

export function fmtTime(iso: string | Date, locale: "en" | "ar") {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-nu-latn-ca-gregory" : "en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Riyadh" }).format(new Date(iso));
}
export function fmtDay(iso: string | Date, locale: "en" | "ar", opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" }) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-nu-latn-ca-gregory" : "en-GB", { ...opts, timeZone: "Asia/Riyadh" }).format(new Date(iso));
}
