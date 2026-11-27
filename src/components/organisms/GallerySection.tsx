"use client";

import Image from "next/image";
import { useRef } from "react";
import { Eyebrow } from "@/components/atoms/Typography";
import { galleryImages } from "@/data/content";
import { useGsapContext } from "@/hooks/useGsapContext";
import { cn } from "@/lib/utils";

/** Recorrido horizontal por la finca: se fija en escritorio y avanza con el scroll. */
export function GallerySection() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGsapContext(ref, ({ gsap, root, isDesktop }) => {
    const track = trackRef.current;
    if (!track) return;
    if (isDesktop) {
      const distance = () => track.scrollWidth - window.innerWidth + 96;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.querySelector("[data-gallery-pin]"),
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      track.querySelectorAll<HTMLElement>("[data-gallery-img]").forEach((img) => {
        gsap.fromTo(img, { xPercent: -8 }, {
          xPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: root.querySelector("[data-gallery-pin]"),
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    } else {
      gsap.from(track.children, {
        opacity: 0,
        y: 40,
        stagger: 0.08,
        duration: 1,
        scrollTrigger: { trigger: track, start: "top 85%" },
      });
    }
  });

  return (
    <section ref={ref} aria-labelledby="galeria-title" className="relative bg-crema pb-16 sm:pb-20">
      <div data-gallery-pin className="flex flex-col justify-center overflow-hidden motion-safe:lg:h-screen">
        <div className="mx-auto mb-10 flex w-full max-w-[90rem] items-end justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <div>
            <Eyebrow className="text-naranja-hondo">De la finca a tu taza</Eyebrow>
            <h2 id="galeria-title" className="mt-4 font-display text-title">
              Supía, Caldas <em className="font-normal text-cafe-suave">en imágenes</em>
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-cafe-suave lg:block">Fotografías compartidas por Floralma en Instagram.</p>
        </div>
        <div
          ref={trackRef}
          className="scrollbar-none flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:gap-6 sm:px-8 lg:px-12 motion-safe:lg:w-max motion-safe:lg:snap-none motion-safe:lg:overflow-visible"
          tabIndex={0}
          aria-label="Galería de la finca, desplázate horizontalmente"
        >
          {galleryImages.map((img, i) => {
            const portrait = img.height > img.width;
            return (
              <figure
                key={img.src}
                className={cn(
                  "group relative shrink-0 snap-center",
                  portrait ? "w-[68vw] sm:w-[38vw] lg:w-[22vw]" : "w-[82vw] sm:w-[52vw] lg:w-[36vw]",
                  i % 2 === 1 && "lg:mt-16",
                )}
              >
                <div className={cn("relative overflow-hidden rounded-[1.75rem]", portrait ? "aspect-[3/4]" : "aspect-[4/3]")}>
                  <div data-gallery-img className="absolute inset-[-8%]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 36vw, 82vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-floral)] group-hover:scale-105"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 flex items-center gap-3 text-sm">
                  <span className="font-display italic text-naranja-hondo">0{i + 1}</span>
                  <span className="text-cafe-suave">{img.caption}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
