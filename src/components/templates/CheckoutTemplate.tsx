import { Container } from "@/components/atoms/Container";
import { CheckoutForm } from "@/components/organisms/CheckoutForm";
import { PageHeader } from "@/components/organisms/PageHeader";

export function CheckoutTemplate() {
  return (
    <>
      <PageHeader
        eyebrow="Finalizar compra"
        breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Bolsa", href: "/carrito" }, { label: "Checkout" }]}
        title="Datos de tu pedido"
      />
      <section aria-label="Formulario de pedido" className="bg-crema pb-28 sm:pb-36">
        <Container>
          <CheckoutForm />
        </Container>
      </section>
    </>
  );
}
