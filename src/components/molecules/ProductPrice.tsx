"use client";

import { AnimatePresence, motion } from "motion/react";
import { Price } from "@/components/atoms/Price";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface ProductPriceProps {
  amount: number | null;
  /** Texto secundario, p. ej. "por bolsa de 250 g". */
  caption?: string;
  className?: string;
  size?: "md" | "lg";
}

/** Precio dinámico con transición al cambiar de variante. */
export function ProductPrice({ amount, caption, className, size = "md" }: ProductPriceProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="relative h-[1.15em] overflow-hidden font-display leading-none" style={{ fontSize: size === "lg" ? "2.6rem" : "1.9rem" }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={amount ?? "na"}
            className="block font-semibold"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Price amount={amount} />
          </motion.span>
        </AnimatePresence>
      </div>
      {caption || siteConfig.commerce.pricesArePlaceholder ? (
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-cafe-suave">
          {caption ? <span>{caption}</span> : null}
          {siteConfig.commerce.pricesArePlaceholder ? (
            <span
              className="rounded-full border border-dashed border-cafe-suave/50 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em]"
              title="Precio de referencia provisional, pendiente de confirmación por Floralma"
            >
              Precio provisional
            </span>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
