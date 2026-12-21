"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/** Pasado este tiempo se deja de mostrar el último pedido enviado. */
const SENT_ORDER_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export interface SentOrder {
  /** Referencia `FL-aaaammdd-XXXX`, incluida en el mensaje de WhatsApp. */
  code: string;
  /** ISO 8601 del momento en que se abrió WhatsApp. */
  sentAt: string;
  total: number;
  itemCount: number;
  customerName: string;
  /** Mensaje exacto enviado, para poder reabrir WhatsApp con el mismo código. */
  message: string;
}

interface OrderState {
  lastOrder: SentOrder | null;
  markSent: (order: SentOrder) => void;
}

function isSentOrder(value: unknown): value is SentOrder {
  if (!value || typeof value !== "object") return false;
  const o = value as Record<string, unknown>;
  return (
    typeof o.code === "string" &&
    typeof o.sentAt === "string" &&
    typeof o.total === "number" &&
    typeof o.itemCount === "number" &&
    typeof o.customerName === "string" &&
    typeof o.message === "string"
  );
}

function isFresh(order: SentOrder) {
  const sentAt = Date.parse(order.sentAt);
  return Number.isFinite(sentAt) && Date.now() - sentAt < SENT_ORDER_TTL_MS;
}

/**
 * Último pedido enviado por WhatsApp. Permite mostrar la confirmación al volver
 * a /checkout y avisar antes de reenviar el mismo pedido.
 */
export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      lastOrder: null,
      markSent: (order) => set({ lastOrder: order }),
    }),
    {
      name: "floralma-last-order",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lastOrder: state.lastOrder }),
      merge: (persisted, current) => {
        const saved = (persisted as Partial<Pick<OrderState, "lastOrder">> | undefined)?.lastOrder;
        return { ...current, lastOrder: isSentOrder(saved) && isFresh(saved) ? saved : null };
      },
      // Se rehidrata junto al carrito, tras el montaje (ver AppProviders).
      skipHydration: true,
    },
  ),
);
