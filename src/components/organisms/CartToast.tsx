"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useUIStore } from "@/store/ui-store";

/** Aviso flotante tras añadir un producto. */
export function CartToast() {
  const { pulse, label } = useUIStore((s) => s.feedback);
  const openCart = useUIStore((s) => s.openCart);
  const isCartOpen = useUIStore((s) => s.isCartOpen);
  const [visiblePulse, setVisiblePulse] = useState(0);

  useEffect(() => {
    if (pulse === 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisiblePulse(pulse);
    const t = window.setTimeout(() => setVisiblePulse(0), 3800);
    return () => window.clearTimeout(t);
  }, [pulse]);

  const show = visiblePulse !== 0 && !isCartOpen;

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[55] flex justify-center px-4 sm:bottom-6 sm:justify-end sm:px-6">
      <AnimatePresence>
        {show ? (
          <motion.div
            key={visiblePulse}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-tinta-noche p-3 pr-3 text-crema shadow-[0_20px_60px_-20px_rgba(30,28,85,0.7)]"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-naranja text-tueste">
              <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">Añadido a tu bolsa</span>
              <span className="block truncate text-xs text-crema/70">{label}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setVisiblePulse(0);
                openCart();
              }}
              className="shrink-0 rounded-full bg-crema px-3.5 py-2 text-xs font-semibold text-tueste transition-colors hover:bg-naranja-claro"
            >
              Ver bolsa
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
