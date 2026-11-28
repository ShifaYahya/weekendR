"use client";
import { motion, useReducedMotion } from "framer-motion";

/** Gentle rise-in as a section scrolls into view. Content stays visible if motion is reduced. */
export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 1, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className }: { children: React.ReactNode[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={className}>
      {children.map((c, i) => reduce ? <div key={i}>{c}</div> : (
        <motion.div key={i} initial={{ opacity: 1, y: 22, scale: 0.985 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.06, ease: [0.2, 0.8, 0.2, 1] }}>{c}</motion.div>
      ))}
    </div>
  );
}
