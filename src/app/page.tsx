import type { Metadata } from "next";
import { JsonLd } from "@/components/atoms/JsonLd";
import { HomeTemplate } from "@/components/templates/HomeTemplate";
import { siteConfig } from "@/config/site";
import { organizationJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} · ${siteConfig.claim}` },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <HomeTemplate />
    </>
  );
}
