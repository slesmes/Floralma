import type { ReactNode } from "react";
import { Eyebrow, Heading } from "@/components/atoms/Typography";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, intro, align = "left", className, id }: SectionHeadingProps) {
  return (
    <header className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      <Eyebrow className="text-naranja-hondo">{eyebrow}</Eyebrow>
      <Heading id={id} size="headline">
        {title}
      </Heading>
      {intro ? <div className="max-w-xl text-lg leading-relaxed text-cafe-suave">{intro}</div> : null}
    </header>
  );
}
