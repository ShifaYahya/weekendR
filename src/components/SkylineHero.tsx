"use client";
import dynamic from "next/dynamic";
import type { Pin } from "./SkylineCanvas";

const SkylineCanvas = dynamic(() => import("./SkylineCanvas"), { ssr: false });

export function SkylineHero({ pins, children }: { pins: Pin[]; children: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden" style={{ background: "linear-gradient(#9FCBFF 0%, #CDB4DB 42%, #FFC4A8 76%, #FFAFCC 100%)" }}>
      <span aria-hidden className="pointer-events-none absolute end-[18%] top-[14%] size-56 rounded-full" style={{ background: "radial-gradient(circle,#FFE29A 0 45%,rgba(255,226,154,0) 70%)" }} />
      <div className="absolute inset-0"><SkylineCanvas pins={pins} /></div>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#FFC4A8]/90 via-[#FFC4A8]/20 to-transparent lg:bg-gradient-to-r lg:from-[#FFE4D6]/90 lg:via-[#FFE4D6]/45 lg:to-transparent rtl:lg:bg-gradient-to-l" />
      <div className="relative z-[3] pointer-events-none">{children}</div>
    </section>
  );
}
