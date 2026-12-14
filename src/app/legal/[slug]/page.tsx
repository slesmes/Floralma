import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Badge } from "@/components/atoms/Badge";
import { PageLoading } from "@/components/molecules/PageLoading";
import { ContentTemplate } from "@/components/templates/ContentTemplate";
import { getLegalPage, legalPages } from "@/data/legal";

// Exportación estática: solo existen los slugs generados en el build; el resto es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return legalPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getLegalPage(slug);
  return {
    title: page?.title ?? "Información legal",
    alternates: { canonical: `/legal/${slug}` },
  };
}

async function LegalContent({ params }: { params: PageProps<"/legal/[slug]">["params"] }) {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) notFound();

  return (
    <ContentTemplate
      eyebrow="Información legal"
      title={page.title}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: page.title }]}
    >
      <div className="max-w-3xl">
        <Badge tone="provisional" className="mb-10 text-cafe-suave">
          Documento provisional
        </Badge>
        <div className="flex flex-col gap-10">
          {page.sections.map((s, i) => (
            <section key={s.heading} aria-labelledby={`legal-${i}`}>
              <h2 id={`legal-${i}`} className="font-display text-2xl">
                {i + 1}. {s.heading}
              </h2>
              <p className="mt-3 text-cafe-suave">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </ContentTemplate>
  );
}

export default function LegalPage({ params }: PageProps<"/legal/[slug]">) {
  return (
    <Suspense fallback={<PageLoading />}>
      <LegalContent params={params} />
    </Suspense>
  );
}
