import { cn } from "@/lib/utils";
import { FlowerMark } from "@/components/illustrations/FlowerMark";

/** Separador con flor central opcional. */
export function Divider({ className, withFlower = false }: { className?: string; withFlower?: boolean }) {
  if (!withFlower) return <hr className={cn("border-0 border-t border-current/15", className)} />;
  return (
    <div role="separator" className={cn("flex items-center gap-4 text-current/30", className)}>
      <span className="h-px flex-1 bg-current" />
      <FlowerMark className="h-4 w-4 text-naranja" />
      <span className="h-px flex-1 bg-current" />
    </div>
  );
}
