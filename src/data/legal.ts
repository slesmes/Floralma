import { FREE_SHIPPING_CITIES, NATIONAL_SHIPPING_RATE } from "@/lib/shipping";
import { formatCurrency } from "@/lib/utils";

/**
 * Páginas legales. TODO: el contenido es una ESTRUCTURA PROVISIONAL que debe
 * ser redactada/validada por Floralma y su asesoría legal.
 */
export interface LegalPage {
  slug: string;
  title: string;
  sections: Array<{ heading: string; body: string }>;
}

const pending = "Contenido pendiente de redacción por parte de Floralma.";

export const legalPages: LegalPage[] = [
  {
    slug: "terminos",
    title: "Términos y condiciones",
    sections: [
      { heading: "Objeto", body: pending },
      { heading: "Productos y precios", body: pending },
      { heading: "Pedidos y pagos", body: pending },
      { heading: "Contacto", body: pending },
    ],
  },
  {
    slug: "privacidad",
    title: "Política de privacidad",
    sections: [
      { heading: "Responsable del tratamiento", body: pending },
      { heading: "Datos que recopilamos", body: pending },
      { heading: "Finalidad del tratamiento", body: pending },
      { heading: "Derechos del titular", body: pending },
    ],
  },
  {
    slug: "envios",
    title: "Envíos y devoluciones",
    sections: [
      { heading: "Cobertura y tiempos de entrega", body: pending },
      {
        heading: "Costos de envío",
        body: `Envío a cualquier municipio de Colombia: ${formatCurrency(NATIONAL_SHIPPING_RATE)} por pedido. Las entregas en ${FREE_SHIPPING_CITIES} no tienen costo de envío.`,
      },
      { heading: "Cambios y devoluciones", body: pending },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((p) => p.slug === slug);
}
