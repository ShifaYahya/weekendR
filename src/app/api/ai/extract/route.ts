import { NextResponse } from "next/server";
import { z } from "zod";
import { requireRole } from "@/lib/auth";
import { aiExtract, hasAI, heuristicExtract } from "@/lib/ai";
import { findDuplicates } from "@/lib/repo";
import { isoDate } from "@/lib/time";

const Body = z.object({ text: z.string().max(20000).default(""), url: z.string().url().max(500).optional().or(z.literal("")) });

/** Fetch a public page and keep its readable text and Open Graph tags (titles, images, dates often live there). */
async function readPage(url: string) {
  const u = new URL(url);
  if (!/^https?:$/.test(u.protocol) || /^(localhost|127\.|10\.|192\.168\.|169\.254\.|\[)/.test(u.hostname)) throw new Error("bad url");
  const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0 (compatible; CityGuideBot/1.0)" }, signal: AbortSignal.timeout(8000), redirect: "follow" });
  const html = (await r.text()).slice(0, 400_000);
  const meta = [...html.matchAll(/<meta[^>]+(?:property|name)="(og:[^"]+|description|twitter:[^"]+)"[^>]+content="([^"]*)"/gi)].map(m => `${m[1]}: ${m[2]}`).join("\n");
  const ld = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).join("\n").slice(0, 6000);
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").slice(0, 12000);
  const image = html.match(/property="og:image"[^>]+content="([^"]+)"/i)?.[1] ?? null;
  return { content: `URL: ${url}\n${meta}\n${ld}\n${text}`, image };
}

export async function POST(req: Request) {
  if (!(await requireRole(["venue", "admin"]))) return NextResponse.json({ error: "Sign in as a venue to use this." }, { status: 401 });
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success || (!b.data.text && !b.data.url)) return NextResponse.json({ error: "Paste some text or a link." }, { status: 400 });
  let input = b.data.text, image: string | null = null;
  if (b.data.url) { try { const p = await readPage(b.data.url); input = `${p.content}\n\n${b.data.text}`; image = p.image; } catch { return NextResponse.json({ error: "We couldn't open that link. Paste the text instead." }, { status: 422 }); } }
  const today = isoDate(new Date());
  const ai = hasAI ? await aiExtract(input, today) : null;
  const draft = ai ?? heuristicExtract(input, today);
  if (b.data.url && !draft.bookingUrl) draft.bookingUrl = b.data.url;
  const dups = await findDuplicates({ id: "new", title: { en: draft.titleEn, ar: draft.titleAr }, venueName: { en: draft.venue, ar: draft.venue }, startsAt: `${draft.startDate}T00:00:00+03:00` });
  return NextResponse.json({ draft, image, duplicates: dups, source: ai ? "ai" : "rules" });
}
