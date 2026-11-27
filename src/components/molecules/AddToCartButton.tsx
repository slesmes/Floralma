"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "@/components/atoms/Button";
import { cn } from "@/lib/utils";
import { flyToCart } from "@/lib/fly-to-cart";

interface AddToCartButtonProps {
  onAdd: () => void;
  disabled?: boolean;
  label?: string;
  className?: string;
  size?: "md" | "lg";
}

/** Botón con feedback de éxito y animación de vuelo al carrito. */
export function AddToCartButton({ onAdd, disabled, label = "Añadir a la bolsa", className, size = "lg" }: AddToCartButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), 1700);
    return () => window.clearTimeout(t);
  }, [added]);

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      onClick={() => {
        onAdd();
        flyToCart(ref.current);
        setAdded(true);
      }}
      className={cn(buttonClasses(added ? "ink" : "primary", size), "min-w-0", className)}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {added ? (
          <motion.span
            key="ok"
            className="relative inline-flex items-center gap-2"
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Check className="h-4 w-4" strokeWidth={2.4} aria-hidden />
            Añadido
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            className="relative inline-flex items-center gap-2 truncate"
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden />
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
