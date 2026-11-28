import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth";
import { hasDb, q } from "@/lib/db";
import { getEvent } from "@/lib/repo";
import { EVENTS } from "@/lib/data/events";

const Body = z.object({ eventId: z.string().max(120) });

export async function POST(req: Request) {
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success) return NextResponse.json({ ok: false }, { status: 400 });
  const u = await currentUser();
  if (!u) return NextResponse.json({ ok: false }, { status: 401 });
  if (!hasDb) return NextResponse.json({ ok: false }, { status: 503 });
  const slug = EVENTS.find(e => e.id === b.data.eventId)?.slug;
  const rows = await q<{ slug: string }>(`select slug from events where id = $1`, [b.data.eventId]);
  const e = await getEvent(rows[0]?.slug ?? slug ?? "");
  if (!e) return NextResponse.json({ ok: false }, { status: 404 });
  // for multi-day runs, remind before the next evening instead of the season opening
  const start = Math.max(+new Date(e.startsAt), Date.now() + 3 * 3600_000);
  for (const [kind, h] of [["24h", 24], ["2h", 2]] as const) {
    const at = new Date(start - h * 3600_000);
    if (at.getTime() > Date.now()) await q(`insert into reminders (user_id, event_id, remind_at, kind) values ($1,$2,$3,$4) on conflict do nothing`, [u.id, e.id, at.toISOString(), kind]);
  }
  return NextResponse.json({ ok: true });
}
