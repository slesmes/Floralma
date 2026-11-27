"use client";

import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import { GRIND_OPTIONS, getProductBySlug, getVariant, SIZE_OPTIONS } from "@/data/products";
import { useCartStore } from "@/store/cart-store";
import { useUIStore } from "@/store/ui-store";
import type { CartTotals, ResolvedCartLine } from "@/types/cart";
import type { GrindType, SizeGrams } from "@/types/product";
import { useHydrated } from "./useHydrated";

/** Combina las líneas guardadas con el catálogo (precio, nombre, imagen). */
export function useCart() {
  const hydrated = useHydrated();
  const rawLines = useCartStore((s) => s.lines);
  const actions = useCartStore(
    useShallow((s) => ({
      removeItem: s.removeItem,
      setQuantity: s.setQuantity,
      changeVariant: s.changeVariant,
      clear: s.clear,
    })),
  );

  const lines = useMemo<ResolvedCartLine[]>(() => {
    if (!hydrated) return [];
    return rawLines.flatMap((line) => {
      const product = getProductBySlug(line.slug);
      if (!product) return [];
      const variant = getVariant(product, line.grind, line.grams);
      if (!variant) return [];
      const unitPrice = variant.price.amount;
      return [
        {
          ...line,
          name: product.name,
          subtitle: `${GRIND_OPTIONS[line.grind].label} · ${SIZE_OPTIONS[line.grams].label}`,
          unitPrice,
          lineTotal: unitPrice === null ? null : unitPrice * line.quantity,
          image: { src: product.images[0].src, alt: product.images[0].alt },
        },
      ];
    });
  }, [rawLines, hydrated]);

  const totals = useMemo<CartTotals>(
    () =>
      lines.reduce<CartTotals>(
        (acc, l) => ({
          itemCount: acc.itemCount + l.quantity,
          subtotal: acc.subtotal + (l.lineTotal ?? 0),
          hasUnpricedItems: acc.hasUnpricedItems || l.lineTotal === null,
        }),
        { itemCount: 0, subtotal: 0, hasUnpricedItems: false },
      ),
    [lines],
  );

  return { hydrated, lines, totals, ...actions };
}

/** Acción de añadir con feedback visual (drawer + pulso del contador). */
export function useAddToCart() {
  const addItem = useCartStore((s) => s.addItem);
  const notifyAdded = useUIStore((s) => s.notifyAdded);

  return (input: { slug: string; grind: GrindType; grams: SizeGrams; quantity: number; name: string }) => {
    addItem(input);
    notifyAdded(`${input.name} · ${GRIND_OPTIONS[input.grind].shortLabel} · ${SIZE_OPTIONS[input.grams].label}`);
  };
}

/** Contador ligero para la navbar (solo líneas que existen en el catálogo, igual que el drawer). */
export function useCartCount() {
  const hydrated = useHydrated();
  const count = useCartStore((s) =>
    s.lines.reduce((n, l) => {
      const product = getProductBySlug(l.slug);
      return product && getVariant(product, l.grind, l.grams) ? n + l.quantity : n;
    }, 0),
  );
  return hydrated ? count : 0;
}
