import type { Metadata } from "next";
import { ProductListingTemplate } from "@/components/templates/ProductListingTemplate";
import { getCatalogEntries } from "@/data/products";

export const metadata: Metadata = {
  title: "Nuestros cafés",
  description: "Compra Café Floralma de Supía, Caldas, en grano o molido. Bolsas de 125 g, 250 g, 500 g y 2,5 kg.",
  alternates: { canonical: "/cafes" },
};

export default function ProductsPage() {
  return <ProductListingTemplate entries={getCatalogEntries()} />;
}
