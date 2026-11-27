"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { cherryPaths, leafPaths, type LeafSpec } from "./botanical-paths";

const STEMS = [
  "M70 515 C 110 430, 120 360, 150 300 S 210 170, 290 40",
  "M150 300 C 190 292, 240 302, 300 332",
  "M204 176 C 165 152, 122 150, 72 166",
  "M118 410 C 96 404, 78 398, 60 384",
];

const LEAVES: LeafSpec[] = [
  { x: 118, y: 408, len: 150, w: 34, angle: 196 },
  { x: 136, y: 344, len: 142, w: 31, angle: -24 },
  { x: 300, y: 332, len: 112, w: 27, angle: 34 },
  { x: 176, y: 236, len: 132, w: 30, angle: 194 },
  { x: 72, y: 166, len: 104, w: 25, angle: 168 },
  { x: 232, y: 118, len: 118, w: 27, angle: -38 },
  { x: 290, y: 40, len: 84, w: 20, angle: -62 },
  { x: 258, y: 78, len: 96, w: 22, angle: 214 },
];

const CHERRIES: Array<[number, number, number]> = [
  [164, 318, -12], [181, 311, 8], [172, 336, -4], [150, 328, 14],
  [216, 192, -8], [232, 186, 12], [224, 208, 0],
  [104, 432, 10], [88, 424, -14],
];

const cherry = cherryPaths(9, 11);

interface CoffeeBranchProps {
  className?: string;
  strokeWidth?: number;
  /** Dibuja los trazos al entrar en pantalla. */
  draw?: boolean;
}

export function CoffeeBranch({ className, strokeWidth = 1.6, draw = true }: CoffeeBranchProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const animate = draw && !reduce;

  let i = 0;
  const stroke = (d: string, key: string, extra?: number) => {
    const delay = (i++ % 40) * 0.035 + (extra ?? 0);
    return (
      <motion.path
        key={key}
        d={d}
        initial={animate ? { pathLength: 0, opacity: 0 } : false}
        animate={animate ? (inView ? { pathLength: 1, opacity: 1 } : undefined) : undefined}
        transition={{ duration: 1.6, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    );
  };

  return (
    <svg
      ref={ref}
      viewBox="0 0 360 520"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("overflow-visible", className)}
    >
      {STEMS.map((d, k) => stroke(d, `s${k}`))}
      {LEAVES.map((leaf, k) => {
        const p = leafPaths(leaf);
        return (
          <g key={`l${k}`} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
            {stroke(p.outline, "o", 0.2)}
            {stroke(p.midrib, "m", 0.4)}
            {p.veins.map((v, j) => stroke(v, `v${j}`, 0.55))}
          </g>
        );
      })}
      {CHERRIES.map(([x, y, a], k) => (
        <g key={`c${k}`} transform={`translate(${x} ${y}) rotate(${a})`}>
          {stroke(cherry.body, "b", 0.6)}
          {stroke(cherry.crown, "c", 0.9)}
          {stroke(cherry.shine, "h", 0.9)}
        </g>
      ))}
    </svg>
  );
}
