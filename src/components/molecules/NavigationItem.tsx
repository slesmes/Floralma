"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavigationItemProps {
  href: string;
  label: string;
  className?: string;
  onNavigate?: () => void;
}

/** Enlace de navegación con subrayado animado y estado activo. */
export function NavigationItem({ href, label, className, onNavigate }: NavigationItemProps) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative inline-flex py-2 text-[0.92rem] font-medium tracking-[0.01em]",
        className,
      )}
    >
      <span className="relative overflow-hidden">
        <span className="block transition-transform duration-500 ease-[var(--ease-floral)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full font-display italic transition-transform duration-500 ease-[var(--ease-floral)] group-hover:translate-y-0"
        >
          {label}
        </span>
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-[var(--ease-floral)]",
          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}
