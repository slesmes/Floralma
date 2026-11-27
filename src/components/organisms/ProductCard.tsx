"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";
import { CoffeePouch } from "@/components/illustrations/CoffeePouch";
import { AddToCartButton } from "@/components/molecules/AddToCartButton";
import { ProductPrice } from "@/components/molecules/ProductPrice";
import { QuantitySelector } from "@/components/molecules/QuantitySelector";
import { VariantSelector } from "@/components/molecules/VariantSelector";
import { GRIND_OPTIONS, SIZE_OPTIONS } from "@/data/products";
import { useAddToCart } from "@/hooks/useCart";
import { useProductSelection } from "@/hooks/useProductSelection";
import { cn } from "@/lib/utils";
import type { GrindType, Product, SizeGrams } from "@/types/product";

export const POUCH_SCALE: Record<SizeGrams, number> = { 125: 0.78, 250: 0.86, 500: 0.94, 2500: 1.04 };

interface ProductCardProps {
  product: Product;
  initialGrind: GrindType;
  index: number;
  tone?: "naranja" | "tinta";
}

export function ProductCard({ product, initialGrind, index, tone = "naranja" }: ProductCardProps) {
  const selection = useProductSelection(product, { grind: initialGrind });
  const addToCart = useAddToCart();
  const grindInfo = GRIND_OPTIONS[selection.grind];
  const secondary = product.images[1];
  const headingId = `product-${product.slug}-${initialGrind}`;

  return (
    <motion.article
      aria-labelledby={headingId}
      className="group/card relative flex flex-col overflow-hidden rounded-[2rem] border border-cafe/10 bg-white/55 shadow-[0_30px_80px_-50px_rgba(42,26,18,0.45)] backdrop-blur-sm"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Escenario visual */}
      <div
        data-surface={tone}
        className={cn(
          "grain relative isolate flex aspect-[5/4.4] items-end justify-center overflow-hidden",
          tone === "naranja" ? "bg-naranja text-tinta" : "bg-tinta-noche text-naranja",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute left-6 top-5 font-display text-[7rem] font-medium leading-none tracking-[-0.06em] opacity-20 transition-transform duration-1000 ease-[var(--ease-floral)] group-hover/card:-translate-y-2 sm:text-[9rem]",
            tone === "naranja" ? "text-crema" : "text-naranja",
          )}
        >
          0{index + 1}
        </span>

        {/* Fotografía que aparece con máscara al pasar el cursor */}
        {secondary ? (
          <div className="absolute right-[8%] top-[10%] aspect-square w-[42%] scale-75 overflow-hidden rounded-full opacity-0 transition-[transform,opacity] duration-700 ease-[var(--ease-floral)] group-hover/card:scale-100 group-hover/card:opacity-100">
            <Image
              src={secondary.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, 40vw"
              className="scale-125 object-cover transition-transform duration-[1.4s] ease-[var(--ease-floral)] group-hover/card:scale-100"
            />
          </div>
        ) : null}

        <CoffeeBranch
          className="pointer-events-none absolute -left-10 bottom-[-12%] w-[58%] -rotate-12 opacity-70 transition-transform duration-1000 ease-[var(--ease-floral)] group-hover/card:-rotate-6"
          strokeWidth={1.4}
        />

        <motion.div
          className="relative z-10 mb-[-4%] w-[52%] origin-bottom transition-transform duration-700 ease-[var(--ease-floral)] group-hover/card:-translate-y-3 group-hover/card:-rotate-2"
          animate={{ scale: POUCH_SCALE[selection.grams] }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
        >
          <CoffeePouch grind={selection.grind} grams={selection.grams} />
        </motion.div>

        <span
          className={cn(
            "absolute bottom-5 right-5 z-10 rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em]",
            tone === "naranja" ? "bg-tueste/85 text-crema" : "bg-crema text-tueste",
          )}
        >
          {grindInfo.shortLabel}
        </span>
      </div>

      {/* Información y compra */}
      <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-naranja-hondo">{product.subtitle}</p>
            <h3 id={headingId} className="mt-2 font-display text-[2rem] leading-[1.02] tracking-[-0.02em]">
              {product.name}{" "}
              <motion.em key={selection.grind} className="inline-block font-normal" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                {selection.grind === "grano" ? "en grano" : "molido"}
              </motion.em>
            </h3>
          </div>
        </div>

        <p className="text-[0.95rem] leading-relaxed text-cafe-suave">{grindInfo.description} {product.shortDescription}</p>

        <div className="grid gap-4">
          <VariantSelector
            legend="Presentación"
            value={selection.grind}
            onChange={selection.setGrind}
            options={product.grinds.map((g) => ({ value: g, label: GRIND_OPTIONS[g].shortLabel }))}
          />
          <VariantSelector
            legend="Tamaño"
            value={selection.grams}
            onChange={selection.setGrams}
            options={product.sizes.map((s) => ({ value: s, label: SIZE_OPTIONS[s].label }))}
          />
        </div>

        <div className="mt-auto flex flex-col gap-5 border-t border-cafe/10 pt-6">
          <div className="flex items-end justify-between gap-4">
            <ProductPrice amount={selection.total} caption={`${selection.quantity} × ${SIZE_OPTIONS[selection.grams].label}`} />
            <QuantitySelector value={selection.quantity} onChange={selection.setQuantity} />
          </div>
          <AddToCartButton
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
          <Link
            href={`/cafes/${product.slug}?molienda=${selection.grind}&tamano=${selection.grams}`}
            className="group/link inline-flex items-center gap-1.5 self-start text-sm font-medium text-cafe underline-offset-4 hover:underline"
          >
            Ver ficha completa
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-500 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
