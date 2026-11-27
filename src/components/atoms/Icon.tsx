import type { LucideIcon } from "lucide-react";
import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import type { SocialId } from "@/config/site";

/** Envoltura consistente para iconos de Lucide. */
export function Icon({
  icon: IconComponent,
  className,
  label,
  strokeWidth = 1.6,
}: {
  icon: LucideIcon;
  className?: string;
  label?: string;
  strokeWidth?: number;
}) {
  return (
    <IconComponent
      className={cn("h-5 w-5 shrink-0", className)}
      strokeWidth={strokeWidth}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    />
  );
}

/* Iconos de redes (Lucide ya no incluye marcas). */
const socialPaths: Record<SocialId, string> = {
  instagram:
    "M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 7.9A3.1 3.1 0 1 1 12 8.9a3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3.6c2.7 0 3 0 4.1.1 2.6.1 3.9 1.4 4 4 .1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.6-1.4 3.9-4 4-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.6-.1-3.9-1.4-4-4-.1-1.1-.1-1.4-.1-4.1s0-3 .1-4.1c.1-2.6 1.4-3.9 4-4 1.1-.1 1.4-.1 4.1-.1ZM12 2c-2.7 0-3.1 0-4.2.1-3.6.2-5.6 2.2-5.8 5.8C2 8.9 2 9.3 2 12s0 3.1.1 4.2c.2 3.6 2.2 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3.1 0 4.2-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2c-.2-3.6-2.2-5.6-5.8-5.8C15.1 2 14.7 2 12 2Z",
  whatsapp:
    "M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1 2.7 11.6 11.6 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z",
  facebook:
    "M13.5 21.9v-7h2.4l.4-2.8h-2.8V10.3c0-.8.2-1.4 1.4-1.4h1.5V6.4a20 20 0 0 0-2.2-.1c-2.2 0-3.7 1.3-3.7 3.8v2H8.1v2.8h2.4v7a10 10 0 1 1 3 0Z",
  tiktok:
    "M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6Z",
};

export function SocialIcon({ id, className, ...props }: { id: SocialId } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={cn("h-5 w-5", className)} {...props}>
      <path d={socialPaths[id]} />
    </svg>
  );
}
