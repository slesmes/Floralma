import { Container } from "@/components/atoms/Container";
import { PageHeader } from "@/components/organisms/PageHeader";
import { ShoppingCart } from "@/components/organisms/ShoppingCart";

export function CartTemplate() {
  return (
    <>
      <PageHeader
        eyebrow="Tu compra"
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Bolsa" }]}
        title={
          <>
            Tu <em className="font-normal text-naranja-hondo">bolsa</em>
          </>
        }
      />
      <section aria-label="Productos de la bolsa" className="bg-crema pb-28 sm:pb-36">
        <Container>
          <ShoppingCart />
        </Container>
      </section>
    </>
  );
}
