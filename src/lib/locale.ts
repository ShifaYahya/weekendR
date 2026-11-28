import { cookies, headers } from "next/headers";
import { DICTS } from "./i18n";
import type { Locale } from "./types";

export async function getLocale(): Promise<Locale> {
  const c = (await cookies()).get("lang")?.value;
  if (c === "ar" || c === "en") return c;
  const al = (await headers()).get("accept-language") || "";
  return al.toLowerCase().startsWith("ar") ? "ar" : "en";
}

export async function getDict() {
  const l = await getLocale();
  return { l, d: DICTS[l], dir: l === "ar" ? ("rtl" as const) : ("ltr" as const) };
}
