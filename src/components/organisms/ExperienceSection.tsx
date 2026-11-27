"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Eyebrow, Heading } from "@/components/atoms/Typography";
import { FlowerMark } from "@/components/illustrations/FlowerMark";
import { experienceContent } from "@/data/content";
import { products } from "@/data/products";
import { useGsapContext } from "@/hooks/useGsapContext";
import { cn } from "@/lib/utils";

/**
 * "Dos maneras de disfrutarlo": columna visual fija (sticky) cuyas imágenes
 * se revelan con máscara a medida que avanzan los paneles de texto.
 */
export function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);
  const slug = products[0]?.slug;

  useGsapContext(ref, ({ gsap, root, isDesktop }) => {
    const panels = gsap.utils.toArray<HTMLElement>("[data-exp-panel]", root);
    const images = gsap.utils.toArray<HTMLElement>("[data-exp-image]", root);
    const labels = gsap.utils.toArray<HTMLElement>("[data-exp-label]", root);

    panels.forEach((panel) => {
      gsap.from(panel.querySelectorAll("[data-exp-reveal]"), {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1.1,
        scrollTrigger: { trigger: panel, start: "top 72%" },
      });
    });

    if (isDesktop && images[1]) {
      gsap.fromTo(
        images[1],
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: panels[1], start: "top 90%", end: "top 30%", scrub: true },
        },
      );
      gsap.fromTo(images[0].querySelector("img"), { scale: 1 }, {
        scale: 1.18,
        ease: "none",
        scrollTrigger: { trigger: panels[1], start: "top 90%", end: "top 30%", scrub: true },
      });
      if (labels.length === 2) {
        gsap.fromTo(labels[0], { yPercent: 0 }, {
          yPercent: -110,
          ease: "none",
          scrollTrigger: { trigger: panels[1], start: "top 70%", end: "top 45%", scrub: true },
        });
        gsap.fromTo(labels[1], { yPercent: 110 }, {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: panels[1], start: "top 70%", end: "top 45%", scrub: true },
        });
      }
      gsap.fromTo(
        root.querySelector("[data-exp-progress]"),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root.querySelector("[data-exp-track]"), start: "top 60%", end: "bottom 60%", scrub: true },
        },
      );
    }
  });

  return (
    <section
      ref={ref}
      id="experiencia"
      data-surface="tinta"
      aria-labelledby="experiencia-title"
      className="relative bg-tinta-noche py-28 text-crema sm:py-36"
    >
      <Container>
        <div className="mb-16 max-w-3xl lg:mb-24">
          <Eyebrow className="text-naranja-claro">{experienceContent.eyebrow}</Eyebrow>
          <Heading id="experiencia-title" className="mt-6">
            {experienceContent.title}
          </Heading>
        </div>

        <div data-exp-track className="relative grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Columna visual sticky (escritorio) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 h-[calc(100vh-9rem)] max-h-[46rem]">
              <div className="relative h-full overflow-hidden rounded-[2.5rem]">
                {experienceContent.options.map((opt, i) => (
                  <div key={opt.grind} data-exp-image className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
                    <Image
                      src={opt.image.src}
                      alt={opt.image.alt}
                      fill
                      sizes="45vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-tinta-noche/70 via-transparent to-transparent" />
                  </div>
                ))}
                <div className="absolute bottom-8 left-8 z-10 h-[4.5rem] overflow-hidden">
                  {experienceContent.options.map((opt, i) => (
                    <p
                      key={opt.grind}
                      data-exp-label
                      className={cn("font-display text-6xl italic leading-[1.15]", i === 1 && "absolute left-0 top-0 translate-y-[110%]")}
                    >
                      {opt.title}
                    </p>
                  ))}
                </div>
              </div>
              {/* Progreso */}
              <div aria-hidden className="absolute -right-10 top-0 h-full w-px bg-crema/15">
                <div data-exp-progress className="h-full w-full origin-top bg-naranja" />
              </div>
            </div>
          </div>

          {/* Paneles */}
          <div className="flex flex-col gap-24 lg:gap-0">
            {experienceContent.options.map((opt, i) => (
              <article
                key={opt.grind}
                data-exp-panel
                aria-labelledby={`exp-${opt.grind}`}
                className="flex flex-col justify-center lg:min-h-[85vh]"
              >
                <div data-exp-reveal className="relative mb-8 aspect-[4/3] overflow-hidden rounded-[2rem] lg:hidden">
                  <Image src={opt.image.src} alt={opt.image.alt} fill sizes="100vw" className="object-cover" />
                </div>
                <p data-exp-reveal className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-naranja-claro">
                  <span className="font-display text-2xl italic tracking-normal">0{i + 1}</span>
                  <span className="h-px w-10 bg-current" />
                  {opt.kicker.toUpperCase()}
                </p>
                <h3 id={`exp-${opt.grind}`} data-exp-reveal className="mt-5 font-display text-[clamp(3rem,2rem+3vw,5rem)] leading-none tracking-[-0.03em]">
                  {opt.title}
                </h3>
                <p data-exp-reveal className="mt-6 max-w-md text-lg leading-relaxed text-crema/80">
                  {opt.body}
                </p>
                <ol data-exp-reveal className="mt-10 grid max-w-md gap-px overflow-hidden rounded-2xl border border-crema/15 bg-crema/15">
                  {opt.steps.map((step, s) => (
                    <li key={step} className="flex items-center gap-4 bg-tinta-noche px-5 py-4">
                      <FlowerMark className="h-4 w-4 shrink-0 text-naranja" />
                      <span className="text-sm text-crema/60">Paso {s + 1}</span>
                      <span className="font-medium">{step}</span>
                    </li>
                  ))}
                </ol>
                {slug ? (
                  <div data-exp-reveal className="mt-10">
                    <ButtonLink
                      href={`/cafes/${slug}?molienda=${opt.grind}`}
                      variant="cream"
                      iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}
                    >
                      Comprar {opt.title.toLowerCase()}
                    </ButtonLink>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
