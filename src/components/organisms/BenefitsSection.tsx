"use client";

import { motion } from "motion/react";
import { Coffee, Flame, Leaf, MapPin, Mountain, Package, type LucideIcon } from "lucide-react";
import { Container } from "@/components/atoms/Container";
import { SectionHeading } from "@/components/molecules/SectionHeading";
import { benefits } from "@/data/content";

const ICONS: Record<(typeof benefits)[number]["icon"], LucideIcon> = {
  origin: MapPin,
  mountain: Mountain,
  leaf: Leaf,
  flame: Flame,
  cup: Coffee,
  bag: Package,
};

/**
 * Características diferenciales. Hoy muestra datos reales de la etiqueta;
 * nuevos beneficios comerciales se añaden en `data/content.ts`.
 */
export function BenefitsSection() {
  if (benefits.length === 0) return null;

  return (
    <section aria-labelledby="beneficios-title" className="relative bg-papel py-28 sm:py-36">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                id="beneficios-title"
                eyebrow="En cada bolsa"
                title={
                  <>
                    Lo que dice <em className="font-normal text-naranja-hondo">nuestra etiqueta</em>
                  </>
                }
                intro="Información tomada directamente del empaque de Café Floralma."
              />
            </div>
          </div>

          <ol className="lg:col-span-8">
            {benefits.map((b, i) => {
              const Icon = ICONS[b.icon];
              return (
                <motion.li
                  key={b.title}
                  className="group relative grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-2 py-9 sm:grid-cols-[5rem_auto_1fr] sm:gap-x-10"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px origin-left bg-cafe/15"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <span className="hidden font-display text-5xl italic leading-none text-naranja-hondo/80 sm:block">0{i + 1}</span>
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-cafe/15 text-tinta transition-[background-color,color,transform] duration-500 ease-[var(--ease-floral)] group-hover:rotate-12 group-hover:bg-tinta group-hover:text-crema">
                    <Icon className="h-6 w-6" strokeWidth={1.4} aria-hidden />
                  </span>
                  <div className="col-start-2 sm:col-start-3">
                    <h3 className="font-display text-[1.85rem] leading-tight tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-floral)] group-hover:translate-x-1">
                      {b.title}
                    </h3>
                    <p className="mt-2 max-w-md text-cafe-suave">{b.body}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
