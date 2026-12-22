import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SocialIcon } from "@/components/atoms/Icon";
import { Logo } from "@/components/atoms/Logo";
import { OriginSeal } from "@/components/illustrations/OriginSeal";
import { DeveloperCredit } from "@/components/molecules/DeveloperCredit";
import { siteConfig } from "@/config/site";
import { legalLinks, navigation } from "@/data/content";
import { mapsUrl } from "@/lib/maps";

const shopLinks = [
  { label: "Café en grano", href: "/cafes/cafe-floralma-supia?molienda=grano" },
  { label: "Café molido", href: "/cafes/cafe-floralma-supia?molienda=molido" },
  { label: "Tu bolsa", href: "/carrito" },
];

export function Footer() {
  const { contact, location, schedule } = siteConfig;
  const socials = siteConfig.social.filter((s) => s.href);
  const place = (
    <>
      {location.farm}, {location.vereda}
      <br />
      {location.town}, {location.region}, {location.country}
    </>
  );

  return (
    <footer data-surface="tinta" className="relative overflow-hidden bg-tinta-noche text-crema">
      <div className="mx-auto w-full max-w-[90rem] px-5 pb-10 pt-20 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="text-naranja">
              <Logo stacked={false} />
            </div>
            <p className="max-w-sm text-crema/70">{siteConfig.description}</p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} de Floralma (se abre en una pestaña nueva)`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-crema/20 transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-naranja hover:text-tueste"
                >
                  <SocialIcon id={s.id} className="h-[1.1rem] w-[1.1rem]" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Navegación del pie" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-naranja-claro">Explora</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {navigation.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-crema/80 transition-colors hover:text-crema">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-naranja-claro">Tienda</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {shopLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-crema/80 transition-colors hover:text-crema">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-naranja-claro">Legal</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-crema/80 transition-colors hover:text-crema">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <address className="flex flex-col gap-5 not-italic lg:col-span-3">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-naranja-claro">Contacto</h2>
            <p className="flex gap-3 text-crema/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-naranja" aria-hidden />
              {mapsUrl ? (
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-crema">
                  {place}
                  <span className="sr-only"> (abre Google Maps en una pestaña nueva)</span>
                </a>
              ) : (
                <span>{place}</span>
              )}
            </p>
            <a href={`tel:${contact.phoneE164}`} className="flex gap-3 text-crema/80 transition-colors hover:text-crema">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-naranja" aria-hidden />
              {contact.phoneDisplay}
            </a>
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="flex gap-3 break-all text-crema/80 transition-colors hover:text-crema">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-naranja" aria-hidden />
                {contact.email}
              </a>
            ) : null}
            <div className="flex gap-3 text-crema/80">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-naranja" aria-hidden />
              <ul className="flex flex-col gap-1 text-sm">
                {schedule.map((s) => (
                  <li key={s.days}>
                    <span className="text-crema">{s.days}</span>
                    <br />
                    {s.hours}
                  </li>
                ))}
              </ul>
            </div>
          </address>
        </div>

        <div className="relative mt-20 flex items-end justify-between gap-6 overflow-hidden">
          {/* El tamaño se ajusta al espacio disponible (cqi) para que la palabra nunca se corte. */}
          <div className="@container min-w-0 flex-1">
            <p
              aria-hidden
              className="select-none whitespace-nowrap font-display font-extrabold leading-[0.8] tracking-[-0.05em] text-crema/[0.06]"
              style={{ fontSize: "min(25.5cqi, 2rem + 17vw, 19rem)" }}
            >
              Floralma
            </p>
          </div>
          <OriginSeal id="footer-seal" className="mb-4 hidden w-32 shrink-0 text-naranja sm:block" />
        </div>

        <DeveloperCredit className="mt-6" />

        <div className="mt-6 flex flex-col gap-3 border-t border-crema/10 pt-6 text-xs text-crema/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© Floralma · Café de Supía. Todos los derechos reservados.</p>
          <p>Pagos en línea: integración pendiente · Pedidos por WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}
