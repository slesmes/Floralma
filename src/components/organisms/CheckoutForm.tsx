"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, CircleAlert, Info, LoaderCircle, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button, ButtonAnchor } from "@/components/atoms/Button";
import { SocialIcon } from "@/components/atoms/Icon";
import { Input, Select, Textarea } from "@/components/atoms/Input";
import { Price } from "@/components/atoms/Price";
import { CartSummary } from "@/components/molecules/CartSummary";
import { EmptyCart } from "@/components/molecules/EmptyCart";
import { FormField } from "@/components/molecules/FormField";
import { siteConfig } from "@/config/site";
import { COLOMBIA_DEPARTMENTS, getMunicipalities } from "@/data/colombia";
import { DEFAULT_PHONE_COUNTRY, PHONE_COUNTRIES, formatDialCode, getPhoneCountry } from "@/data/countries";
import { getLegalPage } from "@/data/legal";
import { useCart } from "@/hooks/useCart";
import { getPaymentGateway, type CheckoutResult } from "@/lib/payments";
import { OrderConfirmation } from "@/components/organisms/OrderConfirmation";
import { formatColombiaDateTime, generateOrderCode } from "@/lib/order";
import { getShippingCost } from "@/lib/shipping";
import { cn, formatCurrency } from "@/lib/utils";
import { checkoutSchema, onlyDigits, sanitizeAddress, type CheckoutValues } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useOrderStore, type SentOrder } from "@/store/order-store";
import type { ResolvedCartLine } from "@/types/cart";

/** Pedido validado y listo para enviarse por WhatsApp. */
type OrderDraft = Omit<SentOrder, "sentAt">;

/**
 * Constancia de aceptación que viaja en el mensaje del pedido: es la prueba de
 * la autorización mientras no exista un backend que la registre.
 */
function buildAcceptanceLine(acceptedAt: Date) {
  const terms = getLegalPage("terminos")?.updatedAt;
  const privacy = getLegalPage("privacidad")?.updatedAt;
  const versions = [terms && `términos del ${terms}`, privacy && `política del ${privacy}`].filter(Boolean).join("; ");
  return `Aceptó términos y condiciones y política de privacidad: sí — ${formatColombiaDateTime(acceptedAt)} (hora Colombia)${versions ? ` · Versiones: ${versions}` : ""}`;
}

/** Número completo con indicativo: "+57 3001234567". */
function formatPhone(countryCode: string, number: string) {
  const country = getPhoneCountry(countryCode);
  return country ? `${formatDialCode(country.dial)} ${number}` : number;
}

function buildOrderMessage(code: string, values: CheckoutValues, lines: ResolvedCartLine[], subtotal: number, shipping: number) {
  const items = lines
    .map((l) => `• ${l.quantity} × ${l.name} (${l.subtitle})${l.lineTotal !== null ? ` — ${formatCurrency(l.lineTotal)}` : ""}`)
    .join("\n");
  return [
    "¡Hola Floralma! Quiero hacer este pedido:",
    `Código de pedido: ${code}`,
    "",
    items,
    "",
    `Subtotal: ${formatCurrency(subtotal)}${siteConfig.commerce.pricesArePlaceholder ? " (precios por confirmar)" : ""}`,
    `Envío: ${shipping === 0 ? "sin costo" : formatCurrency(shipping)}`,
    `Total: ${formatCurrency(subtotal + shipping)}`,
    "",
    `Nombre: ${values.fullName}`,
    `Correo: ${values.email}`,
    `Teléfono: ${formatPhone(values.phoneCountry, values.phone)}`,
    `Entrega: ${values.address}, ${values.city}, ${values.department}`,
    values.notes ? `Notas: ${values.notes}` : null,
    "",
    buildAcceptanceLine(new Date()),
  ]
    .filter((l) => l !== null)
    .join("\n")
    .trim();
}

export function CheckoutForm() {
  const { lines, totals, hydrated, clear } = useCart();
  const lastOrder = useOrderStore((s) => s.lastOrder);
  const markSent = useOrderStore((s) => s.markSent);
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [draft, setDraft] = useState<OrderDraft | null>(null);
  const [justSent, setJustSent] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    defaultValues: { department: "", city: "", phoneCountry: DEFAULT_PHONE_COUNTRY },
  });

  const phoneField = register("phone");
  const addressField = register("address");
  const phoneCountry = useWatch({ control, name: "phoneCountry" });
  const selectedCountry = getPhoneCountry(phoneCountry);

  const department = useWatch({ control, name: "department" });
  const city = useWatch({ control, name: "city" });
  const municipalities = getMunicipalities(department);
  const shipping = getShippingCost(department, city);
  const total = totals.subtotal + (shipping ?? 0);

  const onSubmit = async (values: CheckoutValues) => {
    setResult(null);
    setDraft(null);
    try {
      const gateway = getPaymentGateway();
      const shippingCost = getShippingCost(values.department, values.city);
      if (shippingCost === null) {
        setResult({ status: "error", message: "No pudimos calcular el envío. Revisa el departamento y el municipio." });
        return;
      }
      const code = generateOrderCode();
      const orderTotal = totals.subtotal + shippingCost;
      const res = await gateway.createCheckout({
        reference: code,
        customer: values,
        lines,
        subtotal: totals.subtotal,
        shipping: shippingCost,
        total: orderTotal,
        currency: "COP",
      });
      setDraft({
        code,
        total: orderTotal,
        itemCount: totals.itemCount,
        customerName: values.fullName,
        message: buildOrderMessage(code, values, lines, totals.subtotal, shippingCost),
      });
      if (res.status === "redirect") {
        window.location.assign(res.url);
        return;
      }
      setResult(res);
    } catch {
      setResult({ status: "error", message: "No pudimos procesar tu pedido. Inténtalo de nuevo en unos minutos." });
    }
  };

  /**
   * Cierra el pedido al abrir WhatsApp: lo guarda como enviado y vacía la bolsa,
   * así volver a /checkout muestra la confirmación en lugar de un reenvío.
   */
  const sendOrder = () => {
    if (!draft) return;
    const order: SentOrder = { ...draft, sentAt: new Date().toISOString() };
    // Se difiere para que el enlace abra WhatsApp antes de que el formulario se desmonte.
    window.setTimeout(() => {
      markSent(order);
      setJustSent(true);
      clear();
    }, 0);
  };

  if (!hydrated) {
    return (
      <div role="status" className="grid min-h-[40vh] place-items-center text-cafe-suave">
        Cargando tu pedido…
      </div>
    );
  }

  if (lines.length === 0) {
    return lastOrder ? (
      <OrderConfirmation order={lastOrder} justSent={justSent} />
    ) : (
      <EmptyCart className="min-h-[50vh] rounded-[2rem] border border-dashed border-cafe/20" />
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        // Cualquier cambio invalida el pedido preparado: el mensaje de WhatsApp debe reflejar lo que se ve.
        onChange={() => {
          if (draft || result) {
            setDraft(null);
            setResult(null);
          }
        }}
        noValidate
        className="flex flex-col gap-10 lg:col-span-7"
        aria-describedby="checkout-note"
      >
        {lastOrder ? (
          <p role="note" className="flex items-start gap-2.5 rounded-2xl border border-cafe/10 bg-papel p-4 text-sm text-cafe-suave">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cafe" aria-hidden />
            <span>
              Ya enviaste el pedido <strong className="font-semibold text-cafe">{lastOrder.code}</strong> el{" "}
              {formatColombiaDateTime(new Date(lastOrder.sentAt))}. Si quieres cambiarlo, escríbenos en ese mismo chat;
              este formulario crea un pedido nuevo.
            </span>
          </p>
        ) : null}

        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className="mb-5 font-display text-2xl">Datos de contacto</legend>
          <FormField id="fullName" label="Nombre completo" error={errors.fullName?.message} className="sm:col-span-2">
            {(p) => <Input id={p.id} autoComplete="name" aria-describedby={p.describedBy} invalid={p.invalid} {...register("fullName")} />}
          </FormField>
          <FormField id="email" label="Correo electrónico" error={errors.email?.message}>
            {(p) => <Input id={p.id} type="email" autoComplete="email" inputMode="email" aria-describedby={p.describedBy} invalid={p.invalid} {...register("email")} />}
          </FormField>
          <FormField id="phone" label="Celular" error={errors.phone?.message}>
            {(p) => (
              <div className="flex gap-2">
                {/* El select nativo va invisible encima del recuadro: en pantalla solo se ve el indicativo. */}
                <div
                  className={cn(
                    "relative flex h-13 shrink-0 items-center gap-1.5 rounded-2xl border bg-white/70 pl-3.5 pr-8 text-[0.98rem] text-cafe transition-[border-color,box-shadow] duration-300 focus-within:bg-white focus-within:ring-4",
                    errors.phoneCountry
                      ? "border-naranja-hondo focus-within:ring-naranja/20"
                      : "border-cafe/15 hover:border-cafe/30 focus-within:border-tinta focus-within:ring-tinta/15",
                  )}
                >
                  <span className="text-xs font-semibold tracking-wide text-cafe-suave">{selectedCountry?.code}</span>
                  <span>{selectedCountry ? formatDialCode(selectedCountry.dial) : "+"}</span>
                  <ChevronDown aria-hidden className="pointer-events-none absolute right-3 h-4 w-4 text-cafe-suave" strokeWidth={1.8} />
                  <select
                    aria-label="Indicativo del país"
                    autoComplete="tel-country-code"
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    {...register("phoneCountry")}
                  >
                    {PHONE_COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name} ({formatDialCode(c.dial)})
                      </option>
                    ))}
                  </select>
                </div>
                <Input
                  id={p.id}
                  type="tel"
                  autoComplete="tel-national"
                  inputMode="numeric"
                  maxLength={15}
                  placeholder={phoneCountry === "CO" ? "3001234567" : undefined}
                  aria-describedby={p.describedBy}
                  invalid={p.invalid}
                  className="min-w-0"
                  {...phoneField}
                  onChange={(e) => {
                    e.target.value = onlyDigits(e.target.value);
                    return phoneField.onChange(e);
                  }}
                />
              </div>
            )}
          </FormField>
        </fieldset>

        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className="mb-5 font-display text-2xl">Entrega</legend>
          <FormField id="department" label="Departamento" error={errors.department?.message}>
            {(p) => (
              <Select
                id={p.id}
                autoComplete="address-level1"
                aria-describedby={p.describedBy}
                invalid={p.invalid}
                {...register("department", {
                  onChange: (e: { target: { value: string } }) => {
                    // Al cambiar de departamento se reinicia el municipio (o se fija si solo hay uno, p. ej. Bogotá D.C.).
                    const options = getMunicipalities(e.target.value);
                    setValue("city", options.length === 1 ? options[0] : "", { shouldValidate: options.length === 1 });
                  },
                })}
              >
                <option value="" disabled>
                  Selecciona…
                </option>
                {COLOMBIA_DEPARTMENTS.map((d) => (
                  <option key={d.code} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </Select>
            )}
          </FormField>
          <FormField id="city" label="Ciudad o municipio" error={errors.city?.message}>
            {(p) => (
              <Select
                id={p.id}
                autoComplete="address-level2"
                aria-describedby={p.describedBy}
                invalid={p.invalid}
                disabled={municipalities.length === 0}
                {...register("city")}
              >
                <option value="" disabled>
                  {municipalities.length === 0 ? "Primero elige el departamento" : "Selecciona…"}
                </option>
                {municipalities.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </Select>
            )}
          </FormField>
          <FormField
            id="address"
            label="Dirección"
            error={errors.address?.message}
            className="sm:col-span-2"
            hint="Incluye barrio, apartamento o indicaciones si aplica. Puedes usar letras, números y los signos . , ; # -"
          >
            {(p) => (
              <Input
                id={p.id}
                autoComplete="street-address"
                aria-describedby={p.describedBy}
                invalid={p.invalid}
                {...addressField}
                onChange={(e) => {
                  e.target.value = sanitizeAddress(e.target.value);
                  return addressField.onChange(e);
                }}
              />
            )}
          </FormField>
          <FormField id="notes" label="Notas del pedido" optional error={errors.notes?.message} className="sm:col-span-2">
            {(p) => <Textarea id={p.id} rows={3} aria-describedby={p.describedBy} invalid={p.invalid} {...register("notes")} />}
          </FormField>
        </fieldset>

        <div className="flex flex-col gap-2">
          <label className="flex items-start gap-3 text-sm text-cafe-suave">
            <input
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 accent-naranja-hondo"
              aria-invalid={Boolean(errors.acceptsTerms) || undefined}
              aria-describedby={errors.acceptsTerms ? "acceptsTerms-error" : undefined}
              {...register("acceptsTerms")}
            />
            <span>
              He leído y acepto los{" "}
              <Link href="/legal/terminos" target="_blank" className="font-medium text-cafe underline underline-offset-4">
                términos y condiciones
              </Link>
              .
            </span>
          </label>
          {errors.acceptsTerms ? (
            <p id="acceptsTerms-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-naranja-hondo">
              <CircleAlert className="h-3.5 w-3.5" aria-hidden />
              {errors.acceptsTerms.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label className="flex items-start gap-3 text-sm text-cafe-suave">
            <input
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 accent-naranja-hondo"
              aria-invalid={Boolean(errors.acceptsPolicy) || undefined}
              aria-describedby={errors.acceptsPolicy ? "acceptsPolicy-error" : undefined}
              {...register("acceptsPolicy")}
            />
            <span>
              Acepto el tratamiento de mis datos según la{" "}
              <Link href="/legal/privacidad" target="_blank" className="font-medium text-cafe underline underline-offset-4">
                política de privacidad
              </Link>
              .
            </span>
          </label>
          {errors.acceptsPolicy ? (
            <p id="acceptsPolicy-error" role="alert" className="flex items-center gap-1.5 text-xs font-medium text-naranja-hondo">
              <CircleAlert className="h-3.5 w-3.5" aria-hidden />
              {errors.acceptsPolicy.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-4">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            iconLeft={isSubmitting ? <LoaderCircle className="relative h-4 w-4 animate-spin" aria-hidden /> : <Lock className="relative h-4 w-4" aria-hidden />}
          >
            {isSubmitting
              ? "Procesando…"
              : shipping === null
                ? `Finalizar pedido · ${formatCurrency(totals.subtotal)} + envío`
                : `Finalizar pedido · ${formatCurrency(total)}`}
          </Button>
          <p id="checkout-note" className="flex items-start gap-2 text-xs text-cafe-suave">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            El pago en línea todavía no está habilitado. Al finalizar te mostraremos cómo enviar tu pedido a Floralma.
          </p>
        </div>

        <AnimatePresence>
          {result ? (
            <motion.div
              role={result.status === "error" ? "alert" : "status"}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={
                result.status === "error"
                  ? "rounded-2xl border border-naranja-hondo/40 bg-naranja-niebla p-5 text-sm text-cafe"
                  : "rounded-2xl bg-tinta-noche p-6 text-crema"
              }
            >
              <p className="font-display text-xl">
                {result.status === "error" ? "Algo salió mal" : "Tu pedido aún no se ha enviado"}
              </p>
              <p className={result.status === "error" ? "mt-1" : "mt-2 text-sm text-crema/80"}>{"message" in result ? result.message : null}</p>
              {result.status === "not_configured" && draft ? (
                <>
                  <p className="mt-4 text-sm text-crema/80">
                    Código de pedido: <strong className="font-semibold tracking-wide text-crema">{draft.code}</strong>
                  </p>
                  <ButtonAnchor
                    href={buildWhatsAppUrl(draft.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={sendOrder}
                    variant="cream"
                    className="mt-5"
                    iconLeft={<SocialIcon id="whatsapp" className="relative h-4 w-4" />}
                  >
                    Enviar pedido por WhatsApp
                  </ButtonAnchor>
                </>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </form>

      <aside aria-label="Resumen del pedido" className="lg:col-span-5">
        <div className="rounded-[2rem] bg-papel p-7 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl">Tu pedido</h2>
          <ul className="mt-6 flex flex-col gap-4 border-b border-cafe/10 pb-6">
            {lines.map((l) => (
              <li key={l.id} className="flex items-center gap-4">
                <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-naranja">
                  <Image src={l.image.src} alt="" fill sizes="56px" className="object-cover" />
                  <span className="absolute -right-0 -top-0 grid h-5 min-w-5 place-items-center rounded-bl-lg bg-tinta-noche px-1 text-[0.65rem] font-semibold text-crema">
                    {l.quantity}
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{l.name}</span>
                  <span className="block text-xs text-cafe-suave">{l.subtitle}</span>
                </span>
                <Price amount={l.lineTotal} className="text-sm font-medium" fallback="—" />
              </li>
            ))}
          </ul>
          <CartSummary totals={totals} shipping={shipping} className="mt-6" />
        </div>
      </aside>
    </div>
  );
}
