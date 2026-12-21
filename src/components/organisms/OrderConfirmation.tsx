"use client";

import { motion } from "motion/react";
import { ArrowRight, Check, CircleCheck, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ButtonAnchor, ButtonLink } from "@/components/atoms/Button";
import { SocialIcon } from "@/components/atoms/Icon";
import { formatColombiaDateTime } from "@/lib/order";
import { cn, formatCurrency } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { SentOrder } from "@/store/order-store";

interface OrderConfirmationProps {
  order: SentOrder;
  /** true justo después de enviar: lleva el foco (y el scroll) a la confirmación. */
  justSent?: boolean;
  className?: string;
}

export function OrderConfirmation({ order, justSent = false, className }: OrderConfirmationProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!justSent) return;
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [justSent]);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(order.code);
      setCopied(true);
    } catch {
      // Sin permiso de portapapeles: el código sigue visible y seleccionable.
    }
  };

  const firstName = order.customerName.trim().split(/\s+/)[0];

  return (
    <motion.section
      aria-labelledby="order-sent-title"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("mx-auto flex max-w-2xl flex-col items-center gap-8 rounded-[2rem] bg-papel px-6 py-12 text-center sm:px-12", className)}
    >
      <CircleCheck className="h-14 w-14 text-tinta" strokeWidth={1.4} aria-hidden />

      <div>
        <h2 ref={headingRef} id="order-sent-title" tabIndex={-1} className="font-display text-3xl outline-none sm:text-4xl">
          {firstName ? `¡Gracias, ${firstName}! Tu pedido está en WhatsApp` : "Tu pedido está en WhatsApp"}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-cafe-suave">
          Te responderemos por ese mismo chat para confirmar disponibilidad, el pago y la fecha de entrega. Guarda tu código
          para cualquier consulta.
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-3 rounded-2xl border border-cafe/10 bg-crema px-6 py-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cafe-suave">Código de pedido</p>
        <div className="flex items-center gap-3">
          <p className="select-all font-display text-2xl tracking-wide lining-nums tabular-nums sm:text-3xl">{order.code}</p>
          <button
            type="button"
            onClick={copyCode}
            className="grid h-10 w-10 place-items-center rounded-full border border-cafe/15 text-cafe transition-colors hover:border-cafe/40 hover:bg-white"
            aria-label={copied ? "Código copiado" : "Copiar código de pedido"}
          >
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
          </button>
        </div>
        <span role="status" className="sr-only">
          {copied ? "Código copiado" : ""}
        </span>
        <dl className="mt-2 grid w-full grid-cols-1 gap-3 border-t border-cafe/10 pt-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-cafe-suave">Enviado</dt>
            <dd className="font-medium">{formatColombiaDateTime(new Date(order.sentAt))}</dd>
          </div>
          <div>
            <dt className="text-cafe-suave">Productos</dt>
            <dd className="font-medium">
              {order.itemCount} {order.itemCount === 1 ? "unidad" : "unidades"}
            </dd>
          </div>
          <div>
            <dt className="text-cafe-suave">Total</dt>
            <dd className="font-medium">{formatCurrency(order.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="flex w-full flex-col gap-3">
        <p className="text-xs text-cafe-suave">
          ¿No se abrió WhatsApp o no alcanzaste a enviar el mensaje? Ábrelo de nuevo: lleva el mismo código, así no se
          duplica tu pedido.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonAnchor
            href={buildWhatsAppUrl(order.message)}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            iconLeft={<SocialIcon id="whatsapp" className="relative h-4 w-4" />}
          >
            Abrir WhatsApp de nuevo
          </ButtonAnchor>
          <ButtonLink href="/cafes" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
            Seguir comprando
          </ButtonLink>
        </div>
      </div>
    </motion.section>
  );
}
