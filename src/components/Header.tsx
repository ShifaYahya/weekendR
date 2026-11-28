import Link from "next/link";
import type { Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import type { SessionUser } from "@/lib/auth";
import { LangToggle } from "./LangToggle";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "./Logo";
import { Heart, Search } from "lucide-react";

export function Header({ l, d, user }: { l: Locale; d: Dict; user: SessionUser | null }) {
  const links = [
    { href: "/explore?when=today", label: d.nav.today },
    { href: "/explore", label: d.nav.explore },
    { href: "/places", label: d.nav.places },
    { href: "/areas", label: d.nav.areas },
    { href: "/metro", label: d.nav.metro },
    { href: "/planner", label: d.nav.planner }
  ];
  const account = user
    ? user.role === "admin" ? { href: "/admin", label: d.nav.admin } : user.role === "venue" ? { href: "/business", label: d.nav.business } : { href: "/account", label: d.nav.account }
    : { href: "/login", label: d.nav.signIn };
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75" style={{ paddingTop: "env(safe-area-inset-top,0px)" }}>
      <div className="container flex h-16 items-center gap-4">
        <Link href="/" className="shrink-0" aria-label={d.brand}><Logo l={l} /></Link>
        <nav className="hidden lg:flex items-center gap-1 ms-4" aria-label="Main">
          {links.map(x => <Link key={x.href} href={x.href} className="px-3 py-2 rounded-full text-[15px] font-semibold text-ink/80 hover:text-ink hover:bg-sunk transition">{x.label}</Link>)}
        </nav>
        <div className="ms-auto flex items-center gap-1.5">
          <Link href="/explore" aria-label={d.filters.search} className="grid place-items-center size-10 rounded-full hover:bg-sunk"><Search className="size-5" /></Link>
          <Link href="/saved" aria-label={d.nav.saved} className="grid place-items-center size-10 rounded-full hover:bg-sunk"><Heart className="size-5" /></Link>
          <LangToggle l={l} />
          {!user && <Link href="/business" className="hidden md:inline-flex btn-ghost btn-sm">{d.nav.business}</Link>}
          <Link href={account.href} className="hidden sm:inline-flex btn-plum btn-sm">{account.label}</Link>
          <MobileMenu links={[...links, { href: "/saved", label: d.nav.saved }, { href: "/business", label: d.nav.business }, account]} label={d.nav.explore} />
        </div>
      </div>
    </header>
  );
}
