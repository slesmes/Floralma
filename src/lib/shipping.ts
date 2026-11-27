import { siteConfig } from "@/config/site";
import { isValidLocation } from "@/data/colombia";

const { nationalRate, freeIn } = siteConfig.commerce.shipping;

/** Municipios con envío sin costo, en texto ("Manizales y Supía"). */
export const FREE_SHIPPING_CITIES = new Intl.ListFormat("es", { type: "conjunction" }).format(freeIn.map((l) => l.city));

export const NATIONAL_SHIPPING_RATE = nationalRate;

/**
 * Costo de envío según el destino. Devuelve `null` mientras no haya un
 * departamento y municipio válidos seleccionados.
 */
export function getShippingCost(department?: string | null, city?: string | null): number | null {
  if (!department || !city || !isValidLocation(department, city)) return null;
  return freeIn.some((l) => l.department === department && l.city === city) ? 0 : nationalRate;
}
