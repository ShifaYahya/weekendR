import { NextResponse } from "next/server";
import { runDaily } from "@/lib/jobs";

export const maxDuration = 60;
// Vercel Cron calls this every morning at 06:00 Riyadh (03:00 UTC) with the CRON_SECRET bearer token.
export async function GET(req: Request) {
  if (process.env.CRON_SECRET && req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json(await runDaily());
}
