import Link from "next/link";
import { Container } from "@/components/atoms/Container";
import { BenefitsSection } from "@/components/organisms/BenefitsSection";
import { FinalCtaSection } from "@/components/organisms/FinalCtaSection";
import { ProductDetails } from "@/components/organisms/ProductDetails";
import type { Product } from "@/types/product";

export function ProductDetailTemplate({ product }: { product: Product }) {
  return (
    <>
      <section className="bg-crema pb-24 pt-32 sm:pb-32 sm:pt-36">
        <Container>
          <nav aria-label="Ruta de navegación" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-cafe-suave">
              <li>
                <Link href="/" className="underline-offset-4 hover:text-cafe hover:underline">
                  Inicio
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/cafes" className="underline-offset-4 hover:text-cafe hover:underline">
                  Nuestros cafés
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-cafe">
                {product.name}
              </li>
            </ol>
          </nav>
          <ProductDetails product={product} />
        </Container>
      </section>
      <BenefitsSection />
      <FinalCtaSection />
    </>
  );
}
