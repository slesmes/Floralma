"use client";

import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MAX_QUANTITY } from "@/store/cart-store";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
  className?: string;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = MAX_QUANTITY,
  size = "md",
  label = "Cantidad",
  className,
}: QuantitySelectorProps) {
  const [direction, setDirection] = useState(1);
  const step = (delta: number) => {
    setDirection(delta);
    onChange(value + delta);
  };

  const btn = cn(
    "grid place-items-center rounded-full transition-[background-color,transform] duration-300 hover:bg-cafe/8 active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent",
    size === "sm" ? "h-8 w-8" : "h-10 w-10",
  );

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-full border border-cafe/15 bg-white/60",
        size === "sm" ? "p-0.5" : "p-1",
        className,
      )}
    >
      <button type="button" className={btn} onClick={() => step(-1)} disabled={value <= min} aria-label="Disminuir cantidad">
        <Minus className="h-4 w-4" strokeWidth={1.8} aria-hidden />
      </button>
      <span
        className={cn("relative overflow-hidden text-center font-medium tabular-nums", size === "sm" ? "w-7 text-sm" : "w-9")}
        aria-live="polite"
        aria-atomic
      >
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.span
            key={value}
            className="block"
            initial={{ y: direction * 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: direction * -14, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <button type="button" className={btn} onClick={() => step(1)} disabled={value >= max} aria-label="Aumentar cantidad">
        <Plus className="h-4 w-4" strokeWidth={1.8} aria-hidden />
      </button>
    </div>
  );
}
