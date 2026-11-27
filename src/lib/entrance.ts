import type { CSSProperties } from "react";

/**
 * Animación de entrada en CSS (ver keyframes `hero-*` en globals.css).
 * Se ejecuta desde el HTML inicial, sin depender de la hidratación.
 * Usar junto con la clase `hero-anim` (desactivada con movimiento reducido).
 */
export function entrance(
  name: string,
  duration: number,
  delay = 0,
  options: { easing?: string; fill?: "backwards" | "both" } = {},
): CSSProperties {
  const { easing = "var(--ease-floral)", fill = "backwards" } = options;
  return { animation: `${name} ${duration}s ${easing} ${delay}s ${fill}` };
}
