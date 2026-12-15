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
  { label: "Reconocimientos", href: "/#reconocimientos" },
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
 * Reconocimientos entregados por Floralma. El primer elemento se muestra
 * destacado; en las descripciones, una línea en blanco (\n\n) separa párrafos.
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
  isPlaceholder: false,
  items: [
    {
      id: "reconocimiento-1",
      year: "2022",
      title: "Reto de Emprendedores 2022",
      awardedBy: "Gobierno de Caldas",
      description: "De un sueño de dos meses a ganadores departamentales.\n\nEn 2022, cuando nuestra marca (entonces llamada Alma de Café) llevaba apenas dos meses en el mercado, dimos un salto de fe. Sin experiencia previa en diseño, logos o negocios, pero con la certeza de tener un café extraordinario, aceptamos el reto de inscribirnos en la primera edición de Caldas Joven (Reto de Emprendedores 2022).\n\nCompetimos junto a emprendimientos de todo el departamento. Superamos cada filtro hasta llegar a la gran final, donde presentamos nuestro pitch y defendimos nuestra esencia frente a inversionistas y jurados. Ganar este reconocimiento y obtener el capital semilla para impulsar nuestra marca fue la confirmación que necesitábamos: aunque apenas estábamos aprendiendo el camino empresarial, nuestra pasión y la calidad de nuestro café nos estaban llevando por el rumbo correcto.",
      image: { src: "/images/reconocimientos/referencia-2.jpeg", alt: "Equipo de Floralma con el cheque simbólico de 1.500.000 pesos y el trofeo del Reto de Emprendedores 2022 del Gobierno de Caldas", width: 720, height: 720 },
    },
    {
      id: "reconocimiento-2",
      year: "2024",
      title: "Reconocimiento Nacional: Caficultora emprendedora más joven de Colombia",
      awardedBy: "Federación Nacional de Cafeteros",
      description: "La Federación Nacional de Cafeteros premió nuestra labor en la categoría Proyecto de Vida, un logro que nos llevó a ser portada nacional como ejemplo de juventud, transformación y diversificación cafetera. Este reconocimiento honra el trabajo en equipo con mis padres y hermanos, demostrando que el empalme generacional es el motor del campo colombiano. Hoy, Floralma no solo lleva mi nombre, sino la esencia de una nueva generación que apuesta por el territorio con el alma en cada grano.",
      image: { src: "/images/reconocimientos/referencia-1.jpg", alt: "Alma Jannin León recibe la placa Proyecto de Vida de la Federación Nacional de Cafeteros en un auditorio en Bogotá", width: 1440, height: 1800 },
    },
    {
      id: "reconocimiento-3",
      year: "2021",
      title: "El origen de Floralma",
      awardedBy: "Comité de Cafeteros de Caldas",
      description: "Todo lo hecho con el alma da grandes frutos.\n\nLa historia de Floralma comenzó en 2021, en nuestra Finca Las Brisas (Supía, Caldas). Ese año, el Comité de Cafeteros de Caldas reconoció el trabajo de nuestro padre, Norbeiro León, y de toda nuestra familia, otorgándonos un puntaje excepcional de 87.65 puntos en nuestra Variedad Castillo de proceso lavado.\n\nEse logro fue el reflejo de casi 10 años de aprendizaje empírico, esfuerzo diario y amor por la tierra. Cuando le preguntaron a mi papá cuál había sido el secreto detrás de una taza tan especial, su respuesta se convirtió en el lema que hoy define nuestra marca: «Todo lo que se hace con el alma y con el corazón siempre tiene grandes resultados».\n\nAsí nació Floralma: para llevar a tu taza la tradición de nuestras montañas y el verdadero amor hecho sabor.",
      image: { src: "/images/reconocimientos/referencia-3.jpeg", alt: "Pieza Caldas Cafés de Alta Calidad del Comité de Cafeteros con la familia de Norbeiro de Jesús León Trejos y los datos de la Finca Las Brisas en Supía", width: 558, height: 471 },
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
