"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export function MobileMenu({ links, label }: { links: { href: string; label: string }[]; label: string }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="lg:hidden">
      <button type="button" aria-expanded={open} aria-label={label} onClick={() => setOpen(o => !o)} className="grid place-items-center size-10 rounded-full hover:bg-sunk">
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full border-b border-line bg-bg shadow-lift" aria-label="Mobile">
            <ul className="container py-3 grid grid-cols-2 gap-2">
              {links.map(x => <li key={x.href + x.label}><Link href={x.href} className="block rounded-xl px-4 py-3 bg-surface border border-line font-display font-bold">{x.label}</Link></li>)}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
