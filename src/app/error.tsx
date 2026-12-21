"use client"; // Los límites de error deben ser Client Components.

import { ArrowRight, RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { Button, ButtonAnchor, ButtonLink } from "@/components/atoms/Button";
import { SocialIcon } from "@/components/atoms/Icon";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Error inesperado al mostrar una página. La navbar, el pie y la bolsa siguen
 * visibles (están en el layout raíz), así que el cliente no pierde su pedido.
 * Los errores del propio layout raíz los atiende `global-error.tsx`.
 */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Sin servicio de monitoreo todavía: al menos queda en la consola del navegador.
    console.error(error);
  }, [error]);

  return (
    <section
      aria-labelledby="error-title"
      className="relative flex min-h-[85svh] items-center justify-center overflow-hidden bg-crema px-6 pb-20 pt-32 text-center"
    >
      <CoffeeBranch className="pointer-events-none absolute -right-20 bottom-0 w-[24rem] -scale-x-100 text-tinta/15" />
      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-naranja-hondo">Algo salió mal</p>
        <h1 id="error-title" className="mt-4 font-display text-4xl sm:text-5xl">
          Se nos regó el café
        </h1>
        <p className="mt-4 text-cafe-suave">
          Esta página tuvo un problema al cargar. Tu bolsa sigue guardada: intenta de nuevo y, si el error continúa,
          escríbenos y te ayudamos con tu pedido.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={() => retry()} iconLeft={<RotateCcw className="relative h-4 w-4" aria-hidden />}>
            Intentar de nuevo
          </Button>
          <ButtonLink href="/" variant="outline" size="lg" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
            Volver al inicio
          </ButtonLink>
        </div>
        <ButtonAnchor
          href={buildWhatsAppUrl("¡Hola Floralma! Tuve un problema en la tienda en línea y necesito ayuda con mi pedido.")}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="sm"
          className="mt-4"
          iconLeft={<SocialIcon id="whatsapp" className="relative h-4 w-4" />}
        >
          Escribir por WhatsApp
        </ButtonAnchor>
      </div>
    </section>
  );
}
