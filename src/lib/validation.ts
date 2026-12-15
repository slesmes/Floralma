import { z } from "zod";
import { getDepartment, isValidLocation } from "@/data/colombia";

const phone = z
  .string()
  .trim()
  .min(7, "Ingresa un número de contacto válido")
  .max(20, "El número es demasiado largo")
  .regex(/^[+\d\s()-]+$/, "Usa solo números, espacios o +");

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(3, "Escribe tu nombre completo").max(80),
  email: z.email("Escribe un correo válido"),
  phone,
  department: z
    .string({ error: "Elige el departamento" })
    .refine((v) => Boolean(getDepartment(v)), "Elige el departamento"),
  city: z.string({ error: "Elige la ciudad o municipio" }).min(1, "Elige la ciudad o municipio"),
  address: z.string().trim().min(6, "Escribe la dirección de entrega").max(160),
  notes: z.string().trim().max(400, "Máximo 400 caracteres").optional(),
  acceptsTerms: z.literal(true, { error: "Debes aceptar los términos y condiciones" }),
  acceptsPolicy: z.literal(true, { error: "Debes aceptar la política de privacidad" }),
}).refine((v) => isValidLocation(v.department, v.city), {
  path: ["city"],
  message: "Elige un municipio del departamento seleccionado",
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre").max(80),
  email: z.union([z.email("Escribe un correo válido"), z.literal("")]).optional(),
  message: z.string().trim().min(10, "Cuéntanos un poco más (mínimo 10 caracteres)").max(800),
});

export type ContactValues = z.infer<typeof contactSchema>;
