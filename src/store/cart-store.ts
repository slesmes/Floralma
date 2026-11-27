"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { buildSku, getProductBySlug, getVariant } from "@/data/products";
import type { CartLine } from "@/types/cart";
import type { GrindType, SizeGrams } from "@/types/product";

export const MAX_QUANTITY = 20;

interface AddItemInput {
  slug: string;
  grind: GrindType;
  grams: SizeGrams;
  quantity: number;
}

interface CartState {
  lines: CartLine[];
  addItem: (input: AddItemInput) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  /** Cambia la variante de una línea; si ya existe, fusiona cantidades. */
  changeVariant: (id: string, next: { grind?: GrindType; grams?: SizeGrams }) => void;
  clear: () => void;
}

const clampQty = (q: number) => Math.max(1, Math.min(MAX_QUANTITY, Math.round(q) || 1));

/** Conserva solo líneas cuya variante exista hoy en el catálogo; fusiona duplicados. */
function sanitizeLines(raw: unknown[]): CartLine[] {
  const byId = new Map<string, CartLine>();
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const { slug, grind, grams, quantity } = item as Partial<CartLine>;
    if (typeof slug !== "string" || typeof quantity !== "number") continue;
    const product = getProductBySlug(slug);
    if (!product || !getVariant(product, grind as GrindType, grams as SizeGrams)) continue;
    const id = buildSku(slug, grind as GrindType, grams as SizeGrams);
    const prev = byId.get(id);
    byId.set(id, {
      id,
      slug,
      grind: grind as GrindType,
      grams: grams as SizeGrams,
      quantity: clampQty((prev?.quantity ?? 0) + quantity),
    });
  }
  return [...byId.values()];
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],

      addItem: ({ slug, grind, grams, quantity }) =>
        set((state) => {
          const id = buildSku(slug, grind, grams);
          const existing = state.lines.find((l) => l.id === id);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.id === id ? { ...l, quantity: clampQty(l.quantity + quantity) } : l,
              ),
            };
          }
          return { lines: [...state.lines, { id, slug, grind, grams, quantity: clampQty(quantity) }] };
        }),

      removeItem: (id) => set((state) => ({ lines: state.lines.filter((l) => l.id !== id) })),

      setQuantity: (id, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) => (l.id === id ? { ...l, quantity: clampQty(quantity) } : l)),
        })),

      changeVariant: (id, next) =>
        set((state) => {
          const line = state.lines.find((l) => l.id === id);
          if (!line) return state;
          const grind = next.grind ?? line.grind;
          const grams = next.grams ?? line.grams;
          const newId = buildSku(line.slug, grind, grams);
          if (newId === id) return state;

          const target = state.lines.find((l) => l.id === newId);
          if (target) {
            return {
              lines: state.lines
                .filter((l) => l.id !== id)
                .map((l) => (l.id === newId ? { ...l, quantity: clampQty(l.quantity + line.quantity) } : l)),
            };
          }
          return {
            lines: state.lines.map((l) => (l.id === id ? { ...l, id: newId, grind, grams } : l)),
          };
        }),

      clear: () => set({ lines: [] }),
    }),
    {
      name: "floralma-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lines: state.lines }),
      // Descarta líneas guardadas que ya no existen en el catálogo (o datos manipulados).
      merge: (persisted, current) => {
        const saved = (persisted as Partial<Pick<CartState, "lines">> | undefined)?.lines;
        return { ...current, lines: Array.isArray(saved) ? sanitizeLines(saved) : current.lines };
      },
      // Se rehidrata manualmente tras el montaje para evitar errores de hidratación.
      skipHydration: true,
    },
  ),
);
