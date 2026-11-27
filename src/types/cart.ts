import type { GrindType, SizeGrams } from "./product";

export interface CartLine {
  /** Identificador de línea = SKU de la variante. */
  id: string;
  slug: string;
  grind: GrindType;
  grams: SizeGrams;
  quantity: number;
}

export interface ResolvedCartLine extends CartLine {
  name: string;
  subtitle: string;
  unitPrice: number | null;
  lineTotal: number | null;
  image: { src: string; alt: string };
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  /** true si alguna línea no tiene precio definido. */
  hasUnpricedItems: boolean;
}
