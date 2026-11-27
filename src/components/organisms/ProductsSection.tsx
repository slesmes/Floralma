import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { getCatalogEntries } from "@/data/products";
import { ProductGrid } from "./ProductGrid";

export function ProductsSection() {
  const entries = getCatalogEntries();
  return (
    <section id="cafes" aria-labelledby="cafes-title" className="relative bg-papel py-28 sm:py-36">
      <Container>
        <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <SectionHeading
            id="cafes-title"
            eyebrow="Nuestros cafés"
            title={
              <>
                Un mismo origen, <em className="font-normal text-naranja-hondo">a tu manera</em>
              </>
            }
            intro="Elige la presentación —en grano o molido— y el tamaño de tu bolsa: 125 g, 250 g, 500 g o 2,5 kg."
          />
          <ButtonLink href="/cafes" variant="outline" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />} className="self-start lg:self-auto">
            Ver catálogo completo
          </ButtonLink>
        </div>
        <ProductGrid entries={entries} />
      </Container>
    </section>
  );
}
