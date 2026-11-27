"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "@/components/atoms/Button";
import { CartLineItem } from "@/components/molecules/CartLineItem";
import { CartSummary } from "@/components/molecules/CartSummary";
import { EmptyCart } from "@/components/molecules/EmptyCart";
import { useCart } from "@/hooks/useCart";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";
import { useUIStore } from "@/store/ui-store";

export function CartDrawer() {
  const open = useUIStore((s) => s.isCartOpen);
  const close = useUIStore((s) => s.closeCart);
  const panelRef = useRef<HTMLDivElement>(null);
  const { lines, totals, setQuantity, removeItem, changeVariant, hydrated } = useCart();
  useDialogBehavior(open, panelRef, close);

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[60]">
          <motion.button
            type="button"
            aria-label="Cerrar carrito"
            tabIndex={-1}
            className="absolute inset-0 cursor-default bg-tueste/45 backdrop-blur-[3px]"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            data-lenis-prevent
            className="absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col bg-crema shadow-2xl sm:inset-y-3 sm:right-3 sm:rounded-[2rem]"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ type: "spring", stiffness: 260, damping: 34 }}
          >
            <header className="flex items-center justify-between px-6 pb-4 pt-6 sm:px-8">
              <h2 id="cart-title" className="font-display text-3xl">
                Tu bolsa
                {totals.itemCount > 0 ? (
                  <span className="ml-2 align-super font-sans text-sm font-medium text-naranja-hondo">
                    {totals.itemCount}
                  </span>
                ) : null}
              </h2>
              <button
                type="button"
                onClick={close}
                className="grid h-11 w-11 place-items-center rounded-full transition-[background-color,transform] duration-300 hover:rotate-90 hover:bg-papel"
                aria-label="Cerrar carrito"
              >
                <X className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </button>
            </header>

            {!hydrated ? (
              <div className="flex flex-1 items-center justify-center text-sm text-cafe-suave" role="status">
                Cargando tu bolsa…
              </div>
            ) : lines.length === 0 ? (
              <EmptyCart onNavigate={close} className="flex-1" />
            ) : (
              <>
                <div className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-6 sm:px-8">
                  <ul aria-label="Productos en la bolsa">
                    <AnimatePresence initial={false}>
                      {lines.map((line) => (
                        <CartLineItem
                          key={line.id}
                          line={line}
                          compact
                          onQuantity={setQuantity}
                          onRemove={removeItem}
                          onVariant={changeVariant}
                        />
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
                <motion.footer
                  className="border-t border-cafe/10 bg-papel/60 px-6 pb-6 pt-5 sm:rounded-b-[2rem] sm:px-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <CartSummary totals={totals}>
                    <div className="mt-2 grid gap-2">
                      <ButtonLink
                        href="/checkout"
                        onClick={close}
                        size="lg"
                        iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}
                      >
                        Continuar al pago
                      </ButtonLink>
                      <ButtonLink href="/carrito" onClick={close} variant="outline">
                        Ver bolsa completa
                      </ButtonLink>
                    </div>
                  </CartSummary>
                </motion.footer>
              </>
            )}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
