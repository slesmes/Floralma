import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/atoms/Button";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";

export default function NotFound() {
  return (
    <section
      data-surface="naranja"
      className="grain relative flex min-h-[85svh] items-center justify-center overflow-hidden bg-naranja px-6 pt-24 text-center text-tueste"
    >
      <CoffeeBranch className="pointer-events-none absolute -left-20 bottom-0 w-[24rem] text-tinta/30" />
      <div className="relative z-10 flex flex-col items-center">
        <p className="font-display text-[clamp(6rem,4rem+10vw,14rem)] font-medium leading-none tracking-[-0.05em] text-crema">404</p>
        <h1 className="mt-4 font-display text-3xl">Este camino no lleva a la finca</h1>
        <p className="mt-3 max-w-md">La página que buscas no existe o cambió de lugar.</p>
        <ButtonLink href="/" variant="cream" size="lg" className="mt-10" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
          Volver al inicio
        </ButtonLink>
      </div>
    </section>
  );
}
