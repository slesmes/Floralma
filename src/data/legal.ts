import { siteConfig } from "@/config/site";
import { FREE_SHIPPING_CITIES, NATIONAL_SHIPPING_RATE } from "@/lib/shipping";
import { formatCurrency } from "@/lib/utils";

/**
 * Páginas legales. Las marcadas `provisional: true` aún son una ESTRUCTURA
 * PROVISIONAL que debe ser redactada/validada por Floralma y su asesoría legal.
 */
export interface LegalSection {
  heading: string;
  /** Uno o varios párrafos. */
  body: string | string[];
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
const ownerId = `${owner.name}, persona natural identificada con ${owner.idType} n.º ${owner.idNumber}`;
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
    updatedAt: "14 de diciembre de 2026",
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
        heading: "Derecho de retracto",
        body: [
          "De acuerdo con el artículo 47 de la Ley 1480 de 2011 (Estatuto del Consumidor), en las compras a distancia puedes retractarte dentro de los 5 días hábiles siguientes a la entrega del producto.",
          "Como el café es un alimento, por razones de higiene e inocuidad solo podemos recibir productos con el empaque sellado, sin abrir y en las mismas condiciones en que los recibiste. Para ejercer el retracto, escríbenos dentro de ese plazo. Los costos de transporte de la devolución corren por tu cuenta, y te reintegraremos el dinero pagado dentro de los 30 días calendario siguientes a la fecha en que ejerciste tu derecho.",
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
        body: `${owner.name} · ${owner.idType.charAt(0).toUpperCase()}${owner.idType.slice(1)} n.º ${owner.idNumber} · ${address} · WhatsApp y teléfono ${contact.phoneDisplay}${contact.email ? ` · ${contact.email}` : ""}.`,
      },
    ],
  },
  {
    slug: "privacidad",
    title: "Política de privacidad",
    provisional: false,
    updatedAt: "15 de diciembre de 2026",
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
          "Al hacer un pedido: nombre completo, correo electrónico, teléfono, departamento, municipio, dirección de entrega y las notas que quieras agregar.",
          "Al escribirnos desde el formulario de contacto: tu nombre, tu correo (si decides darlo) y el mensaje.",
          "Al comunicarte por WhatsApp, teléfono, correo o redes sociales: los datos y mensajes que nos compartas en esa conversación.",
          "Al navegar por el sitio: el carrito de compras se guarda solo en tu propio navegador para que no pierdas tus productos; no lo recibimos ni lo almacenamos nosotros. El proveedor de alojamiento del sitio puede registrar datos técnicos básicos, como la dirección IP y el tipo de navegador, por motivos de seguridad y funcionamiento.",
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
        heading: "Para qué usamos tus datos",
        body: "Usamos tus datos personales para:",
        items: [
          "Recibir, confirmar, preparar y entregar tus pedidos, y coordinar el pago.",
          "Comunicarnos contigo sobre el estado de tu pedido, la entrega o cualquier novedad.",
          "Atender tus preguntas, peticiones, quejas, reclamos, solicitudes de garantía y de retracto.",
          "Emitir los documentos de venta y cumplir las obligaciones legales, contables y tributarias que correspondan.",
          "Enviarte información sobre nuestros cafés, novedades y promociones, solo si nos autorizas a hacerlo. Puedes pedir que dejemos de enviártela en cualquier momento.",
        ],
      },
      {
        heading: "Autorización",
        body: [
          "Al marcar la casilla de aceptación en el formulario de pedido, al enviarnos tus datos por el formulario de contacto o al escribirnos por nuestros canales, nos das tu autorización previa, expresa e informada para tratar tus datos con las finalidades descritas en esta política.",
          "Conservamos prueba de esa autorización y puedes revocarla en cualquier momento, salvo cuando debamos conservar los datos por un deber legal o contractual, por ejemplo mientras un pedido esté en curso.",
        ],
      },
      {
        heading: "Con quién compartimos tus datos",
        body: [
          "No vendemos, alquilamos ni cedemos tus datos personales. Solo los compartimos cuando es necesario para atender tu pedido o cuando la ley lo exige:",
        ],
        items: [
          "Empresas de transporte y mensajería, a las que entregamos tu nombre, teléfono y dirección para llevar el pedido.",
          "Entidades financieras o pasarelas de pago, cuando corresponda, para procesar y verificar el pago.",
          "Proveedores de servicios tecnológicos que usamos para operar, como el alojamiento del sitio web y WhatsApp, por donde se envían los pedidos y mensajes.",
          "Autoridades públicas, cuando lo soliciten en ejercicio de sus funciones legales.",
        ],
      },
      {
        heading: "Transferencia internacional",
        body: "Algunos de los servicios tecnológicos que usamos, como WhatsApp, el correo electrónico y el alojamiento del sitio, pueden almacenar información en servidores ubicados fuera de Colombia. Al aceptar esta política autorizas que tus datos se transmitan a esos proveedores, que deben tratarlos con medidas de seguridad adecuadas y solo para prestarnos el servicio.",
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
        body: "Conservamos tus datos mientras sean necesarios para las finalidades descritas, mientras tengas una relación comercial con nosotros o mientras lo exija la ley, por ejemplo por obligaciones contables y tributarias. Cumplido ese tiempo, los eliminamos.",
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
