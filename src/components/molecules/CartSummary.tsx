import type { ReactNode } from "react";
import { Price } from "@/components/atoms/Price";
import { siteConfig } from "@/config/site";
import { FREE_SHIPPING_CITIES, NATIONAL_SHIPPING_RATE } from "@/lib/shipping";
import { cn, formatCurrency } from "@/lib/utils";
import type { CartTotals } from "@/types/cart";

interface CartSummaryProps {
  totals: CartTotals;
  /**
   * Costo de envío: número (0 = sin costo) cuando ya se conoce el destino,
   * `null` si el checkout aún no tiene municipio y `undefined` fuera del checkout.
   */
  shipping?: number | null;
  className?: string;
  children?: ReactNode;
}

/** Resumen de compra: subtotal, envío y total. */
export function CartSummary({ totals, shipping, className, children }: CartSummaryProps) {
  const hasShipping = typeof shipping === "number";
  const total = totals.subtotal + (hasShipping ? shipping : 0);

  return (
    <div className={cn("flex flex-col gap-3 text-sm", className)}>
      <dl className="flex flex-col gap-2.5">
        <div className="flex justify-between">
          <dt className="text-cafe-suave">
            Subtotal · {totals.itemCount} {totals.itemCount === 1 ? "producto" : "productos"}
          </dt>
          <dd>
            <Price amount={totals.subtotal} className="font-medium" />
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-cafe-suave">Envío</dt>
          <dd className="text-right">
            {hasShipping ? (
              shipping === 0 ? (
                <span className="font-medium text-naranja-hondo">Sin costo</span>
              ) : (
                <Price amount={shipping} className="font-medium" />
              )
            ) : (
              <span className="text-cafe-suave">{shipping === null ? "Elige tu municipio" : "Según tu municipio"}</span>
            )}
          </dd>
        </div>
        {!hasShipping ? (
          <p className="-mt-1 text-xs leading-relaxed text-cafe-suave">
            {formatCurrency(NATIONAL_SHIPPING_RATE)} a todo Colombia · sin costo en {FREE_SHIPPING_CITIES}.
          </p>
        ) : null}
        <div className="mt-1 flex items-baseline justify-between border-t border-cafe/10 pt-4">
          <dt className="font-display text-xl">
            Total
            {!hasShipping ? <span className="ml-2 font-sans text-xs font-normal text-cafe-suave">sin envío</span> : null}
          </dt>
          <dd>
            <Price amount={total} className="font-display text-2xl font-semibold" />
          </dd>
        </div>
      </dl>
      {siteConfig.commerce.pricesArePlaceholder ? (
        <p className="rounded-xl border border-dashed border-cafe/25 px-3 py-2 text-xs text-cafe-suave">
          Precios provisionales de referencia, pendientes de confirmación por Floralma.
        </p>
      ) : null}
      {totals.hasUnpricedItems ? (
        <p className="text-xs text-naranja-hondo">Algunos productos aún no tienen precio definido.</p>
      ) : null}
      {children}
    </div>
  );
}
