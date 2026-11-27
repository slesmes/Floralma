import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { FlowerMark } from "./FlowerMark";

/** Sello circular de origen, inspirado en las piezas de la marca. */
export function OriginSeal({
  className,
  spin = true,
  id = "seal",
}: {
  className?: string;
  spin?: boolean;
  /** Id único si hay varios sellos en la misma página. */
  id?: string;
}) {
  const text = `CAFÉ FLORALMA · ${siteConfig.location.town.toUpperCase()}, ${siteConfig.location.region.toUpperCase()}, ${siteConfig.location.country.toUpperCase()} · `;
  return (
    <div className={cn("relative aspect-square", className)} aria-hidden>
      <svg viewBox="0 0 200 200" className={cn("absolute inset-0 h-full w-full", spin && "animate-spin-slow")}>
        <defs>
          <path id={`${id}-circle`} d="M100 100 m -78 0 a 78 78 0 1 1 156 0 a 78 78 0 1 1 -156 0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <text
          fill="currentColor"
          style={{ fontFamily: "var(--font-sans)", fontSize: 13.2, letterSpacing: "0.22em", fontWeight: 500 }}
        >
          <textPath href={`#${id}-circle`} startOffset="0" textLength="486" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[30%] flex flex-col items-center justify-center gap-1">
        <FlowerMark className="h-[55%] w-[55%]" />
        <span className="text-[0.55rem] font-medium tracking-[0.25em] sm:text-[0.6rem]">
          EST. {siteConfig.established}
        </span>
      </div>
    </div>
  );
}
