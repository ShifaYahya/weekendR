"use client";
import { BellRing } from "lucide-react";
import { useState } from "react";
import type { Locale } from "@/lib/types";

/** Email reminders 24 hours and 2 hours before the event (needs an account). */
export function ReminderButton({ eventId, l }: { eventId: string; l: Locale }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "login" | "err">("idle");
  const t = l === "ar"
    ? { idle: "ذكّرني قبل 24 ساعة وساعتين", ok: "تم. بنذكرك بالإيميل.", login: "سجّل دخولك لتفعيل التذكير", err: "ما قدرنا نضبط التذكير" }
    : { idle: "Remind me 24 h and 2 h before", ok: "Done. We'll email you.", login: "Sign in to get reminders", err: "Couldn't set the reminder" };
  async function go() {
    setState("busy");
    const r = await fetch("/api/reminders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ eventId }) }).catch(() => null);
    setState(r?.ok ? "ok" : r?.status === 401 ? "login" : "err");
  }
  if (state === "login") return <a href={`/login?next=${encodeURIComponent(location.pathname)}`} className="btn-ghost btn-sm"><BellRing className="size-4" />{t.login}</a>;
  return (
    <button type="button" onClick={go} disabled={state === "busy" || state === "ok"} className="btn-ghost btn-sm">
      <BellRing className="size-4" /><span aria-live="polite">{state === "ok" ? t.ok : state === "err" ? t.err : t.idle}</span>
    </button>
  );
}
