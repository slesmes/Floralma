"use client";

import { MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/atoms/Button";

/** El botón desaparece al cargar el mapa: el foco pasa al mapa para no perderse. */
const focusMap = (el: HTMLIFrameElement | null) => el?.focus({ preventScroll: true });

/**
 * Mapa de Google que solo se carga si la persona lo pide: hasta el clic no hay ninguna
 * conexión con Google. La elección no se guarda. Si esto cambia, hay que actualizar la
 * política de privacidad (src/data/legal.ts).
 */
export function MapEmbed({ src, title }: { src: string; title: string }) {
  const [accepted, setAccepted] = useState(false);

  if (accepted) {
    return <iframe ref={focusMap} src={src} title={title} className="h-64 w-full rounded-2xl border border-crema/15" />;
  }

  return (
    <div className="flex min-h-64 w-full flex-col items-center justify-center gap-4 rounded-2xl border border-crema/15 bg-crema/5 p-5 text-center">
      <Button
        variant="cream"
        onClick={() => setAccepted(true)}
        aria-describedby="map-notice"
        iconLeft={<MapPin className="relative h-4 w-4" aria-hidden />}
      >
        Ver mapa de Google
      </Button>
      <p id="map-notice" className="max-w-xs text-xs leading-relaxed text-crema/75">
        Al verlo autorizas que tu navegador se conecte con Google, que puede recibir tu dirección IP y usar cookies. Más
        información en nuestra{" "}
        <Link href="/legal/privacidad" target="_blank" className="font-medium text-crema underline underline-offset-4">
          política de privacidad
        </Link>
        .
      </p>
    </div>
  );
}
