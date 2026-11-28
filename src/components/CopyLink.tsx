"use client";
import { Check, Link2 } from "lucide-react";
import { useState } from "react";

export function CopyLink({ url, label, done }: { url: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" data-track="share" className="btn-ghost btn-sm"
      onClick={async () => { try { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 1800); } catch { window.prompt?.(label, url); } }}>
      {ok ? <Check className="size-4 text-ok" /> : <Link2 className="size-4" />}<span aria-live="polite">{ok ? done : label}</span>
    </button>
  );
}
