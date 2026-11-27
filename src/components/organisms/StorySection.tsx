"use client";

import Image from "next/image";
import { useRef } from "react";
import { Badge } from "@/components/atoms/Badge";
import { Container } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Typography";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";
import { OriginSeal } from "@/components/illustrations/OriginSeal";
import { storyContent } from "@/data/content";
import { useGsapContext } from "@/hooks/useGsapContext";

/** Sección editorial de identidad con la foto de la familia. */
export function StorySection() {
  const ref = useRef<HTMLElement>(null);

  useGsapContext(ref, ({ gsap, root }) => {
    const frame = root.querySelector("[data-story-frame]");
    const photo = root.querySelector("[data-story-photo]");

    gsap.fromTo(
      frame,
      { clipPath: "inset(18% 22% 18% 22% round 2.5rem)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 2.5rem)",
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top 85%", end: "center 55%", scrub: true },
      },
    );
    gsap.fromTo(
      photo,
      { scale: 1.35, yPercent: -6 },
      {
        scale: 1.05,
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
    gsap.fromTo(
      root.querySelector("[data-story-secondary]"),
      { yPercent: 30 },
      { yPercent: -20, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
    );
    gsap.from(root.querySelectorAll("[data-story-line]"), {
      yPercent: 110,
      rotate: 2,
      stagger: 0.12,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: root.querySelector("[data-story-title]"), start: "top 80%" },
    });
    gsap.from(root.querySelectorAll("[data-story-reveal]"), {
      y: 40,
      opacity: 0,
      stagger: 0.12,
      duration: 1.1,
      scrollTrigger: { trigger: root.querySelector("[data-story-copy]"), start: "top 80%" },
    });
  });

  const { photo, quote, paragraphs, isPlaceholder } = storyContent;

  return (
    <section ref={ref} id="historia" aria-labelledby="historia-title" className="relative overflow-hidden bg-crema py-28 sm:py-40">
      <CoffeeBranch className="pointer-events-none absolute -right-28 top-10 hidden w-[30rem] rotate-[160deg] text-tinta/15 lg:block" strokeWidth={1} />

      <Container>
        <div className="grid items-start gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Composición fotográfica */}
          <div className="relative lg:col-span-7">
            <div data-story-frame className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-arena">
              <div data-story-photo className="absolute inset-0">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div
              data-story-secondary
              className="absolute -bottom-14 right-[-4%] w-[42%] overflow-hidden rounded-[1.75rem] border-[6px] border-crema shadow-2xl sm:right-[-8%]"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/productora-finca.jpg"
                  alt="Productora de Floralma con sombrero en el patio de la finca, con cerezas de café y bolsas del producto"
                  fill
                  sizes="(min-width: 1024px) 22vw, 40vw"
                  className="object-cover object-[35%_50%]"
                />
              </div>
            </div>
            <div className="absolute -left-4 -top-10 w-28 text-naranja sm:-left-10 sm:w-36">
              <OriginSeal id="story-seal" />
            </div>
          </div>

          {/* Texto */}
          <div className="lg:col-span-5 lg:pl-6 lg:pt-10">
            <Eyebrow className="text-naranja-hondo">{storyContent.eyebrow}</Eyebrow>
            <h2
              id="historia-title"
              data-story-title
              className="mt-6 font-display text-headline font-medium tracking-[-0.03em]"
            >
              {storyContent.title.map((line, i) => (
                <span key={line} className="line-mask">
                  <span data-story-line className="block">
                    {i === 2 ? <em className="font-normal text-naranja-hondo">{line}</em> : line}
                  </span>
                </span>
              ))}
            </h2>

            <div data-story-copy className="mt-12 flex flex-col gap-8">
              <figure data-story-reveal className="relative border-l-2 border-naranja pl-6">
                <blockquote className="font-display text-2xl italic leading-snug text-cafe sm:text-[1.75rem]">
                  “{quote.text}”
                </blockquote>
                <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-cafe-suave">
                  — Floralma, en Instagram
                </figcaption>
              </figure>

              <div data-story-reveal className="flex flex-col gap-4">
                {isPlaceholder ? (
                  <Badge tone="provisional" className="self-start text-cafe-suave">
                    Texto provisional · pendiente de la historia real
                  </Badge>
                ) : null}
                {paragraphs.map((p, i) => (
                  <p
                    key={p}
                    className={
                      i === 0
                        ? "text-xl font-medium leading-relaxed text-cafe"
                        : "text-[1.05rem] leading-relaxed text-cafe-suave"
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
