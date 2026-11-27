"use client";

import { MotionConfig } from "motion/react";
import { type ReactNode, useEffect } from "react";
import { useCartStore } from "@/store/cart-store";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

function CartHydrator() {
  useEffect(() => {
    void useCartStore.persist.rehydrate();

    // Sincroniza pestañas: si otra pestaña cambia el carrito, se relee para no pisar sus cambios.
    const storageKey = useCartStore.persist.getOptions().name;
    const onStorage = (e: StorageEvent) => {
      if (e.storageArea === window.localStorage && (e.key === storageKey || e.key === null)) {
        void useCartStore.persist.rehydrate();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      <SmoothScrollProvider>
        <CartHydrator />
        {children}
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
