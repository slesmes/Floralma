"use client";

import { useSyncExternalStore } from "react";
import { useCartStore } from "@/store/cart-store";

function subscribe(onChange: () => void) {
  return useCartStore.persist.onFinishHydration(onChange);
}

/**
 * `true` cuando el carrito ya se leyó de localStorage.
 * En el servidor y en el primer render del cliente devuelve `false`,
 * evitando discrepancias de hidratación.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => useCartStore.persist.hasHydrated(),
    () => false,
  );
}
