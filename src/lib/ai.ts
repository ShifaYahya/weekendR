import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod/v4";

/* Claude powers the planner, event extraction and copywriting.
   Without ANTHROPIC_API_KEY every feature falls back to simple built-in logic, so the site never breaks. */
export const MODEL = "claude-opus-5-5";
export const hasAI = !!process.env.ANTHROPIC_API_KEY;
const client = hasAI ? new Anthropic() : null;

async function structured<T extends z.ZodType>(schema: T, system: string, user: string, effort: "low" | "medium" = "low"): Promise<z.infer<T> | null> {
  if (!client) return null;
  try {
    const res = await client.messages.parse({
      model: MODEL,
      max_tokens: 8000,
      system,
      output_config: { effort, format: zodOutputFormat(schema) },
      messages: [{ role: "user", content: user }]
    });
    if (res.stop_reason === "refusal") return null;
    return (res.parsed_output as z.infer<T>) ?? null;
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) console.warn("[ai] rate limited");
    else if (err instanceof Anthropic.APIError) console.warn(`[ai] API error ${err.status}: ${err.message}`);
    else console.warn("[ai] failed", err);
    return null;
  }
}

/* ---------- Weekend Planner ---------- */
export const PlanSchema = z.object({
  title: z.string(),
  summary: z.string(),
  steps: z.array(z.object({
    time: z.string().describe("HH:MM, Riyadh time"),
    itemId: z.string().describe("id of a candidate event or place, or empty for travel/rest"),
    title: z.string(),
    why: z.string(),
    costSar: z.number(),
    travel: z.string().describe("how to get here from the previous stop, e.g. '12 min drive' or 'Blue Line 3 stops'")
  })),
  alternatives: z.array(z.object({ itemId: z.string(), title: z.string(), why: z.string() })),
  totalSar: z.number(),
  tips: z.array(z.string())
});
export type Plan = z.infer<typeof PlanSchema>;

export async function aiPlan(request: string, lang: "en" | "ar", candidates: unknown[]) {
  return structured(PlanSchema,
    `You plan outings in Riyadh, Saudi Arabia for a city guide. Use only the candidate events and places given (refer to them by id), their real prices and hours, and Riyadh geography. Keep within the stated budget, leave realistic travel time between areas, respect prayer-time closures where relevant, and add one food stop. Write in ${lang === "ar" ? "Arabic (Saudi-friendly, clear)" : "English"}. Keep each "why" to one sentence.`,
    `Request: ${request}\n\nCandidates (JSON):\n${JSON.stringify(candidates)}`, "medium");
}

/* ---------- Event extraction from a pasted post, flyer text or link ---------- */
export const ExtractSchema = z.object({
  titleEn: z.string(), titleAr: z.string(),
  summaryEn: z.string(), summaryAr: z.string(),
  descriptionEn: z.string(), descriptionAr: z.string(),
  venue: z.string(), area: z.string().describe("one of: diriyah, hittin, olaya, kafd, downtown, murabba, malaz, north, desert"),
  startDate: z.string().describe("YYYY-MM-DD"), startTime: z.string().describe("HH:MM or empty if unknown"),
  endDate: z.string(), endTime: z.string(),
  priceKind: z.enum(["free", "from", "tba"]), priceSar: z.number(),
  categories: z.array(z.string()).describe("from: family, kids, date-night, outdoor, food, culture, arts, music, comedy, sports, shopping, tech"),
  bookingUrl: z.string(), organizer: z.string(), confidence: z.number().describe("0 to 1")
});
export type Extracted = z.infer<typeof ExtractSchema>;

export async function aiExtract(text: string, today: string) {
  return structured(ExtractSchema,
    `You extract event listings for a Riyadh city guide from Instagram captions, flyers, ticket pages or messages. Today is ${today} (Riyadh). Resolve relative dates. Never invent facts: leave a field empty, use priceKind "tba", and lower confidence when the text does not say. Write natural Arabic and English.`,
    text.slice(0, 20000));
}

export function heuristicExtract(text: string, today: string): Extracted {
  const price = text.match(/(\d{2,5})\s*(?:SAR|SR|ريال|﷼)/i) || text.match(/(?:SAR|SR)\s*(\d{2,5})/i);
  const free = /\bfree\b|مجان/i.test(text);
  const date = text.match(/(20\d\d)-(\d\d)-(\d\d)/);
  const time = text.match(/\b([01]?\d|2[0-3])[:.](\d\d)\b/);
  const url = text.match(/https?:\/\/\S+/);
  const first = text.split(/\n/).map(s => s.trim()).find(Boolean) ?? "New event";
  return {
    titleEn: first.slice(0, 80), titleAr: first.slice(0, 80), summaryEn: text.slice(0, 140), summaryAr: text.slice(0, 140),
    descriptionEn: text.slice(0, 800), descriptionAr: text.slice(0, 800), venue: "", area: "north",
    startDate: date ? date[0] : today, startTime: time ? `${time[1].padStart(2, "0")}:${time[2]}` : "",
    endDate: date ? date[0] : today, endTime: "", priceKind: free ? "free" : price ? "from" : "tba", priceSar: price ? Number(price[1]) : 0,
    categories: [], bookingUrl: url ? url[0] : "", organizer: "", confidence: 0.2
  };
}

/* ---------- Copywriting: descriptions, captions, newsletter blurbs ---------- */
export const CopySchema = z.object({
  descriptionEn: z.string(), descriptionAr: z.string(),
  instagramEn: z.string(), instagramAr: z.string(),
  newsletterEn: z.string(), newsletterAr: z.string()
});
export type Copy = z.infer<typeof CopySchema>;

export async function aiCopy(facts: string) {
  return structured(CopySchema,
    "You write for a friendly Riyadh city guide. Plain, warm, specific; no hype words, no emoji walls (at most two emoji in captions). Instagram captions under 60 words with 3 relevant hashtags. Newsletter blurbs are 2 sentences. Use only the facts given.",
    facts);
}

export function heuristicCopy(title: string, when: string, where: string, price: string): Copy {
  return {
    descriptionEn: `${title} at ${where}, ${when}. ${price}.`, descriptionAr: `${title} في ${where}، ${when}. ${price}.`,
    instagramEn: `${title} 📍 ${where}\n🗓 ${when} · ${price}\n#Riyadh #WeekendRiyadh #RiyadhEvents`,
    instagramAr: `${title} 📍 ${where}\n🗓 ${when} · ${price}\n#الرياض #ويكند_الرياض #فعاليات_الرياض`,
    newsletterEn: `${title} is on at ${where}, ${when}. ${price}.`, newsletterAr: `${title} في ${where}، ${when}. ${price}.`
  };
}
