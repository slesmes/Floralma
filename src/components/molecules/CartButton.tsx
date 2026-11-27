"use client";

import { AnimatePresence, motion, useAnimate } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { useEffect } from "react";
import { useCartCount } from "@/hooks/useCart";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";

/** Icono del carrito con contador animado; abre el drawer. */
export function CartButton({ className }: { className?: string }) {
  const count = useCartCount();
  const openCart = useUIStore((s) => s.openCart);
  const pulse = useUIStore((s) => s.feedback.pulse);
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (pulse === 0 || !scope.current) return;
    animate(
      scope.current,
      { scale: [1, 1.22, 0.94, 1], rotate: [0, -8, 6, 0] },
      { duration: 0.6, ease: "easeOut" },
    );
  }, [pulse, animate, scope]);

  return (
    <button
      type="button"
      onClick={openCart}
      data-cart-target
      className={cn(
        "relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 hover:bg-current/10",
        className,
      )}
      aria-label={count > 0 ? `Abrir carrito, ${count} ${count === 1 ? "producto" : "productos"}` : "Abrir carrito, vacío"}
    >
      <span ref={scope} className="inline-flex">
        <ShoppingBag className="h-[1.35rem] w-[1.35rem]" strokeWidth={1.6} aria-hidden />
      </span>
      <AnimatePresence>
        {count > 0 ? (
          <motion.span
            key="badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 26 }}
            className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center overflow-hidden rounded-full bg-naranja-hondo px-1 text-[0.68rem] font-semibold text-white"
            aria-hidden
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={count}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {count}
              </motion.span>
            </AnimatePresence>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}
