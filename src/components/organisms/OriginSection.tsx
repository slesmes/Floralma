"use client";

import Image from "next/image";
import { useRef } from "react";
import { Container } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Typography";
import { FlowerMark } from "@/components/illustrations/FlowerMark";
import { originFacts, originStatement } from "@/data/content";
import { useGsapContext } from "@/hooks/useGsapContext";

/**
 * Manifiesto de origen: texto que se "enciende" palabra a palabra con el
 * scroll y contadores con datos reales del empaque.
 */
export function OriginSection() {
  const ref = useRef<HTMLElement>(null);

  useGsapContext(ref, ({ gsap, root }) => {
    const words = root.querySelectorAll("[data-word]");
    gsap.fromTo(
      words,
      { opacity: 0.14 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.08,
        scrollTrigger: { trigger: root.querySelector("[data-statement]"), start: "top 80%", end: "bottom 45%", scrub: true },
      },
    );

    root.querySelectorAll<HTMLElement>("[data-counter]").forEach((el) => {
      const target = Number(el.dataset.counter);
      const obj = { v: 0 };
      el.textContent = "0";
      gsap.to(obj, {
        v: target,
        duration: 2.2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: () => {
          el.textContent = Math.round(obj.v).toString();
        },
      });
    });

    gsap.from(root.querySelectorAll("[data-fact-line]"), {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.4,
      stagger: 0.15,
      ease: "expo.out",
      scrollTrigger: { trigger: root.querySelector("[data-facts]"), start: "top 85%" },
    });

    gsap.fromTo(
      root.querySelector("[data-origin-photo]"),
      { clipPath: "inset(100% 0% 0% 0% round 999px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 999px)",
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: { trigger: root, start: "top 70%" },
      },
    );
  });

  return (
    <section ref={ref} id="origen" aria-labelledby="origen-title" className="relative overflow-hidden bg-crema py-28 sm:py-36">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-10 lg:col-span-3">
            <Eyebrow className="text-naranja-hondo">El origen</Eyebrow>
            <div data-origin-photo className="relative hidden aspect-[3/4] w-40 overflow-hidden rounded-full lg:block">
              <Image
                src="/images/brote-cafe.jpeg"
                alt="Mano sosteniendo un brote de cafeto en la finca"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-9">
            <h2 id="origen-title" className="sr-only">
              El origen de Floralma
            </h2>
            <p
              data-statement
              className="font-display text-[clamp(1.9rem,1rem+3.2vw,4.1rem)] leading-[1.08] tracking-[-0.025em] text-cafe text-balance"
            >
              {originStatement.split(" ").map((word, i) => (
                <span key={i} data-word className="inline">
                  {word}{" "}
                </span>
              ))}
              <FlowerMark className="ml-2 inline-block h-[0.7em] w-[0.7em] -translate-y-1 text-naranja" />
            </p>
          </div>
        </div>

        <dl data-facts className="mt-24 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {originFacts.map((fact) => (
            <div key={fact.label} className="relative pt-6">
              <span data-fact-line aria-hidden className="absolute inset-x-0 top-0 h-px bg-cafe/20" />
              <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-cafe-suave">{fact.label}</dt>
              <dd className="mt-3 flex items-baseline gap-2 font-display text-[clamp(3.2rem,2rem+3.5vw,5.5rem)] leading-none tracking-[-0.04em] text-naranja-hondo">
                {"prefix" in fact ? <span className="text-[0.4em] italic text-cafe">{fact.prefix}</span> : null}
                <span>
                  <span data-counter={fact.value} aria-hidden>
                    {fact.value}
                  </span>
                  <span className="sr-only">{fact.value}</span>
                  {fact.suffix}
                </span>
                {fact.unit ? <span className="text-[0.3em] font-medium not-italic text-cafe">{fact.unit}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
