import type { ReactNode } from "react";
import { Container } from "@/components/atoms/Container";
import { type Crumb, PageHeader } from "@/components/organisms/PageHeader";

/** Plantilla genérica para páginas de contenido (contacto, legales). */
export function ContentTemplate({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumbs?: Crumb[];
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} breadcrumbs={breadcrumbs} />
      <section className="bg-crema pb-28 sm:pb-36">
        <Container>{children}</Container>
      </section>
    </>
  );
}
