"use client";

import { AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/atoms/Button";
import { CartLineItem } from "@/components/molecules/CartLineItem";
import { CartSummary } from "@/components/molecules/CartSummary";
import { EmptyCart } from "@/components/molecules/EmptyCart";
import { useCart } from "@/hooks/useCart";

/** Vista de carrito a página completa. */
export function ShoppingCart() {
  const { lines, totals, setQuantity, removeItem, changeVariant, clear, hydrated } = useCart();

  if (!hydrated) {
    return (
      <div role="status" className="grid min-h-[40vh] place-items-center text-cafe-suave">
        Cargando tu bolsa…
      </div>
    );
  }

  if (lines.length === 0) {
    return <EmptyCart className="min-h-[50vh] rounded-[2rem] border border-dashed border-cafe/20" />;
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="flex items-center justify-between border-b border-cafe/15 pb-4 text-sm text-cafe-suave">
          <span>
            {totals.itemCount} {totals.itemCount === 1 ? "producto" : "productos"}
          </span>
          <button type="button" onClick={clear} className="font-medium underline-offset-4 hover:text-naranja-hondo hover:underline">
            Vaciar bolsa
          </button>
        </div>
        <ul aria-label="Productos en la bolsa">
          <AnimatePresence initial={false}>
            {lines.map((line) => (
              <CartLineItem
                key={line.id}
                line={line}
                onQuantity={setQuantity}
                onRemove={removeItem}
                onVariant={changeVariant}
              />
            ))}
          </AnimatePresence>
        </ul>
      </div>
      <aside aria-label="Resumen de compra" className="lg:col-span-4">
        <div className="rounded-[2rem] bg-papel p-7 lg:sticky lg:top-28">
          <h2 className="mb-6 font-display text-2xl">Resumen</h2>
          <CartSummary totals={totals}>
            <div className="mt-3 grid gap-2">
              <ButtonLink href="/checkout" size="lg" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
                Continuar al pago
              </ButtonLink>
              <ButtonLink href="/cafes" variant="outline">
                Seguir comprando
              </ButtonLink>
            </div>
          </CartSummary>
        </div>
      </aside>
    </div>
  );
}
