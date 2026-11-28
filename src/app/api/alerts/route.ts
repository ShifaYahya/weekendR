import { NextResponse } from "next/server";
import { z } from "zod";
import { currentUser } from "@/lib/auth";
import { hasDb, q } from "@/lib/db";
import { CATEGORIES } from "@/lib/data/taxonomy";

const Body = z.object({ categories: z.array(z.enum(CATEGORIES.map(c => c.slug) as [string, ...string[]])).max(12) });
export async function PUT(req: Request) {
  const u = await currentUser();
  if (!u) return NextResponse.json({ ok: false }, { status: 401 });
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success || !hasDb) return NextResponse.json({ ok: false }, { status: 400 });
  await q(`delete from alerts where user_id = $1`, [u.id]);
  for (const c of b.data.categories) await q(`insert into alerts (user_id, category) values ($1,$2)`, [u.id, c]);
  await q(`update users set prefs = jsonb_set(prefs, '{categories}', $2::jsonb) where id = $1`, [u.id, JSON.stringify(b.data.categories)]);
  return NextResponse.json({ ok: true });
}
