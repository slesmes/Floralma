"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Price } from "@/components/atoms/Price";
import { GRIND_OPTIONS, SIZE_OPTIONS, getProductBySlug } from "@/data/products";
import { cn } from "@/lib/utils";
import type { ResolvedCartLine } from "@/types/cart";
import type { GrindType, SizeGrams } from "@/types/product";
import { QuantitySelector } from "./QuantitySelector";

interface CartLineItemProps {
  line: ResolvedCartLine;
  onQuantity: (id: string, q: number) => void;
  onRemove: (id: string) => void;
  onVariant: (id: string, next: { grind?: GrindType; grams?: SizeGrams }) => void;
  compact?: boolean;
}

const selectClass =
  "h-9 appearance-none rounded-full border border-cafe/15 bg-white/70 bg-[length:10px] bg-[right_0.75rem_center] bg-no-repeat pl-3 pr-7 text-xs font-medium text-cafe transition-colors hover:border-cafe/40 focus:border-tinta focus:outline-none";
const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%232a1a12' fill='none' stroke-width='1.4'/%3E%3C/svg%3E\")";

export function CartLineItem({ line, onQuantity, onRemove, onVariant, compact }: CartLineItemProps) {
  const product = getProductBySlug(line.slug);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.3 } }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
      className={cn("flex gap-4 border-b border-cafe/10", compact ? "py-5" : "py-7")}
    >
      <Link
        href={`/cafes/${line.slug}`}
        className={cn("relative shrink-0 overflow-hidden rounded-2xl bg-naranja", compact ? "h-24 w-20" : "h-32 w-28")}
      >
        <Image src={line.image.src} alt={line.image.alt} fill sizes="112px" className="object-cover" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/cafes/${line.slug}`} className="font-display text-xl leading-tight hover:underline">
              {line.name}
            </Link>
            <p className="mt-0.5 text-xs text-cafe-suave">{line.subtitle}</p>
          </div>
          <Price amount={line.lineTotal} className="shrink-0 text-[0.95rem] font-medium" fallback="—" />
        </div>

        {product ? (
          <div className="flex flex-wrap gap-2">
            <label className="sr-only" htmlFor={`grind-${line.id}`}>
              Presentación
            </label>
            <select
              id={`grind-${line.id}`}
              value={line.grind}
              onChange={(e) => onVariant(line.id, { grind: e.target.value as GrindType })}
              className={selectClass}
              style={{ backgroundImage: chevron }}
            >
              {product.grinds.map((g) => (
                <option key={g} value={g}>
                  {GRIND_OPTIONS[g].shortLabel}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor={`size-${line.id}`}>
              Tamaño
            </label>
            <select
              id={`size-${line.id}`}
              value={line.grams}
              onChange={(e) => onVariant(line.id, { grams: Number(e.target.value) as SizeGrams })}
              className={selectClass}
              style={{ backgroundImage: chevron }}
            >
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {SIZE_OPTIONS[s].label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-3">
          <QuantitySelector
            size="sm"
            value={line.quantity}
            onChange={(q) => onQuantity(line.id, q)}
            label={`Cantidad de ${line.name}`}
          />
          <button
            type="button"
            onClick={() => onRemove(line.id)}
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-xs font-medium text-cafe-suave transition-colors hover:bg-naranja-niebla hover:text-naranja-hondo"
            aria-label={`Eliminar ${line.name}, ${line.subtitle}`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden />
            Eliminar
          </button>
        </div>
      </div>
    </motion.li>
  );
}
