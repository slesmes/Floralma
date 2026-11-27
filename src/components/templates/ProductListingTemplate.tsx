import { Container } from "@/components/atoms/Container";
import { BenefitsSection } from "@/components/organisms/BenefitsSection";
import { ExperienceSection } from "@/components/organisms/ExperienceSection";
import { PageHeader } from "@/components/organisms/PageHeader";
import { ProductGrid } from "@/components/organisms/ProductGrid";
import type { CatalogEntry } from "@/data/products";

export function ProductListingTemplate({ entries }: { entries: CatalogEntry[] }) {
  return (
    <>
      <PageHeader
        eyebrow="Tienda"
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Nuestros cafés" }]}
        title={
          <>
            Nuestros <em className="font-normal text-naranja-hondo">cafés</em>
          </>
        }
        intro="Café de Supía, Caldas, en grano o molido. Cuatro tamaños de bolsa: 125 g, 250 g, 500 g y 2,5 kg."
      />
      <section aria-label="Productos" className="bg-crema pb-28 sm:pb-36">
        <Container>
          <ProductGrid entries={entries} />
        </Container>
      </section>
      <ExperienceSection />
      <BenefitsSection />
    </>
  );
}
