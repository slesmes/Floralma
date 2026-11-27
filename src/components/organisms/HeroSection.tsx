"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "@/components/atoms/Button";
import { Eyebrow } from "@/components/atoms/Typography";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";
import { CoffeePouch } from "@/components/illustrations/CoffeePouch";
import { FlowerMark } from "@/components/illustrations/FlowerMark";
import { OriginSeal } from "@/components/illustrations/OriginSeal";
import { heroContent } from "@/data/content";
import { entrance } from "@/lib/entrance";

function useDepth(pointer: { x: MotionValue<number>; y: MotionValue<number> }, depth: number) {
  const x = useSpring(useTransform(pointer.x, (v) => v * depth), { stiffness: 80, damping: 20 });
  const y = useSpring(useTransform(pointer.y, (v) => v * depth), { stiffness: 80, damping: 20 });
  return { x, y };
}

const MARQUEE = ["Café de Supía", "En grano", "Molido", "125 g · 250 g · 500 g · 2,5 kg", "Variedad Castillo", "1602 m.s.n.m.", "Caldas, Colombia"];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const pointer = { x: useMotionValue(0), y: useMotionValue(0) };
  const deep = useDepth(pointer, 28);
  const mid = useDepth(pointer, -16);
  const near = useDepth(pointer, 10);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.x.set((e.clientX - rect.left) / rect.width - 0.5);
    pointer.y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-surface="naranja"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-naranja text-tueste"
    >
      {/* Rama de fondo gigante */}
      <motion.div aria-hidden style={{ x: deep.x, y: deep.y }} className="pointer-events-none absolute -left-40 -top-24 w-[46rem] text-tinta/25 lg:-left-24">
        <CoffeeBranch strokeWidth={1.1} />
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-[90rem] flex-1 items-center gap-10 px-5 pb-28 pt-32 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pb-24 lg:pt-28">
        {/* Texto */}
        <motion.div style={{ y: textY, opacity: fade }} className="lg:col-span-7">
          <div className="hero-anim" style={entrance("hero-fade-left", 0.9, 0.4)}>
            <Eyebrow className="text-tueste">{heroContent.eyebrow}</Eyebrow>
          </div>

          <h1
            id="hero-title"
            className="mt-7 font-display font-medium leading-[0.9] tracking-[-0.04em] text-crema"
            style={{ fontSize: "clamp(3.1rem, 0.9rem + 6.6vw, 8.2rem)" }}
          >
            {heroContent.titleLines.map((line, i) => (
              <span key={line} className="line-mask">
                <span className="hero-anim block" style={entrance("hero-line", 1.2, 0.55 + i * 0.12)}>
                  {line.includes("dulce") ? (
                    <>
                      corazón <em className="font-normal text-tueste">dulce</em>
                    </>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="hero-anim mt-8 max-w-md text-lg font-medium leading-relaxed sm:text-xl"
            style={entrance("hero-fade-up", 1, 1.05)}
          >
            {heroContent.body}
          </p>

          <div
            className="hero-anim mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={entrance("hero-fade-up", 1, 1.2)}
          >
            <ButtonLink href={heroContent.primaryCta.href} variant="cream" size="lg" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
              {heroContent.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={heroContent.secondaryCta.href} variant="outline-light" size="lg" className="text-tueste">
              {heroContent.secondaryCta.label}
            </ButtonLink>
          </div>
        </motion.div>

        {/* Escenario del producto */}
        <motion.div style={{ y: stageY, scale: stageScale }} className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] lg:col-span-5 lg:max-w-none">
          {/* Halo */}
          <div
            aria-hidden
            className="hero-anim absolute inset-[8%] rounded-full bg-crema/15"
            style={entrance("hero-halo", 1.6, 0.3)}
          />

          {/* Foto con máscara circular */}
          <motion.div style={{ x: mid.x, y: mid.y }} className="absolute bottom-[4%] left-[-4%] z-20 w-[40%]">
            <div
              className="hero-anim relative aspect-square overflow-hidden rounded-full border-[6px] border-naranja shadow-2xl"
              style={entrance("hero-circle", 1.4, 1.3)}
            >
              <Image
                src="/images/cerezas-cafe.jpg"
                alt="Cerezas de café recién cosechadas en la finca"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 16vw, 38vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Sello */}
          <motion.div style={{ x: near.x, y: near.y }} className="absolute right-[-2%] top-[2%] z-20 w-[30%] text-crema">
            <div className="hero-anim" style={entrance("hero-seal", 1.4, 1.1)}>
              <OriginSeal id="hero-seal" />
            </div>
          </motion.div>

          {/* Empaque protagonista */}
          <motion.div style={{ x: near.x, y: near.y }} className="absolute inset-x-[14%] top-[6%] z-10">
            <div
              className="hero-anim"
              style={{ rotate: "-5deg", ...entrance("hero-drop", 1.07, 0.7, { easing: "var(--ease-spring-drop)" }) }}
            >
              <div className="animate-float drop-shadow-[0_40px_40px_rgba(26,15,10,0.35)]" style={{ ["--float-r" as string]: "0deg" }}>
                <CoffeePouch grind="molido" grams={250} title="Bolsa de Café Floralma molido de 250 gramos" />
              </div>
            </div>
          </motion.div>

          {/* Pétalo flotante */}
          <motion.div aria-hidden style={{ x: deep.x, y: deep.y }} className="absolute bottom-[22%] right-[2%] z-20 w-[12%] text-crema">
            <div className="hero-anim" style={entrance("hero-petal", 1.8, 1.5, { fill: "both" })}>
              <FlowerMark />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#origen"
        className="hero-anim absolute bottom-20 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] lg:flex"
        style={entrance("hero-fade", 0.3, 2)}
      >
        Desliza
        <motion.span animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ArrowDown className="h-4 w-4" aria-hidden />
        </motion.span>
      </a>

      {/* Cinta inferior */}
      <div className="relative z-10 overflow-hidden border-t border-tueste/15 bg-tueste py-3.5 text-crema" aria-hidden>
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="flex items-center gap-10 pr-10 font-display text-lg italic">
              {item}
              <FlowerMark className="h-3.5 w-3.5 text-naranja" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
