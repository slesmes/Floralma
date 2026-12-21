"use client"; // Los límites de error deben ser Client Components.

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/atoms/Button";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { fontVariables } from "./fonts";
import "./globals.css";

/**
 * Último recurso: se muestra cuando falla el propio layout raíz (navbar, pie,
 * proveedores). Reemplaza al layout, por eso trae su `<html>`, estilos y fuentes,
 * y "Volver al inicio" recarga la página completa en lugar de navegar en el cliente.
 */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="es-CO" className={fontVariables}>
      <body className="min-h-dvh">
        <title>{`Algo salió mal · ${siteConfig.name}`}</title>
        <main
          data-surface="naranja"
          className="grain relative flex min-h-dvh items-center justify-center overflow-hidden bg-naranja px-6 py-20 text-center text-tueste"
        >
          <div className="relative z-10 flex max-w-xl flex-col items-center">
            <p className="font-display text-2xl text-crema">{siteConfig.name}</p>
            <h1 className="mt-8 font-display text-4xl sm:text-5xl">Se nos regó el café</h1>
            <p className="mt-4">
              La tienda tuvo un problema al cargar. Intenta de nuevo en un momento; si continúa, escríbenos y te
              ayudamos con tu pedido.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button variant="cream" size="lg" onClick={() => retry()} iconLeft={<RotateCcw className="relative h-4 w-4" aria-hidden />}>
                Intentar de nuevo
              </Button>
              {/* Recarga completa (no navegación del cliente) por si el error venía del estado de la app. */}
              <Button
                variant="outline-light"
                size="lg"
                // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a propósito: el layout raíz falló y conviene reiniciar la app.
                onClick={() => window.location.assign("/")}
              >
                Volver al inicio
              </Button>
            </div>
            <a
              href={buildWhatsAppUrl("¡Hola Floralma! Tuve un problema en la tienda en línea y necesito ayuda con mi pedido.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 text-sm font-medium underline underline-offset-4"
            >
              Escribir por WhatsApp · {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
