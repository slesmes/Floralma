import { FlowerMark } from "@/components/illustrations/FlowerMark";

/** Estado de carga de página, con la flor de la marca girando. */
export function PageLoading({ label = "Cargando…" }: { label?: string }) {
  return (
    <div role="status" className="flex min-h-[70svh] flex-col items-center justify-center gap-4 bg-crema text-naranja-hondo">
      <FlowerMark className="h-10 w-10 animate-spin-slow motion-safe:[animation-duration:3s]" />
      <span className="text-sm text-cafe-suave">{label}</span>
    </div>
  );
}
