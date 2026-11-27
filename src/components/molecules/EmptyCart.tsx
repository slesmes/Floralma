import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/atoms/Button";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";
import { cn } from "@/lib/utils";

export function EmptyCart({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-5 px-6 py-12 text-center", className)}>
      <CoffeeBranch className="w-36 text-tinta/70" strokeWidth={1.4} />
      <div>
        <p className="font-display text-3xl">Tu bolsa está vacía</p>
        <p className="mx-auto mt-2 max-w-xs text-sm text-cafe-suave">
          Aún no has elegido tu café. Descubre Floralma en grano o molido.
        </p>
      </div>
      <ButtonLink href="/cafes" onClick={onNavigate} iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
        Ver nuestros cafés
      </ButtonLink>
    </div>
  );
}
