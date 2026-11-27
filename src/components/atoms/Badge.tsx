import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "naranja" | "tinta" | "crema" | "outline" | "provisional";

const tones: Record<Tone, string> = {
  naranja: "bg-naranja text-tueste",
  tinta: "bg-tinta-noche text-crema",
  crema: "bg-crema text-cafe",
  outline: "border border-current/30",
  provisional: "border border-dashed border-current/50 text-current/80",
};

export function Badge({ children, tone = "outline", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
