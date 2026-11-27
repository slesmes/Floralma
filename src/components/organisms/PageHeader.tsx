import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Typography";
import { CoffeeBranch } from "@/components/illustrations/CoffeeBranch";

export interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumbs?: Crumb[];
}

export function PageHeader({ eyebrow, title, intro, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-crema pb-14 pt-36 sm:pb-20 sm:pt-44">
      <CoffeeBranch className="pointer-events-none absolute -right-20 -top-10 w-[24rem] rotate-[200deg] text-tinta/15 sm:w-[30rem]" strokeWidth={1.1} />
      <Container className="relative">
        {breadcrumbs ? (
          <nav aria-label="Ruta de navegación" className="mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-cafe-suave">
              {breadcrumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="underline-offset-4 hover:text-cafe hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-cafe">
                      {c.label}
                    </span>
                  )}
                  {i < breadcrumbs.length - 1 ? <span aria-hidden>/</span> : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <Eyebrow className="text-naranja-hondo">{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-5xl font-display text-headline font-medium tracking-[-0.035em] text-balance">{title}</h1>
        {intro ? <div className="mt-6 max-w-2xl text-lg leading-relaxed text-cafe-suave">{intro}</div> : null}
      </Container>
    </section>
  );
}
