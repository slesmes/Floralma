import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "cream" | "outline" | "outline-light" | "ghost" | "ink";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-500 ease-[var(--ease-floral)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 isolate";

const variants: Record<Variant, string> = {
  primary:
    "bg-naranja-hondo text-white before:bg-tinta-noche hover:text-white shadow-[0_10px_30px_-12px_rgba(196,64,26,0.7)]",
  cream: "bg-crema text-tueste before:bg-tinta-noche hover:text-crema",
  ink: "bg-tinta-noche text-crema before:bg-naranja-hondo hover:text-white",
  outline: "border border-cafe/25 text-cafe before:bg-cafe hover:text-crema hover:border-cafe",
  "outline-light": "border border-current/40 text-current before:bg-crema hover:text-tueste hover:border-crema",
  ghost: "text-cafe before:bg-papel",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
};

/* Relleno que sube desde abajo al pasar el cursor. */
const fill =
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:rounded-[inherit] before:transition-transform before:duration-500 before:ease-[var(--ease-floral)] hover:before:scale-y-100";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  iconRight?: ReactNode;
  iconLeft?: ReactNode;
}

function Inner({ children, iconLeft, iconRight }: Pick<CommonProps, "children" | "iconLeft" | "iconRight">) {
  return (
    <>
      {iconLeft}
      <span className="relative">{children}</span>
      {iconRight ? (
        <span className="relative inline-flex transition-transform duration-500 ease-[var(--ease-floral)] group-hover/btn:translate-x-1">
          {iconRight}
        </span>
      ) : null}
    </>
  );
}

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, fill, variants[variant], sizes[size], className);
}

type ButtonProps = CommonProps & Omit<ComponentPropsWithoutRef<"button">, "children">;

export function Button({ variant, size, className, children, iconLeft, iconRight, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      <Inner iconLeft={iconLeft} iconRight={iconRight}>
        {children}
      </Inner>
    </button>
  );
}

type ButtonLinkProps = CommonProps & Omit<ComponentPropsWithoutRef<typeof Link>, "children" | "className">;

export function ButtonLink({ variant, size, className, children, iconLeft, iconRight, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...rest}>
      <Inner iconLeft={iconLeft} iconRight={iconRight}>
        {children}
      </Inner>
    </Link>
  );
}

type ButtonAnchorProps = CommonProps & Omit<ComponentPropsWithoutRef<"a">, "children" | "className">;

export function ButtonAnchor({ variant, size, className, children, iconLeft, iconRight, ...rest }: ButtonAnchorProps) {
  return (
    <a className={buttonClasses(variant, size, className)} {...rest}>
      <Inner iconLeft={iconLeft} iconRight={iconRight}>
        {children}
      </Inner>
    </a>
  );
}
