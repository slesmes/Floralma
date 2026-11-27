import { siteConfig } from "@/config/site";

/** Construye un enlace de WhatsApp con mensaje prellenado. */
export function buildWhatsAppUrl(message: string, number: string = siteConfig.contact.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
