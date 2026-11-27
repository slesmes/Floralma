import { ChevronDown } from "lucide-react";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-2xl border bg-white/70 px-4 text-[0.98rem] text-cafe placeholder:text-cafe-suave/60 transition-[border-color,box-shadow,background-color] duration-300 focus:bg-white focus:outline-none focus:ring-4";

const stateClasses = (invalid?: boolean) =>
  invalid
    ? "border-naranja-hondo focus:border-naranja-hondo focus:ring-naranja/20"
    : "border-cafe/15 hover:border-cafe/30 focus:border-tinta focus:ring-tinta/15";

type InputProps = ComponentPropsWithoutRef<"input"> & { invalid?: boolean };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ className, invalid, ...props }, ref) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(fieldBase, "h-13 py-3", stateClasses(invalid), className)}
      {...props}
    />
  );
});

type TextareaProps = ComponentPropsWithoutRef<"textarea"> & { invalid?: boolean };

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, invalid, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(fieldBase, "min-h-32 resize-y py-3.5", stateClasses(invalid), className)}
      {...props}
    />
  );
});

type SelectProps = ComponentPropsWithoutRef<"select"> & { invalid?: boolean };

/** Lista desplegable nativa (accesible y cómoda en móvil) con el estilo de los campos. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ className, invalid, children, ...props }, ref) {
  return (
    <div className="relative">
      <select
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          fieldBase,
          "h-13 cursor-pointer appearance-none py-3 pr-11 disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:border-cafe/15",
          stateClasses(invalid),
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cafe-suave" strokeWidth={1.8} />
    </div>
  );
});

export function Label({
  htmlFor,
  children,
  optional,
  className,
}: {
  htmlFor: string;
  children: ReactNode;
  optional?: boolean;
  className?: string;
}) {
  return (
    <label htmlFor={htmlFor} className={cn("mb-2 flex items-baseline justify-between text-sm font-medium text-cafe", className)}>
      {children}
      {optional ? <span className="text-xs font-normal text-cafe-suave">Opcional</span> : null}
    </label>
  );
}
