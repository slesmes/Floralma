"use client";

import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { ButtonAnchor, ButtonLink } from "@/components/atoms/Button";
import { SocialIcon } from "@/components/atoms/Icon";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";
import { FlowerMark } from "@/components/illustrations/FlowerMark";
import { siteConfig } from "@/config/site";
import { finalCta } from "@/data/content";
import { useGsapContext } from "@/hooks/useGsapContext";

export function FinalCtaSection() {
  const ref = useRef<HTMLElement>(null);

  useGsapContext(ref, ({ gsap, root }) => {
    gsap.fromTo(
      root.querySelector("[data-cta-panel]"),
      { scale: 0.9, borderRadius: "4rem" },
      {
        scale: 1,
        borderRadius: "2.5rem",
        ease: "none",
        scrollTrigger: { trigger: root, start: "top bottom", end: "top 25%", scrub: true },
      },
    );
    gsap.from(root.querySelectorAll("[data-cta-line]"), {
      yPercent: 110,
      stagger: 0.1,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: root, start: "top 60%" },
    });
    gsap.to(root.querySelector("[data-cta-flower]"), {
      rotate: 220,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  return (
    <section ref={ref} aria-labelledby="cta-title" className="bg-crema px-3 py-3 sm:px-5 sm:py-5">
      <div
        data-cta-panel
        data-surface="naranja"
        className="grain relative isolate overflow-hidden rounded-[2.5rem] bg-naranja px-6 py-28 text-tueste sm:px-12 sm:py-36"
      >
        <CoffeeBranch className="pointer-events-none absolute -left-24 -top-10 w-[26rem] -rotate-12 text-tinta/40" strokeWidth={1.2} />
        <CoffeeBranch className="pointer-events-none absolute -bottom-24 -right-20 w-[28rem] rotate-[170deg] text-tinta/40" strokeWidth={1.2} />

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
          <div data-cta-flower className="mb-10 w-16 text-crema">
            <FlowerMark />
          </div>
          <h2
            id="cta-title"
            className="font-display font-medium leading-[0.95] tracking-[-0.035em] text-crema"
            style={{ fontSize: "clamp(2.6rem, 1rem + 5.4vw, 6.6rem)" }}
          >
            {finalCta.lines.map((line, i) => (
              <span key={line} className="line-mask">
                <span data-cta-line className="block">
                  {i === 2 ? <em className="font-normal text-tueste">{line}</em> : line}
                </span>
              </span>
            ))}
          </h2>
          <p className="mt-8 text-xl font-medium">{finalCta.body}</p>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={finalCta.cta.href} variant="cream" size="lg" iconRight={<ArrowRight className="h-4 w-4" aria-hidden />}>
              {finalCta.cta.label}
            </ButtonLink>
            <ButtonAnchor
              href={siteConfig.contact.whatsappShortLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline-light"
              size="lg"
              iconLeft={<SocialIcon id="whatsapp" className="relative h-4 w-4" />}
            >
              Escríbenos por WhatsApp
            </ButtonAnchor>
          </div>
        </div>
      </div>
    </section>
  );
}
