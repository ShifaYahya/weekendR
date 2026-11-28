import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getDict } from "@/lib/locale";
import { currentUser } from "@/lib/auth";
import { siteUrl } from "@/lib/format";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "Weekend Riyadh · What's on in Riyadh today", template: "%s · Weekend Riyadh" },
  description: "Events, places and free things to do in Riyadh today, this week and this weekend. Updated every morning, in Arabic and English.",
  openGraph: { siteName: "Weekend Riyadh", type: "website" }
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FFF8F3" }, { media: "(prefers-color-scheme: dark)", color: "#1C0E24" }], viewportFit: "cover" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { l, d, dir } = await getDict();
  const user = await currentUser();
  return (
    <html lang={l} dir={dir}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=JetBrains+Mono:wght@400;600&display=swap" />
        <style>{`:root{--font-display:"Baloo Bhaijaan 2";--font-body:"IBM Plex Sans Arabic";--font-mono:"JetBrains Mono"}`}</style>
      </head>
      <body className="min-h-dvh flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 btn-plum">Skip to content</a>
        <Header l={l} d={d} user={user} />
        <main id="main" className="flex-1">{children}</main>
        <Footer l={l} d={d} />
      </body>
    </html>
  );
}
