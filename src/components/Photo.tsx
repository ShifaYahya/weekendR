/* eslint-disable @next/next/no-img-element */
import type { Photo as P } from "@/lib/types";

const TINTS: Record<string, [string, string, string]> = {
  family: ["#FFC4A8", "#FFAFCC", "#FFB703"], kids: ["#FFE29A", "#FFC4A8", "#2EC4B6"], "date-night": ["#CDB4DB", "#FFAFCC", "#7B2CBF"],
  outdoor: ["#9FCBFF", "#FFC4A8", "#2EC4B6"], food: ["#FFC4A8", "#FFE29A", "#FF4D8D"], culture: ["#FFD6A5", "#CDB4DB", "#3D1F4D"],
  arts: ["#CDB4DB", "#9FCBFF", "#FF4D8D"], music: ["#9FCBFF", "#CDB4DB", "#FF4D8D"], comedy: ["#FFE29A", "#FFAFCC", "#7B2CBF"],
  sports: ["#9FCBFF", "#B9F3EB", "#2EC4B6"], shopping: ["#FFAFCC", "#FFD6A5", "#FF4D8D"], tech: ["#9FCBFF", "#CDB4DB", "#3D1F4D"]
};

/** A real photo with an attribution chip, or (when none is licensed) a sorbet sky drawn for its category. */
export function Photo({ photo, alt, cat, className = "", sizes, priority }: { photo?: P | null; alt: string; cat?: string; className?: string; sizes?: string; priority?: boolean }) {
  if (photo) {
    return (
      <figure className={`relative overflow-hidden bg-sunk ${className}`}>
        <img src={photo.url} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" sizes={sizes} className="absolute inset-0 size-full object-cover" referrerPolicy="no-referrer" />
        <figcaption className="absolute bottom-1.5 end-1.5 max-w-[70%] truncate rounded-full bg-plum/70 px-2 py-0.5 text-[10px] text-cream/90" title={`${photo.credit} · ${photo.license}`}>
          © {photo.credit} · {photo.license}
        </figcaption>
      </figure>
    );
  }
  const [a, b, c] = TINTS[cat ?? "family"] ?? TINTS.family;
  return (
    <div role="img" aria-label={alt} className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(180deg, ${a}, ${b})` }}>
      <span className="absolute h-[48%] aspect-square rounded-full top-[14%] end-[16%]" style={{ background: c, opacity: 0.85 }} />
      <svg className="absolute inset-x-0 bottom-0 w-full" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 V42 h14 v-8 h10 v12 h12 V30 h8 v16 h10 v-20 l4 -14 l4 14 v20 h10 V36 h12 v10 h14 V24 h10 v22 h12 v-8 h14 v12 h12 V38 h14 v22 Z" fill="#3D1F4D" opacity=".88" />
      </svg>
    </div>
  );
}
