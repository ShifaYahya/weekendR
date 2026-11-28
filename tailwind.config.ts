import type { Config } from "tailwindcss";

// Sorbet design system. Colors resolve to CSS variables so light and dark themes share one set of names.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    container: { center: true, padding: { DEFAULT: "1rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        bg: v("bg"),
        surface: v("surface"),
        sunk: v("sunk"),
        ink: v("ink"),
        muted: v("muted"),
        line: v("line"),
        plum: v("plum"),
        cream: v("cream"),
        pink: v("pink"),
        "pink-ink": v("pink-ink"),
        sorbet: v("sorbet"),
        lilac: v("lilac"),
        sky: v("sky"),
        peach: v("peach"),
        mango: v("mango"),
        mint: v("mint"),
        grape: v("grape"),
        ok: v("ok")
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      borderRadius: { xl2: "1.25rem", xl3: "1.75rem" },
      boxShadow: {
        soft: "0 1px 2px rgb(61 31 77 / 0.06), 0 8px 24px -8px rgb(61 31 77 / 0.18)",
        lift: "0 2px 4px rgb(61 31 77 / 0.08), 0 18px 40px -12px rgb(61 31 77 / 0.30)"
      },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "none" } },
        pulse2: { "0%": { boxShadow: "0 0 0 0 rgb(46 196 182 / 0.55)" }, "80%,100%": { boxShadow: "0 0 0 10px rgb(46 196 182 / 0)" } }
      },
      animation: { "fade-up": "fade-up .5s cubic-bezier(.2,.8,.2,1) both", live: "pulse2 2s infinite" }
    }
  },
  plugins: []
} satisfies Config;
