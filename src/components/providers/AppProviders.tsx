"use client";

import { MotionConfig } from "motion/react";
import { type ReactNode, useEffect } from "react";
import { useCartStore } from "@/store/cart-store";
import { useOrderStore } from "@/store/order-store";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

function CartHydrator() {
  useEffect(() => {
    // El pedido va primero: cuando el carrito marca `hydrated`, el último pedido ya está leído.
    void useOrderStore.persist.rehydrate();
    void useCartStore.persist.rehydrate();

    // Sincroniza pestañas: si otra pestaña cambia el carrito o envía un pedido, se relee para no pisar sus cambios.
    const cartKey = useCartStore.persist.getOptions().name;
    const orderKey = useOrderStore.persist.getOptions().name;
    const onStorage = (e: StorageEvent) => {
      if (e.storageArea !== window.localStorage) return;
      if (e.key === orderKey || e.key === null) void useOrderStore.persist.rehydrate();
      if (e.key === cartKey || e.key === null) void useCartStore.persist.rehydrate();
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
