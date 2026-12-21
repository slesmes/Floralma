import type { ResolvedCartLine } from "@/types/cart";

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  department: string;
  city: string;
  address: string;
  notes?: string;
}

export interface CheckoutOrder {
  /** Referencia del pedido (`FL-aaaammdd-XXXX`); úsala como referencia de pago en la pasarela. */
  reference: string;
  customer: CustomerDetails;
  lines: ResolvedCartLine[];
  subtotal: number;
  /** Costo de envío según el municipio (0 = sin costo). */
  shipping: number;
  total: number;
  currency: "COP";
}

export type CheckoutResult =
  | { status: "redirect"; url: string }
  | { status: "not_configured"; message: string }
  | { status: "error"; message: string };

/**
 * Contrato que debe cumplir cualquier pasarela (Wompi, Mercado Pago, PayU,
 * Bold, etc.). Implementa esta interfaz y regístrala en `./index.ts`.
 */
export interface PaymentGateway {
  id: string;
  createCheckout(order: CheckoutOrder): Promise<CheckoutResult>;
}
