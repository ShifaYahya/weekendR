import { NextResponse } from "next/server";
import { z } from "zod";
import { hasDb, q } from "@/lib/db";

const Body = z.object({ email: z.string().email().max(200), lang: z.enum(["en", "ar"]).default("en"), categories: z.array(z.string()).max(12).default([]) });

export async function POST(req: Request) {
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success) return NextResponse.json({ ok: false, message: "Enter a valid email address." }, { status: 400 });
  if (!hasDb) return NextResponse.json({ ok: false, message: "Sign-ups open once the database is connected." }, { status: 503 });
  await q(`insert into subscribers (email, lang, categories) values ($1,$2,$3) on conflict (email) do update set lang = excluded.lang, categories = excluded.categories, unsubscribed = false`,
    [b.data.email.toLowerCase(), b.data.lang, b.data.categories]);
  return NextResponse.json({ ok: true });
}
