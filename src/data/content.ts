/* ──────────────────────────────────────────────────────────────
   Contenido editorial de la home.
   - Frases marcadas `source: "instagram"` fueron publicadas por la marca.
   - Bloques con `isPlaceholder: true` son TEXTO PROVISIONAL: deben ser
     reemplazados por la historia real que entregue Floralma.
   ────────────────────────────────────────────────────────────── */

export const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Nuestros cafés", href: "/cafes" },
  { label: "Nuestra historia", href: "/#historia" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const heroContent = {
  eyebrow: "Café de Supía · Caldas, Colombia",
  titleLines: ["Desde el", "corazón dulce", "de Colombia"],
  body: "Café tostado, producido en las montañas de Supía, Caldas. En grano o molido, para que cada taza empiece en el origen.",
  primaryCta: { label: "Descubrir nuestros cafés", href: "/cafes" },
  secondaryCta: { label: "Nuestra historia", href: "/#historia" },
};

/** Datos reales del empaque para contadores. */
export const originFacts = [
  { value: 1602, suffix: "", unit: "m.s.n.m.", label: "Altitud de cultivo" },
  { value: 100, suffix: "%", unit: "", label: "Café de origen" },
  { value: 2022, suffix: "", unit: "", label: "Desde", prefix: "Est." },
] as const;

export const originStatement =
  "Floralma es café de Supía, Caldas: variedad Castillo cultivada a 1602 metros sobre el nivel del mar, tostado con cuidado y empacado para llegar a tu mesa desde el corazón dulce de Colombia.";

export const storyContent = {
  eyebrow: "Nuestra historia",
  title: ["Una familia,", "una finca,", "un café"],
  quote: {
    text: "Hay quienes viajan para conocer una finca de café, y hay quienes tenemos la dicha de llamarla hogar.",
    source: "instagram" as const,
  },
  /** Texto entregado por Floralma. */
  paragraphs: [
    "Detrás de cada grano de café seleccionado hay una historia familiar donde todo se hace con el alma y el corazón.",
    "Desde la recolección de las cerezas en la finca hasta la transformación del café tostado, el proceso involucra la unión, el cuidado y las manos de una familia que plasma su identidad en cada taza.",
  ],
  isPlaceholder: false,
  photo: {
    src: "/images/familia-floralma.jpg",
    alt: "La familia Floralma con sombreros aguadeños posando en el patio de secado de la finca, con sacos de café y montañas al fondo",
    width: 640,
    height: 640,
  },
};

export interface Recognition {
  id: string;
  year: string;
  title: string;
  awardedBy: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number };
}

/**
 * Reconocimientos. ⚠️ CONTENIDO PROVISIONAL: textos de ejemplo e imágenes de
 * referencia. Reemplazar con la información y fotos reales de cada premio y
 * poner `isPlaceholder: false`. El primer elemento se muestra destacado.
 */
export const recognitionsContent: {
  eyebrow: string;
  title: [string, string];
  intro: string;
  isPlaceholder: boolean;
  items: Recognition[];
} = {
  eyebrow: "Reconocimientos",
  title: ["Un café", "que deja huella"],
  intro: "Los reconocimientos que ha recibido Floralma por su café y por el trabajo de su familia.",
  isPlaceholder: true,
  items: [
    {
      id: "reconocimiento-1",
      year: "Año",
      title: "Nombre del reconocimiento",
      awardedBy: "Entidad que otorga el premio",
      description: "Breve descripción del reconocimiento: categoría, puesto obtenido o motivo del premio.",
      image: { src: "/images/reconocimientos/referencia-1.jpg", alt: "Imagen de referencia: entrega de un reconocimiento en un auditorio", width: 512, height: 640 },
    },
    {
      id: "reconocimiento-2",
      year: "Año",
      title: "Nombre del reconocimiento",
      awardedBy: "Entidad que otorga el premio",
      description: "Breve descripción del reconocimiento.",
      image: { src: "/images/reconocimientos/referencia-2.jpg", alt: "Imagen de referencia: degustación de café en un evento", width: 640, height: 360 },
    },
    {
      id: "reconocimiento-3",
      year: "Año",
      title: "Nombre del reconocimiento",
      awardedBy: "Entidad que otorga el premio",
      description: "Breve descripción del reconocimiento.",
      image: { src: "/images/reconocimientos/referencia-3.jpg", alt: "Imagen de referencia: participación en una feria de cafés especiales", width: 360, height: 640 },
    },
    {
      id: "reconocimiento-4",
      year: "Año",
      title: "Nombre del reconocimiento",
      awardedBy: "Entidad que otorga el premio",
      description: "Breve descripción del reconocimiento.",
      image: { src: "/images/reconocimientos/referencia-4.jpg", alt: "Imagen de referencia: panel y asistentes en un evento cafetero", width: 360, height: 640 },
    },
  ],
};

export const galleryImages = [
  { src: "/images/flor-cafe.jpg", alt: "Flor blanca del cafeto entre hojas verdes", width: 640, height: 510, caption: "Flor del cafeto" },
  { src: "/images/hojas-cafeto.jpg", alt: "Hojas de cafeto y cerezas verdes en la rama", width: 360, height: 640, caption: "Cafetal" },
  { src: "/images/cafeto-floracion.jpg", alt: "Rama de cafeto con botones florales contra el cielo", width: 361, height: 640, caption: "Floración" },
  { src: "/images/supia-caldas.jpg", alt: "Fachada amarilla de la iglesia de Supía, Caldas", width: 640, height: 480, caption: "Supía, Caldas" },
  { src: "/images/brote-cafe.jpg", alt: "Mano sosteniendo un brote de café con montañas de fondo", width: 370, height: 493, caption: "Cuidado a mano" },
  { src: "/images/tostion.jpg", alt: "Café recién tostado cayendo a la bandeja de enfriamiento de la tostadora", width: 361, height: 640, caption: "Tostión" },
];

export const experienceContent = {
  eyebrow: "Dos maneras de disfrutarlo",
  title: "Elige cómo llega a tu taza",
  options: [
    {
      grind: "grano" as const,
      title: "En grano",
      kicker: "Para quienes muelen en casa",
      body: "Recibe el grano entero tostado y muélelo justo antes de preparar, ajustando la molienda a tu método favorito.",
      image: { src: "/images/tostion.jpg", alt: "Granos de café recién tostados en la bandeja de enfriamiento", width: 361, height: 640 },
      steps: ["Elige tu tamaño de bolsa", "Muele al momento", "Prepara a tu gusto"],
    },
    {
      grind: "molido" as const,
      title: "Molido",
      kicker: "Listo para preparar",
      body: "Abre la bolsa y prepara. Por cada 100 ml de agua a 90 °C, 10 g de café molido; revuelve y deja en infusión de 10 a 15 minutos.",
      image: { src: "/images/taza-cafe.jpg", alt: "Café sirviéndose en una taza blanca junto a una bolsa Floralma", width: 359, height: 640 },
      steps: ["Elige tu tamaño de bolsa", "Abre y dosifica", "Disfruta tu taza"],
    },
  ],
};

/**
 * Características del producto tomadas de la etiqueta oficial.
 * Para añadir beneficios comerciales (envíos, suscripciones, etc.) agrega
 * elementos aquí cuando el negocio los confirme.
 */
export const benefits: Array<{ icon: "origin" | "mountain" | "leaf" | "flame" | "cup" | "bag"; title: string; body: string }> = [
  { icon: "origin", title: "100 % café de origen", body: "Un solo origen: las montañas de Supía, Caldas." },
  { icon: "mountain", title: "Cultivado a 1602 m.s.n.m.", body: "La altitud registrada en cada una de nuestras bolsas." },
  { icon: "leaf", title: "Variedad Castillo", body: "Variedad colombiana, cultivada en nuestra región." },
  { icon: "flame", title: "Tostión media · medio alta", body: "Notas de caña intensa, acidez media y cuerpo afrutado-cítrico." },
  { icon: "bag", title: "Grano o molido, cuatro tamaños", body: "Bolsas de 125 g, 250 g, 500 g y 2,5 kg según tu consumo." },
];

export const finalCta = {
  lines: ["La vida es muy corta", "para perderse de los", "mejores sabores"],
  body: "de un buen café. Empieza hoy.",
  cta: { label: "Comprar Café Floralma", href: "/cafes" },
};

export const legalLinks = [
  { label: "Términos y condiciones", href: "/legal/terminos" },
  { label: "Política de privacidad", href: "/legal/privacidad" },
  { label: "Envíos y devoluciones", href: "/legal/envios" },
] as const;
