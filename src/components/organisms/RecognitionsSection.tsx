"use client";

import Image from "next/image";
import { useRef } from "react";
import { Container } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Typography";
import { FlowerMark } from "@/components/illustrations/FlowerMark";
import { Laurel } from "@/components/illustrations/Laurel";
import { recognitionsContent } from "@/data/content";
import { useGsapContext } from "@/hooks/useGsapContext";
import { cn } from "@/lib/utils";

/**
 * Reconocimientos: un premio destacado con corona de laurel y una fila de
 * tarjetas para los demás. Los datos viven en `data/content.ts`.
 */
export function RecognitionsSection() {
  const ref = useRef<HTMLElement>(null);
  const { items } = recognitionsContent;
  const [featured, ...rest] = items;
  // La cuadrícula se adapta a cuántos reconocimientos hay además del destacado,
  // para que nunca quede una columna vacía en pantallas grandes.
  const columns = Math.min(rest.length, 3);
  const gridCols = { 1: "lg:mx-auto lg:max-w-3xl", 2: "lg:grid-cols-2 lg:gap-x-12", 3: "lg:grid-cols-3" }[columns];

  useGsapContext(ref, ({ gsap, root }) => {
    gsap.from(root.querySelectorAll("[data-rec-line]"), {
      yPercent: 110,
      rotate: 2,
      stagger: 0.12,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: root.querySelector("[data-rec-title]"), start: "top 82%" },
    });

    const frame = root.querySelector("[data-rec-frame]");
    if (frame) {
      gsap.fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0% round 2rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 2rem)",
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: frame, start: "top 80%" },
        },
      );
      gsap.fromTo(
        frame.querySelector("[data-rec-photo]"),
        { yPercent: -8, scale: 1.15 },
        {
          yPercent: 8,
          scale: 1.05,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }

    gsap.from(root.querySelectorAll("[data-rec-reveal]"), {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1.1,
      scrollTrigger: { trigger: root.querySelector("[data-rec-featured]"), start: "top 75%" },
    });

    gsap.from(root.querySelectorAll("[data-rec-card]"), {
      y: 70,
      opacity: 0,
      stagger: 0.14,
      duration: 1.1,
      scrollTrigger: { trigger: root.querySelector("[data-rec-grid]"), start: "top 85%" },
    });
  });

  if (!featured) return null;

  return (
    <section
      ref={ref}
      id="reconocimientos"
      data-surface="tinta"
      aria-labelledby="reconocimientos-title"
      className="relative overflow-hidden bg-tinta-noche py-28 text-crema sm:py-36"
    >
      {/* Flor gigante de fondo */}
      <FlowerMark className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] text-crema/[0.035]" />

      <Container className="relative">
        <header className="mb-16 flex flex-col justify-between gap-8 lg:mb-24 lg:flex-row lg:items-end">
          <div>
            <Eyebrow className="text-naranja-claro">{recognitionsContent.eyebrow}</Eyebrow>
            <h2
              id="reconocimientos-title"
              data-rec-title
              className="mt-6 font-display text-headline font-medium tracking-[-0.03em]"
            >
              {recognitionsContent.title.map((line, i) => (
                <span key={line} className="line-mask">
                  <span data-rec-line className="block">
                    {i === 1 ? <em className="font-normal text-naranja-claro">{line}</em> : line}
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <div className="flex max-w-sm flex-col gap-4 lg:items-end lg:text-right">
            <p className="text-lg leading-relaxed text-crema/75">{recognitionsContent.intro}</p>
          </div>
        </header>

        {/* Reconocimiento destacado */}
        <article data-rec-featured aria-labelledby={`${featured.id}-title`} className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div data-rec-frame className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-tinta">
              <div data-rec-photo className="absolute inset-0">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-tinta-noche/60 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 rounded-full bg-naranja px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-tueste">
                Destacado
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-8 lg:col-span-7">
            <div data-rec-reveal className="w-44 text-naranja sm:w-52">
              <Laurel>
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-crema/60">Premio</span>
                <span className="mt-1 font-display text-3xl leading-none text-crema sm:text-4xl">{featured.year}</span>
              </Laurel>
            </div>
            <div className="flex flex-col gap-4">
              <p data-rec-reveal className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-naranja-claro">
                {featured.awardedBy}
              </p>
              <h3
                id={`${featured.id}-title`}
                data-rec-reveal
                className="font-display text-[clamp(2.2rem,1.5rem+2.4vw,3.8rem)] leading-[1.02] tracking-[-0.03em]"
              >
                {featured.title}
              </h3>
              <p data-rec-reveal className="max-w-lg text-lg leading-relaxed text-crema/75 whitespace-pre-line">
                {featured.description}
              </p>
            </div>
          </div>
        </article>

        {/* Otros reconocimientos */}
        {rest.length > 0 ? (
          <ul data-rec-grid className={cn("mt-24 grid gap-6 lg:gap-8", columns > 1 && "sm:grid-cols-2", gridCols)}>
            {rest.map((item) => (
              <li key={item.id} data-rec-card>
                <article aria-labelledby={`${item.id}-title`} className="group flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-tinta">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-floral)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-tinta-noche/20 transition-colors duration-700 group-hover:bg-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-crema px-3 py-1.5 text-xs font-semibold text-tueste">
                      <FlowerMark className="h-3 w-3 text-naranja-hondo" />
                      {item.year}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-1 flex-col gap-2 border-t border-crema/15 pt-5">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-naranja-claro">{item.awardedBy}</p>
                    <h3
                      id={`${item.id}-title`}
                      className="font-display text-2xl leading-tight tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-floral)] group-hover:translate-x-1"
                    >
                      {item.title}
                    </h3>
                    <p className={cn("leading-relaxed text-crema/65 whitespace-pre-line", columns < 3 ? "text-base" : "text-sm")}>
                      {item.description}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
