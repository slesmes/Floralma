import { siteConfig } from "@/config/site";
import { FREE_SHIPPING_CITIES, NATIONAL_SHIPPING_RATE } from "@/lib/shipping";
import { formatCurrency } from "@/lib/utils";

/**
 * Páginas legales. Las marcadas `provisional: true` aún son una ESTRUCTURA
 * PROVISIONAL que debe ser redactada/validada por Floralma y su asesoría legal.
 */
/** Bloque de contenido: párrafo, subtítulo o lista con viñetas. */
export type LegalBlock = string | { subheading: string } | { bullets: string[] };

export interface LegalSection {
  heading: string;
  /** Uno o varios párrafos, con subtítulos y listas intercaladas si hace falta. */
  body: string | LegalBlock[];
  /** Lista opcional que se muestra después de los párrafos. */
  items?: string[];
}

export interface LegalPage {
  slug: string;
  title: string;
  /** Muestra el aviso de "Documento provisional". */
  provisional: boolean;
  /** Fecha de la última actualización, en texto. */
  updatedAt?: string;
  intro?: string;
  sections: LegalSection[];
}

const pending = "Contenido pendiente de redacción por parte de Floralma.";

const { owner, contact, location } = siteConfig;
const instagram = siteConfig.social.find((s) => s.id === "instagram");
const brand = siteConfig.name.toUpperCase();
const ownerId = `${owner.name}, persona natural identificada con NIT ${owner.nit}`;
const address = `${location.farm}, vereda ${location.vereda}, ${location.town}, ${location.region}, ${location.country}`;
const emailLine = contact.email ? `, por correo electrónico a ${contact.email}` : "";
const contactLine = `WhatsApp y teléfono ${contact.phoneDisplay}${emailLine}${instagram ? `, o por Instagram ${instagram.handle}` : ""}`;
/** Canal escrito para ejercer los derechos de habeas data. */
const privacyChannel = contact.email
  ? `al correo ${contact.email} o por WhatsApp al ${contact.phoneDisplay}`
  : `por WhatsApp al ${contact.phoneDisplay}`;

export const legalPages: LegalPage[] = [
  {
    slug: "terminos",
    title: "Términos y condiciones",
    provisional: false,
    updatedAt: "17 de diciembre de 2026",
    intro: `Estos términos regulan el uso de este sitio web y la compra de los productos de ${siteConfig.name}. Te pedimos leerlos con atención antes de hacer tu pedido.`,
    sections: [
      {
        heading: "Quién vende",
        body: [
          `${siteConfig.name} es una marca de café de ${location.town}, ${location.region}. El comercio es operado por ${ownerId}, con domicilio en ${address}.`,
          `Puedes comunicarte con nosotros por ${contactLine}. En estos términos, “${siteConfig.name}”, “nosotros” o “la tienda” se refieren a la titular del comercio, y “tú” o “el cliente” a la persona que usa el sitio o compra nuestros productos.`,
        ],
      },
      {
        heading: "Aceptación de los términos",
        body: [
          "Al navegar por el sitio o hacer un pedido, aceptas estos términos y condiciones, junto con la Política de privacidad y la política de Envíos y devoluciones publicadas en este mismo sitio.",
          "Para comprar debes ser mayor de edad y tener capacidad legal para contratar, y te comprometes a entregar información veraz y completa. Si no estás de acuerdo con estos términos, te pedimos no hacer pedidos a través del sitio.",
        ],
      },
      {
        heading: "Nuestros productos",
        body: [
          "Vendemos café tostado de origen, producido en Supía, Caldas, en grano o molido y en las presentaciones que se muestran en el sitio. La ficha de cada producto describe su origen, variedad, tostión, perfil de taza y presentaciones disponibles.",
          "Las fotografías son de referencia. El color, el empaque o la etiqueta pueden variar levemente sin que cambien las características del café. Como producto agrícola, el perfil de taza puede tener pequeñas variaciones entre cosechas.",
          "Todos los productos están sujetos a disponibilidad. Si después de recibir tu pedido un producto se agota, te avisaremos para ofrecerte un cambio por otra presentación o la devolución del dinero que hayas pagado por él.",
        ],
      },
      {
        heading: "Precios",
        body: [
          "Los precios se expresan en pesos colombianos (COP) e incluyen los impuestos que resulten aplicables. El costo de envío no está incluido en el precio del producto: se calcula según el municipio de destino y se muestra por separado en el resumen del pedido, antes de que lo confirmes.",
          "El precio que se aplica es el publicado en el momento en que haces tu pedido. Podemos cambiar los precios en cualquier momento, pero los cambios no afectan los pedidos ya confirmados. Si un precio publicado tiene un error evidente, te lo informaremos antes de procesar el pedido y podrás aceptarlo con el precio correcto o cancelarlo sin costo.",
        ],
      },
      {
        heading: "Cómo comprar",
        body: "Por ahora los pedidos se hacen así:",
        items: [
          "Eliges tus productos, el tipo de molienda y la presentación, y los agregas al carrito.",
          "En la página de pago diligencias tus datos de contacto y la dirección de entrega. El sitio te muestra el resumen con el valor de los productos, el costo de envío y el total.",
          "Envías el pedido por WhatsApp. Te confirmaremos la disponibilidad, el valor total, los medios de pago y el tiempo estimado de entrega.",
          "La compra queda en firme cuando confirmamos tu pedido y verificamos el pago. Desde ese momento lo preparamos para el envío.",
        ],
      },
      {
        heading: "Pagos",
        body: [
          "Por el momento el sitio no recibe pagos en línea. Al confirmar tu pedido por WhatsApp te indicaremos los medios de pago disponibles. Nunca te pediremos los datos completos de tu tarjeta, contraseñas ni códigos de seguridad por chat.",
          "Cuando habilitemos el pago en línea, se hará a través de una pasarela de pagos autorizada. En ese caso, los datos de tu tarjeta los procesa directamente la pasarela y no son almacenados por Floralma.",
          "Podemos rechazar o cancelar un pedido cuando los datos estén incompletos o sean inconsistentes, o cuando no sea posible verificar el pago. Si ya habías pagado, te devolveremos la totalidad del dinero.",
        ],
      },
      {
        heading: "Envíos y entregas",
        body: [
          `Enviamos a cualquier municipio de Colombia. El envío tiene un costo de ${formatCurrency(NATIONAL_SHIPPING_RATE)} por pedido, y las entregas en ${FREE_SHIPPING_CITIES} no tienen costo de envío.`,
          "El tiempo estimado de entrega te lo informamos al confirmar el pedido y depende del municipio de destino y de la transportadora. Salvo que acordemos otra cosa contigo, el plazo máximo de entrega es de 30 días calendario contados desde la confirmación del pedido; si no lo cumplimos, puedes cancelar la compra y te devolveremos lo pagado.",
          "Es tu responsabilidad indicar una dirección de entrega completa y correcta y que haya alguien para recibir el pedido. Si el pedido es devuelto por datos errados o porque nadie lo recibió, el nuevo envío puede tener un costo adicional.",
        ],
      },
      {
        heading: "Retracto y devoluciones voluntarias",
        body: [
          "De conformidad con el artículo 47, numerales 4 y 6, de la Ley 1480 de 2011 (Estatuto del Consumidor), el derecho de retracto contempla excepciones para los bienes que, por su naturaleza, no puedan ser devueltos o puedan deteriorarse o caducar con rapidez, así como para los bienes perecederos.",
          `Teniendo en cuenta la naturaleza alimenticia y consumible del café comercializado por ${brand}, consideramos que estos productos se encuentran comprendidos dentro de las excepciones legales al derecho de retracto. Esta interpretación se fundamenta en el Concepto Jurídico SIC No. 16-062808 de 2016 y en la Sentencia de la Delegatura para Asuntos Jurisdiccionales de la SIC No. 8128 de 2025 (Radicado 23-488155), que desarrolla la aplicación de dichas excepciones respecto de productos alimenticios, incluso cuando cuentan con condiciones de conservación prolongada.`,
          "Lo anterior no afecta los derechos del consumidor relacionados con la garantía legal, productos defectuosos, pedidos incorrectos o cualquier otra protección reconocida por la legislación colombiana.",
          { subheading: "Devoluciones voluntarias" },
          `Sin perjuicio de lo anterior, ${brand} ofrece voluntariamente la posibilidad de solicitar la devolución de los productos dentro de los cinco (5) días hábiles siguientes a su entrega, sin necesidad de justificar la decisión, siempre que se cumplan las siguientes condiciones:`,
          {
            bullets: [
              "El producto debe estar sin abrir, con su empaque original completamente sellado y sin señales de manipulación.",
              `El cliente deberá coordinar con ${brand} el envío del producto de regreso. Los costos de transporte de esta devolución voluntaria estarán a cargo del cliente.`,
              `Una vez recibido el producto y verificado el cumplimiento de las condiciones anteriores, ${brand} reembolsará el valor pagado por el producto dentro de los quince (15) días calendario siguientes a su recepción, mediante el mismo medio de pago utilizado en la compra o por otro medio acordado con el cliente.`,
            ],
          },
          `Si el producto no cumple las condiciones establecidas para esta devolución voluntaria, ${brand} informará al cliente y coordinará la devolución del producto, sin que haya lugar al reembolso bajo esta política voluntaria.`,
          `Si una autoridad competente determina que el derecho de retracto legal resulta aplicable a alguno de nuestros productos, ${brand} lo respetará en los términos y condiciones establecidos en el artículo 47 de la Ley 1480 de 2011.`,
          "Esta política voluntaria no limita ni sustituye los derechos del consumidor relacionados con la garantía legal, productos defectuosos, pedidos incorrectos, la reversión del pago cuando corresponda, ni cualquier otro derecho reconocido por la legislación colombiana.",
        ],
      },
      {
        heading: "Reversión del pago",
        body: [
          "Si pagaste con tarjeta de crédito, débito o cualquier otro instrumento de pago electrónico, el artículo 51 de la Ley 1480 de 2011 te permite solicitar la reversión del pago cuando hayas sido víctima de fraude, la operación no haya sido solicitada, no hayas recibido el producto, o el producto entregado no corresponda a lo solicitado o esté defectuoso.",
          "Para solicitarla debes presentar la queja ante nosotros y avisar al emisor del medio de pago dentro de los 5 días hábiles siguientes a la fecha en que conociste la situación, y devolver el producto cuando corresponda.",
        ],
      },
      {
        heading: "Calidad y garantía",
        body: [
          "Respondemos por la calidad, idoneidad y seguridad de nuestro café durante su vida útil, es decir, hasta la fecha de vencimiento indicada en el empaque.",
          "Si tu pedido llega con el empaque roto, húmedo o dañado, no corresponde a lo que pediste o el café presenta algún defecto, escríbenos con fotos del producto y del empaque. Te recomendamos hacerlo dentro de las 48 horas siguientes a la entrega para poder resolverlo más rápido. Revisaremos el caso y, si procede, te cambiaremos el producto por uno igual o te devolveremos el dinero.",
          "La garantía no cubre el deterioro causado por un almacenamiento inadecuado. Para conservar mejor el café, guárdalo bien cerrado, en un lugar fresco y seco, lejos de la luz y de olores fuertes.",
        ],
      },
      {
        heading: "Peticiones, quejas y reclamos",
        body: `Puedes enviarnos tus peticiones, quejas, reclamos o solicitudes de garantía por ${contactLine}. Te responderemos en un plazo máximo de 15 días hábiles. Si no quedas conforme con nuestra respuesta, puedes acudir a la Superintendencia de Industria y Comercio.`,
      },
      {
        heading: "Datos personales",
        body: "Los datos que nos entregas al hacer un pedido o al contactarnos (nombre, teléfono, correo y dirección) se usan para gestionar tu compra, coordinar la entrega y atender tus solicitudes. Los tratamos de acuerdo con la Ley 1581 de 2012 y con nuestra Política de privacidad, donde encontrarás cómo conocer, actualizar, rectificar o suprimir tu información.",
      },
      {
        heading: "Propiedad intelectual",
        body: `La marca ${siteConfig.name}, su logotipo, las fotografías, ilustraciones, textos y demás contenidos de este sitio pertenecen a ${owner.name} o se usan con autorización de sus titulares. No está permitido copiarlos, modificarlos ni usarlos con fines comerciales sin autorización previa y por escrito.`,
      },
      {
        heading: "Uso del sitio",
        body: [
          "Te comprometes a usar el sitio de forma lícita y a no afectar su funcionamiento. Procuramos que el sitio esté disponible y que la información esté actualizada, pero puede haber interrupciones por mantenimiento o causas ajenas a nosotros.",
          "El sitio contiene enlaces a servicios de terceros, como WhatsApp e Instagram. Su uso se rige por los términos y políticas de cada uno de esos servicios.",
        ],
      },
      {
        heading: "Cambios a estos términos",
        body: "Podemos actualizar estos términos en cualquier momento. La versión vigente es la publicada en este sitio, con su fecha de actualización. A cada pedido se le aplican los términos vigentes en la fecha en que se hizo.",
      },
      {
        heading: "Ley aplicable",
        body: "Estos términos se rigen por las leyes de la República de Colombia, en especial por la Ley 1480 de 2011 (Estatuto del Consumidor) y la Ley 527 de 1999 sobre comercio electrónico. Cualquier controversia se intentará resolver primero de manera directa; si no es posible, podrás acudir a la Superintendencia de Industria y Comercio o a los jueces competentes en Colombia.",
      },
      {
        heading: "Contacto",
        body: `${owner.name} · NIT ${owner.nit} · ${address} · WhatsApp y teléfono ${contact.phoneDisplay}${contact.email ? ` · ${contact.email}` : ""}.`,
      },
    ],
  },
  {
    slug: "privacidad",
    title: "Política de privacidad",
    provisional: false,
    updatedAt: "18 de diciembre de 2026",
    intro: `En ${siteConfig.name} cuidamos la información que nos confías. Esta política explica qué datos personales recogemos, para qué los usamos y cómo puedes conocerlos, actualizarlos o pedir que los eliminemos, de acuerdo con la Ley 1581 de 2012 y el Decreto 1074 de 2015.`,
    sections: [
      {
        heading: "Responsable del tratamiento",
        body: [
          `La responsable del tratamiento de tus datos personales es ${ownerId}, titular del comercio ${siteConfig.name}.`,
        ],
        items: [
          `Domicilio y dirección: ${address}.`,
          ...(contact.email ? [`Correo electrónico: ${contact.email}.`] : []),
          `Teléfono y WhatsApp: ${contact.phoneDisplay}.`,
        ],
      },
      {
        heading: "Datos que recopilamos",
        body: "Solo pedimos los datos necesarios para atenderte. Según cómo interactúes con nosotros, podemos recoger:",
        items: [
          "Al hacer un pedido: nombre completo, correo electrónico, teléfono, departamento, municipio, dirección de entrega, las notas que quieras agregar y la constancia de que aceptaste los términos y condiciones y esta política, con la fecha y la hora.",
          "Al escribirnos desde el formulario de contacto: tu nombre, tu correo (si decides darlo) y el mensaje.",
          "Al comunicarte por WhatsApp, teléfono, correo o redes sociales: los datos y mensajes que nos compartas en esa conversación.",
          "Al navegar por el sitio: el carrito de compras se guarda solo en tu propio navegador para que no pierdas tus productos; no lo recibimos ni lo almacenamos nosotros. Cloudflare, el proveedor de alojamiento del sitio, puede registrar datos técnicos básicos, como la dirección IP y el tipo de navegador, por motivos de seguridad y funcionamiento.",
        ],
      },
      {
        heading: "Datos sensibles y de menores de edad",
        body: [
          "No solicitamos datos sensibles, como información de salud, origen étnico, orientación sexual, convicciones religiosas o políticas, ni datos biométricos. Te pedimos no compartirlos en tus mensajes.",
          "Nuestros productos y este sitio están dirigidos a personas mayores de edad. No recogemos de forma intencional datos de niños, niñas o adolescentes.",
        ],
      },
      {
        heading: "Para qué usamos tus datos y con qué fundamento",
        body: [
          "No todos los usos de tus datos se basan en lo mismo. Algunos son necesarios para cumplir la compra que nos pides, otros los exige la ley y otros dependen solo de tu consentimiento.",
          { subheading: "Para cumplir tu compra (relación contractual)" },
          {
            bullets: [
              "Recibir, confirmar, preparar y entregar tus pedidos, y coordinar el pago.",
              "Comunicarnos contigo sobre el estado de tu pedido, la entrega o cualquier novedad.",
              "Atender peticiones, quejas, reclamos, solicitudes de garantía y devoluciones relacionadas con tu compra.",
            ],
          },
          "Sin estos datos no podemos atender tu pedido. Mientras el pedido o un reclamo sobre él esté en curso, los necesitamos para cumplir lo acordado contigo.",
          { subheading: "Para cumplir obligaciones legales" },
          {
            bullets: [
              "Emitir los documentos de venta y llevar los soportes contables y tributarios de cada compra.",
              "Responder por la garantía legal y por los reclamos que presentes ante nosotros o ante la Superintendencia de Industria y Comercio.",
              "Atender los requerimientos de autoridades públicas en ejercicio de sus funciones.",
            ],
          },
          "Estos datos los conservamos porque la ley nos obliga, incluso si revocas tu autorización o pides que los eliminemos.",
          { subheading: "Con tu consentimiento" },
          {
            bullets: [
              "Responder las consultas que nos envías por el formulario de contacto o por nuestros canales cuando no hay un pedido de por medio.",
              "Enviarte información sobre nuestros cafés, novedades y promociones, solo si nos autorizas expresamente a hacerlo.",
            ],
          },
          "Puedes retirar este consentimiento en cualquier momento, y dejaremos de usar tus datos para estos fines.",
        ],
      },
      {
        heading: "Autorización y prueba",
        body: [
          { subheading: "Al hacer un pedido" },
          "Antes de enviar el pedido debes marcar las casillas con las que aceptas los términos y condiciones y esta política. El mensaje de pedido que nos envías por WhatsApp incluye una línea con esa aceptación, la fecha, la hora y la versión de cada documento. Conservamos ese mensaje como prueba de tu autorización.",
          { subheading: "Al escribirnos desde el formulario de contacto" },
          "Debajo del botón de envío te informamos que abriremos WhatsApp con tu mensaje y que tus datos se tratan según esta política. Al enviar el mensaje nos das tu autorización, y conservamos la conversación como prueba.",
          { subheading: "Para promociones" },
          "Solo te enviaremos información comercial si nos das tu autorización expresa para ello. Te la pediremos por separado y guardaremos la constancia.",
          { subheading: "Revocación" },
          "Puedes revocar tu autorización en cualquier momento. La revocación no aplica a los datos que debamos conservar para cumplir un pedido en curso o una obligación legal, como los soportes contables de una compra: en ese caso dejamos de usarlos para cualquier otro fin y los guardamos solo durante el plazo que exige la ley.",
        ],
      },
      {
        heading: "Encargados y terceros que reciben tus datos",
        body: [
          "No vendemos, alquilamos ni cedemos tus datos personales. Solo los compartimos con los siguientes proveedores y terceros, en la medida necesaria para atender tu pedido o cumplir la ley:",
          {
            bullets: [
              "Cloudflare, Inc.: aloja y entrega este sitio web. Puede procesar datos técnicos de tu visita, como la dirección IP y el tipo de navegador.",
              "Meta Platforms, Inc., a través de WhatsApp: es el canal por el que nos llegan los pedidos y los mensajes del formulario de contacto, y por el que te atendemos. Si nos escribes por Instagram, ese servicio también es de Meta.",
              `Google LLC, a través de Gmail: es el servicio de nuestro correo electrónico${contact.email ? ` (${contact.email})` : ""}, por el que podemos recibir y responder tus mensajes.`,
              "La empresa de transporte o mensajería que lleve tu pedido, a la que entregamos tu nombre, teléfono y dirección. Te diremos cuál es al confirmar el envío.",
              "La entidad financiera o la pasarela de pago que uses, cuando corresponda, para procesar y verificar el pago. Cuando habilitemos el pago en línea, identificaremos la pasarela en esta política.",
              "Autoridades públicas, cuando lo soliciten en ejercicio de sus funciones legales.",
            ],
          },
          "Cloudflare, Meta, Google y la empresa de transporte actúan como encargados del tratamiento: solo procesan tus datos conforme a nuestras instrucciones y para las finalidades de esta política, bajo deberes de seguridad y confidencialidad. Sus propias políticas aplican únicamente respecto de su relación contigo cuando usas directamente sus servicios (por ejemplo, WhatsApp). Frente a ti, la responsable del tratamiento sigue siendo la titular de Floralma.",
          "Las entidades financieras y las autoridades reciben los datos en ejercicio de sus propias funciones y obligaciones legales.",
        ],
      },
      {
        heading: "Transmisión internacional de datos a encargados",
        body: [
          "Cloudflare, Meta (WhatsApp e Instagram) y Google (Gmail) pueden procesar tus datos en servidores ubicados en Estados Unidos y en otros países fuera de Colombia. Lo hacen en calidad de encargados del tratamiento, solo para prestarnos el servicio y bajo obligaciones de seguridad y confidencialidad.",
          "Si alguna vez necesitáramos transferir datos a un tercero que actúe como responsable en el exterior, te pediremos autorización previa, expresa e informada, salvo que la ley permita otra cosa.",
        ],
      },
      {
        heading: "Cómo protegemos tus datos",
        body: "Tomamos medidas razonables para proteger tu información contra pérdida, uso indebido o acceso no autorizado. Solo accede a ella quien la necesita para atender tu pedido o tu solicitud. Nunca te pediremos por chat los datos completos de tu tarjeta, contraseñas ni códigos de seguridad.",
      },
      {
        heading: "Tus derechos",
        body: "Como titular de los datos tienes derecho a:",
        items: [
          "Conocer, actualizar y rectificar tus datos personales.",
          "Pedir prueba de la autorización que nos diste.",
          "Ser informado sobre el uso que les hemos dado a tus datos.",
          "Revocar la autorización o pedir que eliminemos tus datos, cuando no exista un deber legal o contractual de conservarlos.",
          "Acceder gratuitamente a tus datos personales.",
          "Presentar quejas ante la Superintendencia de Industria y Comercio, después de haber acudido primero a nosotros.",
        ],
      },
      {
        heading: "Cómo ejercer tus derechos",
        body: [
          `Para consultar, actualizar, rectificar o eliminar tus datos, o revocar tu autorización, escríbenos ${privacyChannel}. Indica tu nombre completo, tu número de contacto, lo que solicitas y, si es un reclamo, los hechos y los documentos que quieras hacer valer. La persona encargada de atender estas solicitudes es ${owner.name}.`,
          "Las consultas se responden en un plazo máximo de 10 días hábiles desde que las recibimos; si no es posible hacerlo en ese plazo, te informaremos el motivo y la nueva fecha, que no superará 5 días hábiles adicionales.",
          "Los reclamos se responden en un plazo máximo de 15 días hábiles desde el día siguiente a su recibo; si no es posible hacerlo en ese plazo, te informaremos el motivo y la nueva fecha, que no superará 8 días hábiles adicionales. Si el reclamo está incompleto, te pediremos completarlo dentro de los 5 días siguientes; si pasan 2 meses sin que lo hagas, entenderemos que desististe.",
        ],
      },
      {
        heading: "Cuánto tiempo conservamos tus datos",
        body: [
          "Conservamos tus datos solo durante el tiempo necesario para cada finalidad:",
          {
            bullets: [
              "Datos de pedidos y soportes contables y tributarios: durante la relación comercial y 5 años más, contados desde la fecha de la compra, o el plazo mayor que llegue a exigir la ley.",
              "Reclamos, garantías y devoluciones: hasta que se resuelvan y, después, por el mismo plazo de los datos del pedido al que correspondan.",
              "Consultas sin compra, por el formulario de contacto o nuestros canales: hasta 12 meses después de la última comunicación.",
              "Datos para envío de promociones: hasta que revoques tu autorización.",
              "Datos técnicos de navegación: no los guardamos nosotros; Cloudflare los conserva según sus propios plazos.",
            ],
          },
          "Cumplido el plazo que corresponda, eliminamos los datos o los anonimizamos para que no permitan identificarte.",
        ],
      },
      {
        heading: "Vigencia y cambios",
        body: "Esta política rige desde su fecha de publicación. Si hacemos cambios importantes, los publicaremos en esta misma página con la nueva fecha de actualización y, cuando corresponda, te pediremos una nueva autorización.",
      },
    ],
  },
  {
    slug: "envios",
    title: "Envíos y devoluciones",
    provisional: true,
    sections: [
      { heading: "Cobertura y tiempos de entrega", body: pending },
      {
        heading: "Costos de envío",
        body: `Envío a cualquier municipio de Colombia: ${formatCurrency(NATIONAL_SHIPPING_RATE)} por pedido. Las entregas en ${FREE_SHIPPING_CITIES} no tienen costo de envío.`,
      },
      { heading: "Cambios y devoluciones", body: pending },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((p) => p.slug === slug);
}
