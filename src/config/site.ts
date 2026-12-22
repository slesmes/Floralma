/**
 * Configuración central de la marca.
 * Fuente: perfil de Instagram @floralma_cafe y piezas gráficas publicadas allí.
 * Todo lo marcado con `TODO` debe ser confirmado por el negocio.
 */
export const siteConfig = {
  name: "Floralma",
  legalName: "Floralma Café", // TODO: confirmar razón social
  /** Titular del comercio (persona natural), usada en los documentos legales. */
  owner: {
    name: "Alma Jannin León Marulanda",
    /** NIT de persona natural: número de cédula + dígito de verificación. */
    nit: "1.060.586.540-1",
  },
  tagline: "Café de Supía",
  claim: "Desde el corazón dulce de Colombia",
  description:
    "Café tostado, producido en las montañas del corazón dulce de Colombia: Supía, Caldas. Disponible en grano o molido, en bolsas de 125 g, 250 g, 500 g y 2,5 kg.",
  // TODO: reemplazar por el dominio definitivo
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://floralma.co",
  locale: "es_CO",
  established: 2022,

  location: {
    farm: "Finca Las Brisas",
    vereda: "La Loma",
    town: "Supía",
    region: "Caldas",
    country: "Colombia",
    /** Punto exacto en Google Maps. Con `null` no se muestran ni el enlace ni el mapa. */
    coordinates: { lat: 5.47602, lng: -75.67295 } as { lat: number; lng: number } | null,
  },

  contact: {
    phoneDisplay: "315 646 1481",
    phoneE164: "+573156461481",
    whatsappNumber: "573156461481",
    whatsappShortLink: "https://wa.link/u23v7q",
    email: "floralmacafe@gmail.com" as string | null,
  },

  schedule: [
    { days: "Lunes a viernes", hours: "8:00 a. m. – 7:00 p. m." },
    { days: "Sábados y domingos", hours: "9:00 a. m. – 6:00 p. m." },
  ],

  /** Redes configurables: deja `href: null` para ocultarla. */
  social: [
    { id: "instagram", label: "Instagram", handle: "@floralma_cafe", href: "https://www.instagram.com/floralma_cafe/" },
    { id: "whatsapp", label: "WhatsApp", handle: "315 646 1481", href: "https://wa.link/u23v7q" },
    { id: "facebook", label: "Facebook", handle: "", href: null },
    { id: "tiktok", label: "TikTok", handle: "", href: null },
  ] as const,

  commerce: {
    currency: "COP" as const,
    /**
     * Si los precios fueran provisionales, ponlo en `true` y la interfaz lo
     * indicará (y los datos estructurados omitirán las ofertas).
     */
    pricesArePlaceholder: false,
    /** Envíos: tarifa única nacional, salvo los municipios con entrega sin costo. */
    shipping: {
      nationalRate: 18000,
      freeIn: [
        { department: "Caldas", city: "Manizales" },
        { department: "Caldas", city: "Supía" },
      ],
    },
    /** Pasarela de pago: aún no integrada (ver src/lib/payments). */
    paymentProvider: null as string | null,
  },
} as const;

export type SocialId = (typeof siteConfig.social)[number]["id"];
