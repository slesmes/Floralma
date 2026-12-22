import type {
  GrindOption,
  GrindType,
  Product,
  ProductVariant,
  SizeGrams,
  SizeOption,
} from "@/types/product";

/* ──────────────────────────────────────────────────────────────
   Catálogo central de Floralma.
   La ficha técnica proviene del empaque publicado en Instagram.
   Precios oficiales entregados por Floralma (COP, iguales para grano y molido).
   ────────────────────────────────────────────────────────────── */

export const GRIND_OPTIONS: Record<GrindType, GrindOption> = {
  grano: {
    id: "grano",
    label: "Café en grano",
    shortLabel: "En grano",
    description: "Grano entero tostado, para moler justo antes de preparar.",
  },
  molido: {
    id: "molido",
    label: "Café molido",
    shortLabel: "Molido",
    description: "Listo para preparar en casa, sin necesidad de molino.",
  },
};

export const SIZE_OPTIONS: Record<SizeGrams, SizeOption> = {
  125: { grams: 125, label: "125 g" },
  250: { grams: 250, label: "250 g" },
  500: { grams: 500, label: "500 g" },
  2500: { grams: 2500, label: "2,5 kg" },
};

/** Precio por tamaño en COP. */
const PRICE_BY_SIZE: Record<SizeGrams, number> = {
  125: 15000,
  250: 21000,
  500: 40000,
  2500: 150000,
};

function buildVariants(
  slug: string,
  grinds: GrindType[],
  sizes: SizeGrams[],
  priceBySize: Record<SizeGrams, number | null>,
): ProductVariant[] {
  return grinds.flatMap((grind) =>
    sizes.map((grams) => ({
      sku: `${slug}-${grind}-${grams}`,
      grind,
      grams,
      price: { amount: priceBySize[grams], currency: "COP" as const },
      available: true,
    })),
  );
}

const FLORALMA_SLUG = "cafe-floralma-supia";

export const products: Product[] = [
  {
    slug: FLORALMA_SLUG,
    name: "Café Floralma",
    subtitle: "Café de Supía · Caldas",
    shortDescription:
      "Café de origen cultivado a 1602 m.s.n.m. en Supía, Caldas. Variedad Castillo, tostión media.",
    description: [
      "Café tostado, producido en las montañas del corazón dulce de Colombia: Supía, Caldas.",
      "Elige cómo quieres recibirlo —en grano o molido— y el tamaño de bolsa que mejor se adapte a tu rutina.",
    ],
    attributes: [
      { label: "Variedad", value: "Castillo" },
      { label: "Altitud", value: "1602 m.s.n.m." },
      { label: "Nivel de tostión", value: "Medio · Medio alto" },
      { label: "Ingredientes", value: "100 % café de origen" },
      { label: "Origen", value: "Supía, Caldas, Colombia" },
    ],
    tastingNotes: "Acidez media, sabor a caña intenso, cuerpo medio, afrutado-cítrico.",
    preparation:
      "Por cada 100 ml de agua caliente (90 °C), vierte 10 g de café molido. Revuelve con una cuchara y deja en infusión de 10 a 15 minutos.",
    storage:
      "Conserva el empaque en un recipiente hermético, protegido de la luz, en un lugar seco y fresco.",
    images: [
      {
        src: "/images/empaque-floralma.jpeg",
        alt: "Bolsa blanca de Café Floralma con etiqueta naranja sobre fondo naranja con ilustración botánica",
        width: 1280,
        height: 1280,
      },
      {
        src: "/images/cerezas-cafe.jpg",
        alt: "Manos sosteniendo cerezas de café rojas recién cosechadas",
        width: 1080,
        height: 1080,
      },
      {
        src: "/images/taza-cafe.jpg",
        alt: "Taza de café junto a una bolsa Floralma sobre granos de café",
        width: 736,
        height: 1312,
      },
    ],
    grinds: ["grano", "molido"],
    sizes: [125, 250, 500, 2500],
    variants: buildVariants(FLORALMA_SLUG, ["grano", "molido"], [125, 250, 500, 2500], PRICE_BY_SIZE),
    defaultGrind: "molido",
    defaultSize: 250,
    seo: {
      title: "Café Floralma de Supía, Caldas · En grano o molido",
      description:
        "Café de origen de Supía, Caldas. Variedad Castillo cultivada a 1602 m.s.n.m. Disponible en grano o molido en 125 g, 250 g, 500 g y 2,5 kg.",
    },
  },
];

/* ───────────── Selectores de catálogo ───────────── */

export function getProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getVariant(
  product: Product,
  grind: GrindType,
  grams: SizeGrams,
): ProductVariant | undefined {
  return product.variants.find((v) => v.grind === grind && v.grams === grams);
}

/**
 * Entradas de catálogo: una tarjeta por producto y presentación, para que
 * grano y molido se descubran por separado sin duplicar datos.
 */
export interface CatalogEntry {
  key: string;
  product: Product;
  grind: GrindType;
}

export function getCatalogEntries(): CatalogEntry[] {
  return products.flatMap((product) =>
    product.grinds.map((grind) => ({ key: `${product.slug}-${grind}`, product, grind })),
  );
}

export function buildSku(slug: string, grind: GrindType, grams: SizeGrams): string {
  return `${slug}-${grind}-${grams}`;
}
