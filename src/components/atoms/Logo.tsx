import Link from "next/link";
import { FlowerMark } from "@/components/illustrations/FlowerMark";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Muestra "CAFÉ DE SUPIA" bajo el nombre. */
  withTagline?: boolean;
  /** Logo apilado (flor encima), como en las piezas de la marca. */
  stacked?: boolean;
  href?: string | null;
}

export function Logo({ className, withTagline = true, stacked = false, href = "/" }: LogoProps) {
  const content = (
    <span
      className={cn(
        "inline-flex select-none",
        stacked ? "flex-col items-center gap-1" : "items-center gap-2",
        className,
      )}
    >
      <FlowerMark className={cn("shrink-0", stacked ? "h-10 w-10" : "h-7 w-7")} />
      <span className={cn("flex flex-col leading-none", stacked && "items-center")}>
        <span className="font-display text-[1.65rem] font-extrabold tracking-[-0.01em]">Floralma</span>
        {withTagline ? (
          <span className="mt-1 text-[0.52rem] font-semibold tracking-[0.34em]">CAFÉ DE SUPIA</span>
        ) : null}
      </span>
    </span>
  );

  if (!href) return content;
  return (
    <Link href={href} aria-label="Floralma, ir al inicio" className="inline-flex">
      {content}
    </Link>
  );
}
