"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";
import { leafPaths } from "./botanical-paths";

/* Corona de laurel de cafeto: dos ramas en arco con hojas a ambos lados. */
const CX = 100;
const CY = 100;
const R = 80;
const r = (n: number) => Math.round(n * 10) / 10;

const leaf = leafPaths({ len: 26, w: 7.5 });
const smallLeaf = leafPaths({ len: 19, w: 5.5 });

interface LeafPos {
  x: number;
  y: number;
  angle: number;
  small: boolean;
}

/** Hojas de la rama izquierda (de abajo hacia arriba). */
const LEFT_LEAVES: LeafPos[] = Array.from({ length: 8 }).flatMap((_, i) => {
  const a = ((106 + i * 18) * Math.PI) / 180;
  const x = CX + R * Math.cos(a);
  const y = CY + R * Math.sin(a);
  const tx = -Math.sin(a);
  const ty = Math.cos(a);
  const rx = Math.cos(a);
  const ry = Math.sin(a);
  const outer = (Math.atan2(ty * 0.75 + ry * 0.65, tx * 0.75 + rx * 0.65) * 180) / Math.PI;
  const inner = (Math.atan2(ty * 0.8 - ry * 0.55, tx * 0.8 - rx * 0.55) * 180) / Math.PI;
  return [
    { x: r(x), y: r(y), angle: r(outer), small: false },
    { x: r(x), y: r(y), angle: r(inner), small: true },
  ];
});

const STEM = (() => {
  const a0 = (100 * Math.PI) / 180;
  const a1 = (240 * Math.PI) / 180;
  const p = (a: number) => `${r(CX + R * Math.cos(a))} ${r(CY + R * Math.sin(a))}`;
  return `M${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}`;
})();

interface LaurelProps {
  className?: string;
  children?: ReactNode;
  strokeWidth?: number;
}

export function Laurel({ className, children, strokeWidth = 1.3 }: LaurelProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();

  const draw = (d: string, key: string, delay: number) => (
    <motion.path
      key={key}
      d={d}
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      animate={reduce ? undefined : inView ? { pathLength: 1, opacity: 1 } : undefined}
      transition={{ duration: 1.2, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  );

  const branch = (side: "l" | "r") => (
    <g key={side} transform={side === "r" ? `translate(${CX * 2} 0) scale(-1 1)` : undefined}>
      {draw(STEM, `${side}-stem`, 0)}
      {LEFT_LEAVES.map((l, i) => {
        const p = l.small ? smallLeaf : leaf;
        const delay = 0.2 + Math.floor(i / 2) * 0.09;
        return (
          <g key={`${side}-${i}`} transform={`translate(${l.x} ${l.y}) rotate(${l.angle})`}>
            {draw(p.outline, "o", delay)}
            {draw(p.midrib, "m", delay + 0.15)}
          </g>
        );
      })}
    </g>
  );

  return (
    <div className={cn("relative aspect-square", className)}>
      <svg
        ref={ref}
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        {branch("l")}
        {branch("r")}
      </svg>
      {children ? <div className="absolute inset-[22%] flex flex-col items-center justify-center text-center">{children}</div> : null}
    </div>
  );
}
