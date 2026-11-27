import type { CatalogEntry } from "@/data/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ entries, className }: { entries: CatalogEntry[]; className?: string }) {
  if (entries.length === 0) {
    return (
      <p className="rounded-3xl border border-dashed border-cafe/20 p-10 text-center text-cafe-suave">
        Pronto tendremos cafés disponibles.
      </p>
    );
  }
  return (
    <div className={cn("grid gap-6 md:grid-cols-2 lg:gap-10", className)}>
      {entries.map((entry, i) => (
        <div key={entry.key} className={cn(i % 2 === 1 && "md:mt-24")}>
          <ProductCard
            product={entry.product}
            initialGrind={entry.grind}
            index={i}
            tone={i % 2 === 0 ? "naranja" : "tinta"}
          />
        </div>
      ))}
    </div>
  );
}
