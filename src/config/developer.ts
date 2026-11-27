/**
 * Créditos de desarrollo que aparecen en el pie de página.
 * Edita aquí el nombre, la marca y el WhatsApp de contacto del desarrollador.
 */
export const developerConfig = {
  /** Nombre que firma el sitio. */
  name: "Santiago Lesmes Marín",
  /** Marca o estudio (opcional). Si existe, se muestra en lugar del nombre. */
  brand: null as string | null,
  eyebrow: "Desarrollo web",
  headline: "¿Te gustaría tener una página web para tu negocio?",
  description: "Creo experiencias digitales y páginas web modernas para marcas y negocios.",
  cta: {
    label: "¿Tienes un proyecto en mente? Hablemos.",
    /** Número en formato internacional, sin “+” ni espacios. */
    whatsappNumber: "573117752691",
    /** Mensaje prellenado al abrir WhatsApp. */
    message: "Hola Santiago, vi la página web de Floralma y tengo un proyecto en mente.",
  },
} as const;
