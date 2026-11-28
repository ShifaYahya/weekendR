import Link from "next/link";
import type { Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { Logo } from "./Logo";

export function Footer({ l, d }: { l: Locale; d: Dict }) {
  return (
    <footer className="mt-24 bg-plum text-cream">
      <div className="container py-12 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-3 max-w-sm">
          <span className="[&_span]:text-cream"><Logo l={l} /></span>
          <p className="text-cream/80">{d.footer.about}</p>
          <p className="text-sm text-cream/60">{d.footer.sources}</p>
        </div>
        <FooterCol title={d.nav.explore} links={[["/explore?when=today", d.scope.today], ["/explore?when=weekend", d.scope.weekend], ["/explore?free=1", d.card.free], ["/places", d.nav.places]]} />
        <FooterCol title={d.nav.areas} links={[["/areas/diriyah", l === "ar" ? "الدرعية" : "Diriyah"], ["/areas/hittin", l === "ar" ? "البوليفارد" : "Boulevard"], ["/areas/downtown", l === "ar" ? "وسط البلد" : "Downtown"], ["/metro", d.nav.metro]]} />
        <FooterCol title={d.nav.business} links={[["/business", d.nav.business], ["/business/new", l === "ar" ? "أضف فعالية" : "Submit an event"], ["/newsletter", d.home.newsletter], ["/credits", d.footer.credits]]} />
      </div>
      <div className="border-t border-cream/10"><div className="container py-5 text-xs text-cream/60 flex flex-wrap gap-x-6 gap-y-2 justify-between"><span>© 2026 {d.brand} · {d.footer.rights}</span><span>{d.tagline}</span></div></div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="font-display font-bold text-cream mb-3">{title}</h3>
      <ul className="space-y-2 text-cream/80">{links.map(([h, t]) => <li key={h}><Link className="hover:text-sorbet" href={h}>{t}</Link></li>)}</ul>
    </div>
  );
}
