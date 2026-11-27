"use client";

import { useCallback, useMemo, useState } from "react";
import { getVariant } from "@/data/products";
import { MAX_QUANTITY } from "@/store/cart-store";
import type { GrindType, Product, SizeGrams } from "@/types/product";

/** Estado de selección de una ficha de producto: molienda, tamaño y cantidad. */
export function useProductSelection(
  product: Product,
  initial?: { grind?: GrindType; grams?: SizeGrams },
) {
  const [grind, setGrind] = useState<GrindType>(initial?.grind ?? product.defaultGrind);
  const [grams, setGrams] = useState<SizeGrams>(initial?.grams ?? product.defaultSize);
  const [quantity, setQuantityState] = useState(1);

  const variant = useMemo(() => getVariant(product, grind, grams), [product, grind, grams]);
  const unitPrice = variant?.price.amount ?? null;
  const total = unitPrice === null ? null : unitPrice * quantity;

  const setQuantity = useCallback((q: number) => {
    setQuantityState(Math.max(1, Math.min(MAX_QUANTITY, Math.round(q) || 1)));
  }, []);

  return {
    grind,
    grams,
    quantity,
    variant,
    unitPrice,
    total,
    isAvailable: variant?.available ?? false,
    setGrind,
    setGrams,
    setQuantity,
  };
}
