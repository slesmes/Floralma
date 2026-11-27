"use client";

import { usePathname } from "next/navigation";
import { Logo } from "@/components/atoms/Logo";
import { CartButton } from "@/components/molecules/CartButton";
import { NavigationItem } from "@/components/molecules/NavigationItem";
import { navigation } from "@/data/content";
import { useScrolled } from "@/hooks/useScrolled";
import { entrance } from "@/lib/entrance";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";
import { MobileMenu } from "./MobileMenu";

/** Rutas cuya cabecera se integra con un hero naranja. */
const IMMERSIVE_ROUTES = new Set(["/"]);

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled(32);
  const isMenuOpen = useUIStore((s) => s.isMenuOpen);
  const toggleMenu = useUIStore((s) => s.toggleMenu);

  const immersive = IMMERSIVE_ROUTES.has(pathname) && !scrolled && !isMenuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[var(--ease-floral)]",
          scrolled ? "py-2.5" : "py-4 sm:py-5",
        )}
      >
        <div className="mx-auto w-full max-w-[90rem] px-3 sm:px-5 lg:px-8">
          <nav
            aria-label="Principal"
            className={cn(
              "flex items-center justify-between rounded-full px-4 py-1.5 transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-floral)] sm:px-6",
              immersive
                ? "bg-transparent text-crema"
                : isMenuOpen
                  ? "bg-transparent text-tueste"
                  : "bg-crema/85 text-cafe shadow-[0_8px_40px_-20px_rgba(42,26,18,0.35)] backdrop-blur-xl",
            )}
          >
            <div
              style={entrance("hero-fade-down", 0.8, 0.1)}
              className={cn("hero-anim", immersive || isMenuOpen ? "" : "text-naranja-hondo")}
            >
              <Logo withTagline={!scrolled} />
            </div>

            <ul className="hidden items-center gap-9 lg:flex">
              {navigation.map((item, i) => (
                <li key={item.href} className="hero-anim" style={entrance("hero-fade-down", 0.7, 0.2 + i * 0.07)}>
                  <NavigationItem href={item.href} label={item.label} />
                </li>
              ))}
            </ul>

            <div className="hero-anim flex items-center gap-1" style={entrance("hero-fade-down", 0.8, 0.5)}>
              <CartButton />
              <button
                type="button"
                onClick={() => toggleMenu()}
                aria-expanded={isMenuOpen}
                aria-controls="menu-movil"
                aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                className="relative grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-current/10 lg:hidden"
              >
                <span className="relative block h-3 w-6" aria-hidden>
                  <span
                    className={cn(
                      "absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-[var(--ease-floral)]",
                      isMenuOpen && "translate-y-[5px] rotate-45",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-[1.5px] bg-current transition-[transform,width] duration-500 ease-[var(--ease-floral)]",
                      isMenuOpen ? "w-full -translate-y-[5.5px] -rotate-45" : "w-2/3",
                    )}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </header>
      <MobileMenu />
    </>
  );
}
