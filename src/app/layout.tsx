import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { CartDrawer } from "@/components/organisms/CartDrawer";
import { CartToast } from "@/components/organisms/CartToast";
import { Footer } from "@/components/organisms/Footer";
import { Navbar } from "@/components/organisms/Navbar";
import { siteConfig } from "@/config/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · Café de Supía, Caldas`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["café de Supía", "café de Caldas", "café colombiano", "café en grano", "café molido", "Floralma"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: `${siteConfig.name} · ${siteConfig.claim}`,
    description: siteConfig.description,
    images: [{ url: "/images/empaque-floralma.jpg", width: 640, height: 640, alt: "Empaque de Café Floralma" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · ${siteConfig.claim}`,
    description: siteConfig.description,
    images: ["/images/empaque-floralma.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#eb4d1d",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#contenido"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-tinta-noche px-5 py-3 text-sm font-medium text-crema transition-transform focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <AppProviders>
          <Navbar />
          <main id="contenido">{children}</main>
          <Footer />
          <CartDrawer />
          <CartToast />
        </AppProviders>
      </body>
    </html>
  );
}
