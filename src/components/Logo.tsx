import type { Locale } from "@/lib/types";

/** Wordmark: a sorbet sun setting behind the Kingdom Centre arch. */
export function Logo({ l, size = 34 }: { l: Locale; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="lg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FCBFF" /><stop offset=".55" stopColor="#FFC4A8" /><stop offset="1" stopColor="#FFAFCC" /></linearGradient>
        </defs>
        <rect width="40" height="40" rx="12" fill="url(#lg-sky)" />
        <circle cx="27" cy="17" r="7" fill="#FFB703" />
        <path d="M14 36 L16.5 10 L19 10 Q20 21 21 10 L23.5 10 L26 36 Z" fill="#3D1F4D" />
        <rect x="18.2" y="15.2" width="3.6" height="1.3" rx=".6" fill="#FF4D8D" />
      </svg>
      <span className="font-display font-extrabold text-[19px] leading-none tracking-tight">
        {l === "ar" ? <>ويكند <span className="text-pink">الرياض</span></> : <>Weekend <span className="text-pink">Riyadh</span></>}
      </span>
    </span>
  );
}
