"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Locale } from "@/lib/types";

export function LangToggle({ l }: { l: Locale }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const next = l === "ar" ? "en" : "ar";
  return (
    <button
      type="button"
      onClick={() => { document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`; start(() => router.refresh()); }}
      className="h-10 px-3 rounded-full font-display font-bold text-[15px] hover:bg-sunk transition disabled:opacity-50"
      disabled={pending}
      lang={next}
      aria-label={next === "ar" ? "التبديل إلى العربية" : "Switch to English"}
    >
      {next === "ar" ? "عربي" : "EN"}
    </button>
  );
}
