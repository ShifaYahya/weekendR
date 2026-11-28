import { getEvent } from "@/lib/repo";
import { siteUrl } from "@/lib/format";

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s: string) => s.replace(/[\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const e = await getEvent((await params).slug);
  if (!e) return new Response("Not found", { status: 404 });
  const long = +new Date(e.endsAt) - +new Date(e.startsAt) > 36 * 3600_000;
  const start = long ? new Date(Math.max(Date.now(), +new Date(e.startsAt))) : new Date(e.startsAt);
  const end = long ? new Date(start.getTime() + 3 * 3600_000) : new Date(e.endsAt);
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Weekend Riyadh//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    `UID:${e.id}@weekend-riyadh`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(e.title.en)}`, `DESCRIPTION:${esc(`${e.summary.en}\n${siteUrl()}/events/${e.slug}`)}`, `LOCATION:${esc(e.venueName.en + ", Riyadh")}`,
    `GEO:${e.lat};${e.lng}`, `URL:${siteUrl()}/events/${e.slug}`,
    "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", `DESCRIPTION:${esc(e.title.en)}`, "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  return new Response(ics, { headers: { "content-type": "text/calendar; charset=utf-8", "content-disposition": `attachment; filename="${e.slug}.ics"` } });
}
