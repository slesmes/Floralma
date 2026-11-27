/** Tipo de molienda / presentación del café. */
export type GrindType = "grano" | "molido";

/** Tamaños de bolsa disponibles, en gramos. */
export type SizeGrams = 125 | 250 | 500 | 2500;

export interface GrindOption {
  id: GrindType;
  label: string;
  shortLabel: string;
  description: string;
}

export interface SizeOption {
  grams: SizeGrams;
  label: string;
}

/** Precio de una variante concreta. `null` = aún no definido por el negocio. */
export interface VariantPrice {
  amount: number | null;
  currency: "COP";
}

export interface ProductVariant {
  /** SKU estable: `${slug}-${grind}-${grams}` */
  sku: string;
  grind: GrindType;
  grams: SizeGrams;
  price: VariantPrice;
  available: boolean;
}

export interface ProductAttribute {
  label: string;
  value: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product {
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  description: string[];
  /** Ficha técnica tomada del empaque. */
  attributes: ProductAttribute[];
  tastingNotes: string;
  preparation: string;
  storage: string;
  images: ProductImage[];
  grinds: GrindType[];
  sizes: SizeGrams[];
  variants: ProductVariant[];
  defaultGrind: GrindType;
  defaultSize: SizeGrams;
  seo: {
    title: string;
    description: string;
  };
}
