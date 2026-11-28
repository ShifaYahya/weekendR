"use client";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const KEY = "wr_saved";
export type SavedRef = { type: "event" | "place"; id: string };

export function readSaved(): SavedRef[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
function writeSaved(v: SavedRef[]) {
  try { localStorage.setItem(KEY, JSON.stringify(v)); window.dispatchEvent(new Event("wr-saved")); } catch { /* storage blocked */ }
}

export function SaveButton({ type, id, label, savedLabel, variant = "icon" }: { type: "event" | "place"; id: string; label: string; savedLabel: string; variant?: "icon" | "button" }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(readSaved().some(s => s.type === type && s.id === id));
    sync(); window.addEventListener("wr-saved", sync); return () => window.removeEventListener("wr-saved", sync);
  }, [type, id]);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    const cur = readSaved(); const next = !on;
    writeSaved(next ? [...cur, { type, id }] : cur.filter(s => !(s.type === type && s.id === id)));
    setOn(next);
    fetch("/api/favorites", { method: next ? "POST" : "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ type, id }) }).catch(() => {});
  };

  if (variant === "button")
    return (
      <button type="button" onClick={toggle} aria-pressed={on} className={on ? "btn bg-sorbet text-plum" : "btn-ghost"}>
        <motion.span animate={on ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}><Heart className={`size-5 ${on ? "fill-pink text-pink" : ""}`} /></motion.span>
        {on ? savedLabel : label}
      </button>
    );
  return (
    <button type="button" onClick={toggle} aria-pressed={on} aria-label={on ? savedLabel : label}
      className="grid place-items-center size-10 rounded-full bg-surface/90 shadow-soft backdrop-blur hover:scale-105 transition">
      <motion.span animate={on ? { scale: [1, 1.4, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}>
        <Heart className={`size-5 ${on ? "fill-pink text-pink" : "text-plum"}`} />
      </motion.span>
    </button>
  );
}
