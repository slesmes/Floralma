import { cn, formatCurrency } from "@/lib/utils";

interface PriceProps {
  amount: number | null;
  className?: string;
  /** Texto cuando el precio aún no está definido. */
  fallback?: string;
}

export function Price({ amount, className, fallback = "Precio por confirmar" }: PriceProps) {
  if (amount === null) {
    return <span className={cn("font-medium", className)}>{fallback}</span>;
  }
  return (
    <data value={amount} className={cn("tabular-nums", className)}>
      {formatCurrency(amount)}
    </data>
  );
}
