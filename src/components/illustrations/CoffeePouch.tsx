"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/utils";
import { SIZE_OPTIONS } from "@/data/products";
import type { GrindType, SizeGrams } from "@/types/product";
import { PETAL_ANGLES, PETAL_PATH } from "./FlowerMark";
import { leafPaths } from "./botanical-paths";

const ORANGE = "#EB4D1D";
const INK = "#2B2A7A";

interface CoffeePouchProps {
  grind: GrindType;
  grams: SizeGrams;
  className?: string;
  /** Texto alternativo; cadena vacía = decorativo. */
  title?: string;
}

/** Borde superior dentado de la etiqueta (x: 50 → 250). */
const LABEL_PATH = (() => {
  let d = "M50 244";
  for (let x = 50; x < 250; x += 10) d += ` L${x + 5} 239 L${x + 10} 244`;
  return `${d} L250 360 L50 360 Z`;
})();

const leafA = leafPaths({ len: 70, w: 17 });
const leafB = leafPaths({ len: 52, w: 13 });

/**
 * Representación vectorial del empaque Floralma (bolsa blanca con etiqueta
 * naranja). La etiqueta refleja la presentación y el peso seleccionados.
 */
export function CoffeePouch({ grind, grams, className, title }: CoffeePouchProps) {
  const uid = useId().replace(/:/g, "");
  const shade = `pouch-shade-${uid}`;
  const shadow = `pouch-shadow-${uid}`;
  const crimp = `pouch-crimp-${uid}`;

  return (
    <svg
      viewBox="0 0 300 440"
      className={cn("h-auto w-full", className)}
      {...(title === ""
        ? { "aria-hidden": true }
        : {
            role: "img",
            "aria-label": title ?? `Bolsa de Café Floralma, ${grind === "grano" ? "en grano" : "molido"}, ${SIZE_OPTIONS[grams].label}`,
          })}
    >
      <defs>
        <linearGradient id={shade} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#d6d2d3" />
          <stop offset="0.08" stopColor="#f3f0ee" />
          <stop offset="0.42" stopColor="#ffffff" />
          <stop offset="0.78" stopColor="#f1eeec" />
          <stop offset="1" stopColor="#cfcacb" />
        </linearGradient>
        <filter id={shadow} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <pattern id={crimp} width="3" height="28" patternUnits="userSpaceOnUse">
          <rect width="1.2" height="28" fill="#000" opacity="0.06" />
        </pattern>
      </defs>

      {/* Sombra */}
      <ellipse cx="152" cy="420" rx="118" ry="11" fill="#1a0f0a" opacity="0.28" filter={`url(#${shadow})`} />

      {/* Cuerpo */}
      <path
        d="M34 30 Q150 24 266 30 L273 394 Q272 407 258 408 Q150 415 42 408 Q28 407 27 394 Z"
        fill={`url(#${shade})`}
      />
      {/* Sello superior */}
      <path d="M34 30 Q150 24 266 30 L267 58 Q150 53 33 58 Z" fill={`url(#${crimp})`} />
      <path d="M33 58 Q150 53 267 58" stroke="#000" strokeOpacity="0.08" fill="none" />
      <path d="M258 34 l6 4 l-6 4" stroke="#000" strokeOpacity="0.15" fill="none" />

      {/* Arrugas sutiles */}
      <g stroke="#000" strokeOpacity="0.05" fill="none" strokeWidth="2">
        <path d="M60 70 Q70 200 56 390" />
        <path d="M246 72 Q236 210 248 392" />
        <path d="M92 380 Q150 372 214 386" />
      </g>

      {/* Válvula */}
      <circle cx="150" cy="96" r="12" fill="#fff" stroke="#000" strokeOpacity="0.1" />
      <circle cx="150" cy="96" r="6" fill="none" stroke="#000" strokeOpacity="0.12" />
      <circle cx="150" cy="96" r="1.4" fill="#000" opacity="0.25" />

      {/* Ilustración botánica índigo */}
      <g stroke={INK} strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.9">
        <g transform="translate(206 138) rotate(-28)">
          <path d={leafA.outline} />
          <path d={leafA.midrib} />
          {leafA.veins.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <g transform="translate(92 132) rotate(206)">
          <path d={leafB.outline} />
          <path d={leafB.midrib} />
          {leafB.veins.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <g transform="translate(232 196) rotate(-20)">
          <ellipse rx="10" ry="7" />
          <path d="M-9 0 Q0 -3 9 0" />
        </g>
        <g transform="translate(250 186) rotate(18)">
          <ellipse rx="8" ry="5.6" />
          <path d="M-7 0 Q0 2.5 7 0" />
        </g>
      </g>

      {/* Logotipo */}
      <g transform="translate(150 146) scale(0.36)" fill="none" stroke={ORANGE} strokeWidth="3">
        {PETAL_ANGLES.map((a) => (
          <path key={a} d={PETAL_PATH} transform={`rotate(${a}) translate(0 -1.5)`} />
        ))}
      </g>
      <text
        x="150"
        y="200"
        textAnchor="middle"
        fill={ORANGE}
        style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 40, letterSpacing: "-0.01em" }}
      >
        Floralma
      </text>
      <text
        x="150"
        y="216"
        textAnchor="middle"
        fill={ORANGE}
        style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: 8, letterSpacing: "0.32em" }}
      >
        CAFÉ DE SUPIA
      </text>

      {/* Etiqueta naranja dentada */}
      <path
        d={LABEL_PATH}
        fill={ORANGE}
      />
      <g stroke="#fff" strokeOpacity="0.55" strokeWidth="0.8">
        <line x1="58" y1="290" x2="242" y2="290" />
        <line x1="58" y1="326" x2="242" y2="326" />
        <line x1="150" y1="252" x2="150" y2="290" />
        <line x1="150" y1="290" x2="150" y2="326" />
      </g>
      <g fill="#fff" style={{ fontFamily: "var(--font-sans)" }}>
        <text x="60" y="262" style={{ fontSize: 5.6, letterSpacing: "0.18em", fontWeight: 600 }} opacity="0.85">
          NIVEL DE TUESTE
        </text>
        <text x="60" y="279" style={{ fontSize: 9.2, fontWeight: 600 }}>
          Medio · Medio alto
        </text>
        <text x="158" y="262" style={{ fontSize: 5.6, letterSpacing: "0.18em", fontWeight: 600 }} opacity="0.85">
          ALTITUD
        </text>
        <text x="158" y="279" style={{ fontSize: 10.5, fontWeight: 600 }}>
          1602 m.s.n.m.
        </text>
        <text x="60" y="300" style={{ fontSize: 5.6, letterSpacing: "0.18em", fontWeight: 600 }} opacity="0.85">
          VARIEDAD
        </text>
        <text x="60" y="316" style={{ fontSize: 10.5, fontWeight: 600 }}>
          Castillo
        </text>
        <text x="158" y="300" style={{ fontSize: 5.6, letterSpacing: "0.18em", fontWeight: 600 }} opacity="0.85">
          PRESENTACIÓN
        </text>
        {(["grano", "molido"] as const).map((g, i) => (
          <g key={g} transform={`translate(${160 + i * 42} 312)`}>
            <circle r="3.4" fill="none" stroke="#fff" strokeWidth="0.9" />
            <motion.circle
              r="2"
              fill="#fff"
              initial={false}
              animate={{ scale: grind === g ? 1 : 0, opacity: grind === g ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
            />
            <text x="6.5" y="3.4" style={{ fontSize: 9.5, fontWeight: 600 }}>
              {g === "grano" ? "Grano" : "Molido"}
            </text>
          </g>
        ))}
        <text x="60" y="345" style={{ fontSize: 8.5, fontWeight: 500 }} opacity="0.95">
          100 % café de origen · Supía, Caldas
        </text>
      </g>

      {/* Peso */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.text
          key={grams}
          x="150"
          y="392"
          textAnchor="middle"
          fill={ORANGE}
          style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24 }}
          initial={{ opacity: 0, attrY: 404 }}
          animate={{ opacity: 1, attrY: 392 }}
          exit={{ opacity: 0, attrY: 380 }}
          transition={{ duration: 0.35 }}
        >
          {SIZE_OPTIONS[grams].label}
        </motion.text>
      </AnimatePresence>
    </svg>
  );
}
