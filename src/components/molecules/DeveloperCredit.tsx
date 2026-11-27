import { ArrowUpRight } from "lucide-react";
import { developerConfig } from "@/config/developer";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Subrayado que se dibuja de izquierda a derecha al pasar el cursor. */
const underline =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-[var(--ease-floral)] [box-decoration-break:clone] group-hover:bg-[length:100%_1px] group-focus-visible:bg-[length:100%_1px]";

/**
 * Firma del desarrollador para el pie de página. Discreta a propósito:
 * Floralma sigue siendo la protagonista. Los datos viven en `config/developer.ts`.
 */
export function DeveloperCredit({ className }: { className?: string }) {
  const { name, brand, eyebrow, headline, description, cta } = developerConfig;
  const author = brand ?? name;
  const words = cta.label.split(" ");
  const labelEnd = words.pop();
  const labelStart = words.join(" ");

  return (
    <aside
      aria-label="Créditos de desarrollo web"
      className={cn(
        "grid gap-6 rounded-[1.75rem] border border-crema/10 bg-crema/[0.03] px-6 py-6 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-10",
        className,
      )}
    >
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-naranja-claro/80">
          <span aria-hidden className="h-px w-6 bg-naranja-claro/50" />
          {eyebrow}
        </p>
        <p className="mt-3 font-display text-xl leading-snug text-crema/90 sm:text-[1.35rem]">{headline}</p>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-crema/55">{description}</p>
      </div>

      <div className="flex flex-col gap-2 md:items-end md:text-right">
        <p className="text-sm text-crema/55">
          Diseñado y desarrollado por <span className="font-medium text-crema/90">{author}</span>
        </p>
        <a
          href={buildWhatsAppUrl(cta.message, cta.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="group text-sm font-medium text-naranja-claro transition-colors duration-300 hover:text-crema"
        >
          {labelStart ? <span className={underline}>{labelStart} </span> : null}
          {/* La última palabra y la flecha no se separan al saltar de línea. */}
          <span className="whitespace-nowrap">
            <span className={underline}>{labelEnd}</span>
            <ArrowUpRight
              aria-hidden
              className="ml-1 inline-block h-4 w-4 align-[-0.2em] transition-transform duration-500 ease-[var(--ease-floral)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </span>
          <span className="sr-only">(abre WhatsApp en una pestaña nueva)</span>
        </a>
      </div>
    </aside>
  );
}
