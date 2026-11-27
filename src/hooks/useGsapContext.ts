"use client";

import { type DependencyList, type RefObject, useLayoutEffect } from "react";
import { gsap, MOTION_OK, registerGsap } from "@/lib/gsap";

/**
 * Ejecuta animaciones GSAP dentro de un `gsap.matchMedia` acotado al
 * elemento. Solo se crean si el usuario no pidió reducir movimiento, y se
 * limpian (tweens + ScrollTriggers) al desmontar.
 */
export function useGsapContext(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: { gsap: typeof gsap; root: HTMLElement; isDesktop: boolean }) => void,
  deps: DependencyList = [],
) {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    registerGsap();
    const mm = gsap.matchMedia(root);
    mm.add(
      { motion: MOTION_OK, desktop: "(min-width: 1024px)" },
      (context) => {
        const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        setup({ gsap, root, isDesktop: desktop });
      },
    );
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
