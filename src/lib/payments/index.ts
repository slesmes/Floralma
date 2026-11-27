import type { PaymentGateway } from "./types";

/**
 * Pasarela por defecto mientras no exista integración real.
 * NO simula pagos: responde explícitamente que no está configurada.
 */
const notConfiguredGateway: PaymentGateway = {
  id: "not-configured",
  async createCheckout() {
    return {
      status: "not_configured",
      message:
        "La pasarela de pagos en línea aún no está conectada. Puedes enviarnos tu pedido por WhatsApp y coordinamos el pago contigo.",
    };
  },
};

/** Punto único para conectar la pasarela real más adelante. */
export function getPaymentGateway(): PaymentGateway {
  return notConfiguredGateway;
}

export type { PaymentGateway, CheckoutOrder, CheckoutResult, CustomerDetails } from "./types";
