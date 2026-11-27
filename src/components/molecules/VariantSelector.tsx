"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/utils";

export interface VariantChoice<T extends string | number> {
  value: T;
  label: string;
  hint?: string;
  disabled?: boolean;
}

interface VariantSelectorProps<T extends string | number> {
  legend: string;
  options: VariantChoice<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Estilo visual: "pill" (segmentado) o "tile" (bloques con pista). */
  appearance?: "pill" | "tile";
  tone?: "light" | "dark";
  className?: string;
  hideLegend?: boolean;
}

/**
 * Grupo de opciones accesible (radio nativo) con indicador animado.
 * Se usa para molienda y tamaño.
 */
export function VariantSelector<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  appearance = "pill",
  tone = "light",
  className,
  hideLegend,
}: VariantSelectorProps<T>) {
  const groupId = useId();
  const isTile = appearance === "tile";

  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend
        className={cn(
          "mb-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em]",
          tone === "dark" ? "text-crema/70" : "text-cafe-suave",
          hideLegend && "sr-only",
        )}
      >
        {legend}
      </legend>
      <div
        className={cn(
          "relative flex gap-1",
          isTile ? "gap-2" : "rounded-full p-1",
          !isTile && (tone === "dark" ? "bg-white/10" : "bg-papel"),
        )}
      >
        {options.map((opt) => {
          const selected = opt.value === value;
          const inputId = `${groupId}-${String(opt.value)}`;
          return (
            <div key={String(opt.value)} className="relative min-w-0 flex-1">
              <input
                type="radio"
                id={inputId}
                name={groupId}
                value={String(opt.value)}
                checked={selected}
                disabled={opt.disabled}
                onChange={() => onChange(opt.value)}
                className="peer sr-only"
              />
              <label
                htmlFor={inputId}
                className={cn(
                  "relative z-10 flex h-full cursor-pointer select-none flex-col items-center justify-center text-center transition-colors duration-300",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tinta",
                  "peer-disabled:cursor-not-allowed peer-disabled:opacity-40",
                  isTile
                    ? cn(
                        "rounded-2xl border px-1.5 py-3 sm:px-3",
                        tone === "dark" ? "border-white/20" : "border-cafe/15 hover:border-cafe/40",
                        selected && (tone === "dark" ? "border-crema" : "border-cafe"),
                      )
                    : "rounded-full px-3 py-2.5 text-sm font-medium",
                  !isTile &&
                    (selected
                      ? tone === "dark"
                        ? "text-tueste"
                        : "text-crema"
                      : tone === "dark"
                        ? "text-crema/80 hover:text-crema"
                        : "text-cafe/70 hover:text-cafe"),
                  isTile && (selected ? (tone === "dark" ? "text-tueste" : "text-crema") : ""),
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId={`${groupId}-indicator`}
                    aria-hidden
                    className={cn(
                      "absolute inset-0 -z-10",
                      isTile ? "rounded-[15px]" : "rounded-full",
                      tone === "dark" ? "bg-crema" : "bg-cafe",
                    )}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className={cn(isTile && "font-display text-lg font-semibold leading-none")}>{opt.label}</span>
                {isTile && opt.hint ? (
                  <span className={cn("mt-1 text-[0.7rem] leading-tight", selected ? "opacity-80" : "opacity-60")}>
                    {opt.hint}
                  </span>
                ) : null}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
