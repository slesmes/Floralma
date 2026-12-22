import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SocialIcon } from "@/components/atoms/Icon";
import { MapEmbed } from "@/components/molecules/MapEmbed";
import { ContactForm } from "@/components/organisms/ContactForm";
import { ContentTemplate } from "@/components/templates/ContentTemplate";
import { siteConfig } from "@/config/site";
import { mapsEmbedUrl, mapsUrl } from "@/lib/maps";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbele a Floralma, café de Supía, Caldas. Pedidos y consultas por WhatsApp.",
  alternates: { canonical: "/contacto" },
};

export default function ContactPage() {
  const { contact, location, schedule } = siteConfig;
  const socials = siteConfig.social.filter((s) => s.href);
  const place = `${location.farm}, ${location.vereda}, ${location.town}, ${location.region}, ${location.country}`;

  return (
    <ContentTemplate
      eyebrow="Contacto"
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]}
      title={
        <>
          Hablemos de <em className="font-normal text-naranja-hondo">café</em>
        </>
      }
      intro="Escríbenos para pedidos, dudas sobre presentaciones o para conocer más de Floralma."
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="rounded-[2rem] border border-cafe/10 bg-white/60 p-7 sm:p-10 lg:col-span-7">
          <h2 className="mb-8 font-display text-3xl">Envíanos un mensaje</h2>
          <ContactForm />
        </div>

        <aside data-surface="tinta" className="flex flex-col gap-8 rounded-[2rem] bg-tinta-noche p-7 text-crema sm:p-10 lg:col-span-5">
          <h2 className="font-display text-3xl">Encuéntranos</h2>
          <address className="flex flex-col gap-6 not-italic">
            <p className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-naranja" aria-hidden />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-crema/60">Finca</span>
                {mapsUrl ? (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${place} (abre Google Maps en una pestaña nueva)`}
                    className="underline-offset-4 hover:underline"
                  >
                    {place}
                  </a>
                ) : (
                  place
                )}
              </span>
            </p>
            {mapsEmbedUrl ? <MapEmbed src={mapsEmbedUrl} title={`Mapa: ${place}`} /> : null}
            <p className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-naranja" aria-hidden />
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-crema/60">Teléfono</span>
                <a href={`tel:${contact.phoneE164}`} className="underline-offset-4 hover:underline">
                  {contact.phoneDisplay}
                </a>
              </span>
            </p>
            {contact.email ? (
              <p className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-naranja" aria-hidden />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-crema/60">Correo</span>
                  <a href={`mailto:${contact.email}`} className="break-all underline-offset-4 hover:underline">
                    {contact.email}
                  </a>
                </span>
              </p>
            ) : null}
            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-naranja" aria-hidden />
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-crema/60">Horario de atención</span>
                <ul className="mt-1 flex flex-col gap-1">
                  {schedule.map((s) => (
                    <li key={s.days}>
                      {s.days}: <span className="text-crema/75">{s.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </address>
          <div className="mt-auto flex flex-wrap gap-3 border-t border-crema/15 pt-8">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-crema/25 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-crema hover:text-tueste"
              >
                <SocialIcon id={s.id} className="h-4 w-4" />
                {s.handle || s.label}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </ContentTemplate>
  );
}
