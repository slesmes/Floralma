import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/atoms/JsonLd";
import { PageLoading } from "@/components/molecules/PageLoading";
import { ProductDetailTemplate } from "@/components/templates/ProductDetailTemplate";
import { getProductBySlug, getProducts } from "@/data/products";
import { productJsonLd } from "@/lib/structured-data";

// Exportación estática: solo existen los slugs generados en el build; el resto es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cafes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Café no encontrado" };
  const image = product.images[0];
  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: `/cafes/${product.slug}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
  };
}

async function ProductContent({ params }: { params: PageProps<"/cafes/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <ProductDetailTemplate product={product} />
    </>
  );
}

export default function ProductDetailPage({ params }: PageProps<"/cafes/[slug]">) {
  return (
    <Suspense fallback={<PageLoading label="Cargando café…" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}
