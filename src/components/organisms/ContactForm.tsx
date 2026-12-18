"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/atoms/Button";
import { SocialIcon } from "@/components/atoms/Icon";
import { Input, Textarea } from "@/components/atoms/Input";
import { FormField } from "@/components/molecules/FormField";
import { contactSchema, type ContactValues } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Formulario de contacto. Sin backend de correo configurado, el mensaje se
 * envía por WhatsApp (canal oficial de Floralma) tras validarlo.
 */
export function ContactForm() {
  const [opened, setOpened] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  const onSubmit = (values: ContactValues) => {
    const text = [`Hola Floralma, soy ${values.name}.`, values.email ? `Mi correo: ${values.email}` : "", "", values.message]
      .join("\n")
      .trim();
    const url = buildWhatsAppUrl(text);
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.assign(url);
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <FormField id="contact-name" label="Nombre" error={errors.name?.message}>
        {(p) => <Input id={p.id} autoComplete="name" aria-describedby={p.describedBy} invalid={p.invalid} {...register("name")} />}
      </FormField>
      <FormField id="contact-email" label="Correo electrónico" optional error={errors.email?.message}>
        {(p) => <Input id={p.id} type="email" autoComplete="email" aria-describedby={p.describedBy} invalid={p.invalid} {...register("email")} />}
      </FormField>
      <FormField id="contact-message" label="Mensaje" error={errors.message?.message}>
        {(p) => <Textarea id={p.id} rows={5} aria-describedby={p.describedBy} invalid={p.invalid} {...register("message")} />}
      </FormField>
      <Button type="submit" size="lg" iconLeft={<SocialIcon id="whatsapp" className="relative h-4 w-4" />}>
        Enviar por WhatsApp
      </Button>
      <p className="text-xs leading-relaxed text-cafe-suave">
        Al enviar abriremos WhatsApp con tu mensaje. Tus datos se tratan según nuestra{" "}
        <Link href="/legal/privacidad" target="_blank" className="font-medium text-cafe underline underline-offset-4">
          política de privacidad
        </Link>
        .
      </p>
      <AnimatePresence>
        {opened ? (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 text-sm text-cafe-suave"
          >
            <Check className="h-4 w-4 text-naranja-hondo" aria-hidden />
            Abrimos WhatsApp con tu mensaje. Solo tienes que enviarlo desde allí.
          </motion.p>
        ) : null}
      </AnimatePresence>
    </form>
  );
}
