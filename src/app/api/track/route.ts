import { NextResponse } from "next/server";
import { z } from "zod";
import { track } from "@/lib/repo";
import { currentUser } from "@/lib/auth";

const Body = z.object({ type: z.enum(["event", "place"]), id: z.string().max(120), kind: z.enum(["view", "book", "share", "calendar", "directions", "save", "lead"]) });

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const u = await currentUser();
  await track(parsed.data.type, parsed.data.id, parsed.data.kind, u?.id).catch(() => {});
  return NextResponse.json({ ok: true });
}
