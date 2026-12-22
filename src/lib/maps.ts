import { siteConfig } from "@/config/site";

const { coordinates } = siteConfig.location;
const point = coordinates ? `${coordinates.lat},${coordinates.lng}` : null;

/** Abre el punto en Google Maps (en el celular, en la app si está instalada). */
export const mapsUrl = point ? `https://www.google.com/maps/search/?api=1&query=${point}` : null;

/** Mapa incrustable con el marcador. Su dominio debe estar en `frame-src` (public/_headers). */
export const mapsEmbedUrl = point ? `https://www.google.com/maps?q=${point}&z=15&hl=es&output=embed` : null;
