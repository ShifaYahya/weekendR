"use client";
import { useState } from "react";
import { DICTS } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function NewsletterForm({ l }: { l: Locale }) {
  const d = DICTS[l];
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("busy");
    const r = await fetch("/api/newsletter", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, lang: l }) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    setState(r?.ok ? "ok" : "err"); setMsg(j.message ?? "");
  }
  if (state === "ok") return <p className="rounded-2xl bg-mint/15 p-4 font-semibold text-ok" role="status">{msg || (l === "ar" ? "تم الاشتراك. أول دليل يوصلك الخميس." : "You're in. Your first guide arrives Thursday.")}</p>;
  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
      <label htmlFor="nl-email" className="sr-only">{d.auth.email}</label>
      <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="input flex-1" />
      <button className="btn-primary" disabled={state === "busy"}>{state === "busy" ? d.common.loading : d.home.subscribe}</button>
      {state === "err" && <p className="text-sm text-pink-ink sm:basis-full" role="alert">{msg || d.common.error}</p>}
    </form>
  );
}
