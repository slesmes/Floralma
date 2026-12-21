import { z } from "zod";
import { getDepartment, isValidLocation } from "@/data/colombia";
import { getPhoneCountry } from "@/data/countries";

// La CSP (public/_headers) no permite eval: se evita que Zod pruebe `new Function`,
// que la CSP reportaría como violación aunque Zod la atrape y siga sin ella.
z.config({ jitless: true });

/** Caracteres permitidos en la dirección: letras, números, espacios y . , ; # - */
export const ADDRESS_ALLOWED = /^[\p{L}\p{N} .,;#-]+$/u;
/** Quita de un texto lo que no se permite en la dirección. */
export const sanitizeAddress = (value: string) => value.replace(/[^\p{L}\p{N} .,;#-]/gu, "");
/** Deja solo dígitos. */
export const onlyDigits = (value: string) => value.replace(/\D/g, "");

const phone = z.string().trim().min(1, "Escribe tu número de celular").regex(/^\d+$/, "Usa solo números");

const checkoutBase = z.object({
  fullName: z.string().trim().min(3, "Escribe tu nombre completo").max(80),
  email: z.email("Escribe un correo válido"),
  phoneCountry: z.string().refine((v) => Boolean(getPhoneCountry(v)), "Elige el país del número"),
  phone,
  department: z
    .string({ error: "Elige el departamento" })
    .refine((v) => Boolean(getDepartment(v)), "Elige el departamento"),
  city: z.string({ error: "Elige la ciudad o municipio" }).min(1, "Elige la ciudad o municipio"),
  address: z
    .string()
    .trim()
    .min(6, "Escribe la dirección de entrega")
    .max(160)
    .regex(ADDRESS_ALLOWED, "Usa solo letras, números, espacios y los signos . , ; # -"),
  notes: z.string().trim().max(400, "Máximo 400 caracteres").optional(),
  acceptsTerms: z.literal(true, { error: "Debes aceptar los términos y condiciones" }),
  acceptsPolicy: z.literal(true, { error: "Debes aceptar la política de privacidad" }),
}).refine((v) => isValidLocation(v.department, v.city), {
  path: ["city"],
  message: "Elige un municipio del departamento seleccionado",
});

/** Solo se revisa el número cuando país y número ya son válidos por sí solos. */
const phoneParts = z.object({ phoneCountry: z.string(), phone });

function isValidPhoneFor(phoneCountry: string, number: string) {
  const country = getPhoneCountry(phoneCountry);
  if (!country) return false;
  // Celulares colombianos: 10 dígitos que empiezan por 3.
  if (country.code === "CO") return /^3\d{9}$/.test(number);
  // E.164: máximo 15 dígitos contando el indicativo.
  return number.length >= 4 && country.dial.length + number.length <= 15;
}

export const checkoutSchema = checkoutBase.refine((v) => isValidPhoneFor(v.phoneCountry, v.phone), {
  path: ["phone"],
  error: (iss) =>
    (iss.input as { phoneCountry?: string } | undefined)?.phoneCountry === "CO"
      ? "Ingresa un celular de 10 dígitos que empiece por 3"
      : "Revisa el número: parece incompleto o demasiado largo",
  when: (payload) => phoneParts.safeParse(payload.value).success,
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre").max(80),
  email: z.union([z.email("Escribe un correo válido"), z.literal("")]).optional(),
  message: z.string().trim().min(10, "Cuéntanos un poco más (mínimo 10 caracteres)").max(800),
});

export type ContactValues = z.infer<typeof contactSchema>;
