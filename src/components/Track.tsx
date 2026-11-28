"use client";
import { useEffect } from "react";

/** Records a view, plus clicks on any [data-track] link on the page (book, share, calendar, directions). */
export function Track({ type, id }: { type: "event" | "place"; id: string }) {
  useEffect(() => {
    const send = (kind: string) => {
      const body = JSON.stringify({ type, id, kind });
      if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
      else fetch("/api/track", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true }).catch(() => {});
    };
    send("view");
    const onClick = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest<HTMLElement>("[data-track]"); if (a) send(a.dataset.track!); };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [type, id]);
  return null;
}
