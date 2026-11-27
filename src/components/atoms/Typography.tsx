import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadingSize = "display" | "headline" | "title" | "subtitle";

const headingSizes: Record<HeadingSize, string> = {
  display: "text-display tracking-[-0.035em]",
  headline: "text-headline tracking-[-0.03em]",
  title: "text-title tracking-[-0.02em]",
  subtitle: "text-2xl leading-tight tracking-[-0.01em] sm:text-[1.7rem]",
};

interface HeadingProps {
  as?: ElementType;
  size?: HeadingSize;
  className?: string;
  children: ReactNode;
  id?: string;
}

export function Heading({ as: Tag = "h2", size = "headline", className, children, id }: HeadingProps) {
  return (
    <Tag id={id} className={cn("font-display font-medium text-balance", headingSizes[size], className)}>
      {children}
    </Tag>
  );
}

interface TextProps {
  as?: ElementType;
  size?: "sm" | "md" | "lg";
  muted?: boolean;
  className?: string;
  children: ReactNode;
}

const textSizes = {
  sm: "text-sm leading-relaxed",
  md: "text-base leading-relaxed",
  lg: "text-lg leading-relaxed sm:text-xl sm:leading-relaxed",
};

export function Text({ as: Tag = "p", size = "md", muted, className, children }: TextProps) {
  return <Tag className={cn(textSizes[size], muted && "text-cafe-suave", "text-pretty", className)}>{children}</Tag>;
}

/** Etiqueta superior de sección. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.28em]", className)}>
      <span aria-hidden className="h-px w-8 bg-current opacity-60" />
      {children}
    </p>
  );
}
