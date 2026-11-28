import { NextResponse } from "next/server";
import { runHourly } from "@/lib/jobs";

export const maxDuration = 60;
// Called hourly by the GitHub Actions workflow (Vercel's free plan allows daily crons only), for 24 h / 2 h reminders.
export async function GET(req: Request) {
  if (process.env.CRON_SECRET && req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json(await runHourly());
}
