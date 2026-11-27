"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { SocialIcon } from "@/components/atoms/Icon";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";
import { CoffeePouch } from "@/components/illustrations/CoffeePouch";
import { OriginSeal } from "@/components/illustrations/OriginSeal";
import { Accordion } from "@/components/molecules/Accordion";
import { AddToCartButton } from "@/components/molecules/AddToCartButton";
import { ProductPrice } from "@/components/molecules/ProductPrice";
import { QuantitySelector } from "@/components/molecules/QuantitySelector";
import { VariantSelector } from "@/components/molecules/VariantSelector";
import { siteConfig } from "@/config/site";
import { GRIND_OPTIONS, SIZE_OPTIONS } from "@/data/products";
import { useAddToCart } from "@/hooks/useCart";
import { useProductSelection } from "@/hooks/useProductSelection";
import { formatCurrency, cn } from "@/lib/utils";
import type { GrindType, Product, SizeGrams } from "@/types/product";
import { POUCH_SCALE } from "./ProductCard";

const GRIND_HINTS: Record<GrindType, string> = {
  grano: "Para moler en casa",
  molido: "Listo para preparar",
};

function isGrind(v: string | null): v is GrindType {
  return v === "grano" || v === "molido";
}

export function ProductDetails({ product }: { product: Product }) {
  const selection = useProductSelection(product);
  const addToCart = useAddToCart();
  const [view, setView] = useState<number>(-1); // -1 = render del empaque
  const { setGrind, setGrams } = selection;

  // Preselección desde la URL (?molienda=grano&tamano=500) sin bloquear el render estático.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const g = params.get("molienda");
    const t = Number(params.get("tamano"));
    if (isGrind(g) && product.grinds.includes(g)) setGrind(g);
    if (product.sizes.includes(t as SizeGrams)) setGrams(t as SizeGrams);
  }, [product, setGrind, setGrams]);

  const thumbs = [{ key: -1, label: "Empaque" }, ...product.images.map((img, i) => ({ key: i, label: img.alt }))];

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
      {/* Galería */}
      <div className="lg:col-span-7">
        <div className="lg:sticky lg:top-28">
          <div
            data-surface="naranja"
            className="grain relative isolate aspect-square overflow-hidden rounded-[2.5rem] bg-naranja text-tinta"
          >
            <AnimatePresence mode="wait" initial={false}>
              {view === -1 ? (
                <motion.div
                  key="render"
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6 }}
                >
                  <CoffeeBranch className="absolute -left-16 bottom-[-10%] w-[60%] -rotate-12 opacity-50" strokeWidth={1.2} />
                  <CoffeeBranch className="absolute -right-10 -top-16 w-[45%] rotate-[160deg] opacity-40" strokeWidth={1.2} />
                  <div className="absolute right-6 top-6 w-24 text-crema sm:w-32">
                    <OriginSeal id="detail-seal" />
                  </div>
                  <motion.div
                    className="relative w-[50%] origin-bottom"
                    animate={{ scale: POUCH_SCALE[selection.grams], rotate: -4 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  >
                    <div className="animate-float drop-shadow-[0_40px_40px_rgba(26,15,10,0.35)]">
                      <CoffeePouch grind={selection.grind} grams={selection.grams} />
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key={`img-${view}`}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={product.images[view].src}
                    alt={product.images[view].alt}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-4 flex gap-3" role="group" aria-label="Imágenes del producto">
            {thumbs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setView(t.key)}
                aria-pressed={view === t.key}
                aria-label={t.key === -1 ? "Ver ilustración del empaque" : `Ver foto: ${t.label}`}
                className={cn(
                  "relative h-16 w-16 overflow-hidden rounded-2xl border-2 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 sm:h-24 sm:w-24",
                  view === t.key ? "border-cafe" : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                {t.key === -1 ? (
                  <span className="absolute inset-0 grid place-items-center bg-naranja p-2">
                    <span className="w-2/3">
                      <CoffeePouch grind={selection.grind} grams={selection.grams} title="" />
                    </span>
                  </span>
                ) : (
                  <Image src={product.images[t.key].src} alt="" fill sizes="96px" className="object-cover" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Compra */}
      <div className="lg:col-span-5">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-naranja-hondo">{product.subtitle}</p>
        <h1 className="mt-4 font-display text-[clamp(2.8rem,2rem+3vw,4.6rem)] font-medium leading-[0.95] tracking-[-0.035em]">
          {product.name}{" "}
          <AnimatePresence mode="wait" initial={false}>
            <motion.em
              key={selection.grind}
              className="inline-block font-normal text-naranja-hondo"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
            >
              {selection.grind === "grano" ? "en grano" : "molido"}
            </motion.em>
          </AnimatePresence>
        </h1>
        <div className="mt-6 flex flex-col gap-3 text-lg leading-relaxed text-cafe-suave">
          {product.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-8">
          <ProductPrice
            size="lg"
            amount={selection.total}
            caption={
              selection.unitPrice !== null
                ? `${selection.quantity} × ${SIZE_OPTIONS[selection.grams].label} · ${formatCurrency(selection.unitPrice)} c/u`
                : undefined
            }
          />
        </div>

        <div className="mt-8 flex flex-col gap-6">
          <VariantSelector
            legend="Presentación"
            appearance="tile"
            value={selection.grind}
            onChange={selection.setGrind}
            options={product.grinds.map((g) => ({ value: g, label: GRIND_OPTIONS[g].shortLabel, hint: GRIND_HINTS[g] }))}
          />
          <VariantSelector
            legend="Tamaño de la bolsa"
            appearance="tile"
            value={selection.grams}
            onChange={selection.setGrams}
            options={product.sizes.map((s) => {
              const v = product.variants.find((x) => x.grind === selection.grind && x.grams === s);
              return {
                value: s,
                label: SIZE_OPTIONS[s].label,
                hint: v?.price.amount != null ? formatCurrency(v.price.amount) : "Por confirmar",
                disabled: v ? !v.available : true,
              };
            })}
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <QuantitySelector value={selection.quantity} onChange={selection.setQuantity} className="self-start" />
            <AddToCartButton
              className="w-full sm:w-auto sm:flex-1"
              disabled={!selection.isAvailable}
              onAdd={() =>
                addToCart({
                  slug: product.slug,
                  grind: selection.grind,
                  grams: selection.grams,
                  quantity: selection.quantity,
                  name: product.name,
                })
              }
            />
          </div>
          <a
            href={siteConfig.contact.whatsappShortLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start text-sm font-medium text-cafe-suave underline-offset-4 hover:text-cafe hover:underline"
          >
            <SocialIcon id="whatsapp" className="h-4 w-4" />
            ¿Dudas? Escríbenos por WhatsApp
          </a>
        </div>

        <Accordion
          className="mt-12"
          defaultOpen="notas"
          items={[
            { id: "notas", title: "Perfil de taza", content: <p>{product.tastingNotes}</p> },
            { id: "preparacion", title: "Preparación sugerida", content: <p>{product.preparation}</p> },
            { id: "conservacion", title: "Conservación", content: <p>{product.storage}</p> },
            {
              id: "ficha",
              title: "Ficha técnica",
              content: (
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-sm">
                  {product.attributes.map((a) => (
                    <div key={a.label} className="contents">
                      <dt className="text-cafe-suave">{a.label}</dt>
                      <dd className="font-medium text-cafe">{a.value}</dd>
                    </div>
                  ))}
                  <dt className="text-cafe-suave">Presentaciones</dt>
                  <dd className="font-medium text-cafe">
                    {product.grinds.map((g) => GRIND_OPTIONS[g].shortLabel).join(" · ")} —{" "}
                    {product.sizes.map((s) => SIZE_OPTIONS[s].label).join(" / ")}
                  </dd>
                </dl>
              ),
            },
          ]}
        />
        <p className="mt-4 text-xs text-cafe-suave">Información tomada de la etiqueta del producto.</p>
      </div>
    </div>
  );
}
