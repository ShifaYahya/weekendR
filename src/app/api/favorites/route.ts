import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth";
import { hasDb, q } from "@/lib/db";
import { track } from "@/lib/repo";

const Body = z.object({ type: z.enum(["event", "place"]), id: z.string().max(120) });

export async function GET() {
  const u = await currentUser();
  if (!u || !hasDb) return NextResponse.json({ items: [] });
  const rows = await q<{ item_type: string; item_id: string }>(`select item_type, item_id from favorites where user_id = $1 order by created_at desc`, [u.id]);
  return NextResponse.json({ items: rows.map(r => ({ type: r.item_type, id: r.item_id })) });
}

async function change(req: Request, add: boolean) {
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success) return NextResponse.json({ ok: false }, { status: 400 });
  const u = await currentUser();
  if (!u || !hasDb) return NextResponse.json({ ok: true, synced: false }); // guests keep saves on their device
  if (add) {
    await q(`insert into favorites (user_id, item_type, item_id) values ($1,$2,$3) on conflict do nothing`, [u.id, b.data.type, b.data.id]);
    await track(b.data.type, b.data.id, "save", u.id);
  } else await q(`delete from favorites where user_id = $1 and item_type = $2 and item_id = $3`, [u.id, b.data.type, b.data.id]);
  return NextResponse.json({ ok: true, synced: true });
}
export const POST = (r: Request) => change(r, true);
export const DELETE = (r: Request) => change(r, false);
