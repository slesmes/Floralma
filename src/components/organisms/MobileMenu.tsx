"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useCallback, useRef } from "react";
import { SocialIcon } from "@/components/atoms/Icon";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";
import { siteConfig } from "@/config/site";
import { navigation } from "@/data/content";
import { useDialogBehavior } from "@/hooks/useDialogBehavior";
import { useUIStore } from "@/store/ui-store";

export function MobileMenu() {
  const open = useUIStore((s) => s.isMenuOpen);
  const toggleMenu = useUIStore((s) => s.toggleMenu);
  const close = useCallback(() => toggleMenu(false), [toggleMenu]);
  const panelRef = useRef<HTMLDivElement>(null);
  useDialogBehavior(open, panelRef, close);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          data-surface="naranja"
          className="grain fixed inset-0 z-40 flex flex-col overflow-hidden bg-naranja text-tueste lg:hidden"
          initial={{ clipPath: "circle(0% at 92% 4%)" }}
          animate={{ clipPath: "circle(150% at 92% 4%)" }}
          exit={{ clipPath: "circle(0% at 92% 4%)" }}
          transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
        >
          <CoffeeBranch className="pointer-events-none absolute -bottom-16 -right-24 w-[28rem] text-tinta/60" />
          <nav aria-label="Menú móvil" className="relative z-10 mt-28 flex-1 px-6 sm:px-10">
            <ul className="flex flex-col gap-1">
              {navigation.map((item, i) => (
                <li key={item.href} className="line-mask">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.7, delay: 0.25 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      className="group flex items-baseline gap-4 py-1 font-display text-[3.2rem] leading-[1.05] tracking-[-0.03em] text-crema sm:text-7xl"
                    >
                      <span className="font-sans text-xs font-semibold tracking-[0.2em] text-tueste/70">0{i + 1}</span>
                      <span className="transition-[font-style] group-hover:italic">{item.label}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>
          <motion.div
            className="relative z-10 flex flex-col gap-3 border-t border-tueste/20 px-6 py-6 text-sm sm:px-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <p className="font-medium">{siteConfig.claim}</p>
            <div className="flex items-center gap-4">
              {siteConfig.social
                .filter((s) => s.href)
                .map((s) => (
                  <a
                    key={s.id}
                    href={s.href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline"
                  >
                    <SocialIcon id={s.id} className="h-4 w-4" />
                    {s.label}
                  </a>
                ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
