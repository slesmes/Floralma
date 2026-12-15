import { siteConfig } from "@/config/site";
import type { Product } from "@/types/product";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg`,
    slogan: siteConfig.claim,
    foundingDate: String(siteConfig.established),
    telephone: siteConfig.contact.phoneE164,
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.town,
      addressRegion: siteConfig.location.region,
      addressCountry: "CO",
    },
    sameAs: siteConfig.social.filter((s) => s.href && s.id === "instagram").map((s) => s.href),
  };
}

/**
 * Datos de producto. Las ofertas (precio) solo se publican cuando los
 * precios son reales (`pricesArePlaceholder === false`).
 */
export function productJsonLd(product: Product) {
  const base = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seo.description,
    image: product.images.map((i) => `${siteConfig.url}${i.src}`),
    brand: { "@type": "Brand", name: siteConfig.name },
    url: `${siteConfig.url}/cafes/${product.slug}`,
    additionalProperty: product.attributes.map((a) => ({ "@type": "PropertyValue", name: a.label, value: a.value })),
  };

  if (siteConfig.commerce.pricesArePlaceholder) return base;

  const priced = product.variants.filter((v) => v.price.amount !== null);
  if (priced.length === 0) return base;
  return {
    ...base,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: siteConfig.commerce.currency,
      lowPrice: Math.min(...priced.map((v) => v.price.amount as number)),
      highPrice: Math.max(...priced.map((v) => v.price.amount as number)),
      offerCount: priced.length,
    },
  };
}
