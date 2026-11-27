import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  as: Tag = "div",
  className,
  children,
  size = "wide",
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  size?: "wide" | "narrow" | "full";
}) {
  const max = { wide: "max-w-[90rem]", narrow: "max-w-4xl", full: "max-w-none" }[size];
  return <Tag className={cn("mx-auto w-full px-5 sm:px-8 lg:px-12", max, className)}>{children}</Tag>;
}
