import { NextResponse } from "next/server";
import { z } from "zod";
import { requireRole } from "@/lib/auth";
import { aiCopy, hasAI, heuristicCopy } from "@/lib/ai";

const Body = z.object({ title: z.string().max(200), when: z.string().max(200), where: z.string().max(200), price: z.string().max(200), details: z.string().max(4000).default("") });
export async function POST(req: Request) {
  if (!(await requireRole(["venue", "admin"]))) return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  const f = b.data;
  const copy = (hasAI ? await aiCopy(`Title: ${f.title}\nWhen: ${f.when}\nWhere: ${f.where}\nPrice: ${f.price}\nDetails: ${f.details}`) : null) ?? heuristicCopy(f.title, f.when, f.where, f.price);
  return NextResponse.json({ copy, source: hasAI ? "ai" : "rules" });
}
