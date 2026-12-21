const TIME_ZONE = "America/Bogota";

/** Sin 0/O, 1/I/L: el código se dicta y se copia a mano por WhatsApp. */
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const CODE_SUFFIX_LENGTH = 4;

/** Fecha de Colombia como aaaammdd. */
function colombiaDateStamp(date: Date) {
  // en-CA formatea como aaaa-mm-dd.
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" })
    .format(date)
    .replaceAll("-", "");
}

function randomSuffix(length: number) {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
}

/**
 * Referencia del pedido: `FL-20261221-K7QM`.
 * Fecha de Colombia + sufijo aleatorio, suficiente para distinguir los pedidos
 * de un mismo día mientras no exista un backend que asigne consecutivos.
 */
export function generateOrderCode(date: Date = new Date()): string {
  return `FL-${colombiaDateStamp(date)}-${randomSuffix(CODE_SUFFIX_LENGTH)}`;
}

/** Fecha y hora de Colombia en formato dd/mm/aaaa hh:mm (24 h). */
export function formatColombiaDateTime(date: Date): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("es-CO", {
      timeZone: TIME_ZONE,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return `${parts.day}/${parts.month}/${parts.year} ${parts.hour}:${parts.minute}`;
}
