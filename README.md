# Floralma · Tienda online

Tienda de Café Floralma (Supía, Caldas). Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Motion + GSAP/ScrollTrigger + Lenis + Zustand + React Hook Form + Zod.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # exportación estática en out/
npm run lint
```

Para probar desde el celular con un túnel, `next dev` ya acepta `*.trycloudflare.com`; otros dominios se
añaden con `ALLOWED_DEV_ORIGINS="tienda.midominio.com,*.ngrok-free.app" npm run dev`.

## Despliegue en Cloudflare (sitio estático)

El proyecto usa `output: "export"`: `npm run build` genera `out/` con HTML/CSS/JS y no necesita servidor
(`next start` no aplica). Las imágenes se sirven sin optimizar (`images.unoptimized`), `robots.txt` y
`sitemap.xml` se generan en el build, y `public/_headers` define caché y cabeceras de seguridad.

- **Cloudflare Pages** (conectando el repo): comando de build `npm run build`, directorio de salida `out`,
  variable `NEXT_PUBLIC_SITE_URL=https://tu-dominio` si no es `https://floralma.co`.
- **Cloudflare Workers (Static Assets)**: `npm run build && npm run deploy` (usa `wrangler.jsonc`).
  `npm run preview` lo sirve en local como lo haría Cloudflare.

Limitaciones del modo estático: nada de Server Actions, Route Handlers con `Request`, `cookies()`/`headers()`,
rewrites/redirects en `next.config` ni rutas dinámicas fuera de `generateStaticParams` (cada café nuevo o
página legal nueva requiere volver a compilar). La pasarela de pago tendrá que funcionar desde el cliente
(widget/checkout alojado) o con una Cloudflare Function aparte.

`scripts/fix-export-segments.mjs` (corre solo como `postbuild`) ajusta los archivos de prefetch (`__next.*.txt`):

- Corrige un bug de Next al compilar en Windows, que los deja mal nombrados. En Linux no hace nada.
- Genera en `out/_redirects` una reescritura por cada archivo con `$` en el nombre (rutas dinámicas como
  `/cafes/[slug]`). Sin ella, Cloudflare responde 307 hacia la versión con `%24` en cada prefetch. Si
  creas `public/_redirects`, tus reglas se conservan; el bloque generado se reemplaza en cada build.

## Estructura (Atomic Design)

```
src/
  app/                  Páginas (Home, /cafes, /cafes/[slug], /carrito, /checkout, /contacto, /legal/[slug])
  components/
    atoms/              Button, Typography, Logo, Price, Badge, Divider, Container, Icon, Input, JsonLd
    molecules/          VariantSelector, QuantitySelector, ProductPrice, CartButton, NavigationItem,
                        FormField, CartLineItem, CartSummary, AddToCartButton, Accordion, EmptyCart,
                        SectionHeading, PageLoading, DeveloperCredit, MapEmbed
    organisms/          Navbar, MobileMenu, Footer, PageHeader, ProductCard, ProductGrid, ProductDetails,
                        CartDrawer, CartToast, ShoppingCart, CheckoutForm, ContactForm y las secciones
                        de la home (Hero, Origin, Products, Experience, Story, Recognitions, Benefits,
                        FinalCta)
    templates/          HomeTemplate, ProductListingTemplate, ProductDetailTemplate, CheckoutTemplate,
                        CartTemplate, ContentTemplate
    illustrations/      Flor del logo, rama botánica, sello de origen y empaque vectorial
    providers/          Lenis + GSAP, MotionConfig, rehidratación del carrito
  config/site.ts        Datos de marca, contacto, horarios, redes, flags de comercio
  data/                 Catálogo (products.ts), contenido editorial (content.ts), legales (legal.ts),
                        departamentos y municipios DANE (colombia.ts), países (countries.ts)
  hooks/                useCart, useProductSelection, useGsapContext, useDialogBehavior, useScrolled…
  store/                Zustand: carrito persistido en localStorage + estado de UI
  lib/                  Envíos (shipping), validación Zod (validation), mensajes de WhatsApp (whatsapp),
                        enlaces de Google Maps (maps), datos estructurados JSON-LD (structured-data), GSAP y animaciones
  lib/payments/         Contrato PaymentGateway (sin pasarela conectada todavía)
public/images/          Fotos del sitio; los reconocimientos van en reconocimientos/
```

## Dónde editar el contenido

| Qué | Dónde |
| --- | --- |
| Catálogo, precios, ficha técnica y fotos de cada café | `src/data/products.ts` |
| Textos de la home (hero, origen, historia, experiencia, beneficios, CTA final) | `src/data/content.ts` |
| Reconocimientos (el primero es el destacado) | `src/data/content.ts` → `recognitionsContent`; fotos en `public/images/reconocimientos/` |
| Tarifa de envío y municipios sin costo | `src/config/site.ts` → `commerce.shipping` (municipios DANE en `src/data/colombia.ts`) |
| Contacto, horarios y redes (`href: null` oculta una red) | `src/config/site.ts` |
| Ubicación en Google Maps (`null` oculta el mapa y el enlace) | `src/config/site.ts` → `location.coordinates` |
| Textos legales (términos, privacidad, envíos y devoluciones) | `src/data/legal.ts` |

Al cambiar una foto, actualiza su `width` y `height` en el archivo de datos con las medidas reales: se usan
para la proporción y para los metadatos Open Graph.

## Mapa de Google

En `/contacto`, el mapa solo se carga cuando la persona toca «Ver mapa de Google» (`MapEmbed`): antes de eso
no hay ninguna conexión con Google, y la elección no se guarda. La dirección de `/contacto` y del pie de página
abre Google Maps en otra pestaña.

- La política de privacidad describe este comportamiento. Si cambia, actualiza también `src/data/legal.ts`
  (texto y `updatedAt`).
- La CSP de `public/_headers` permite en `frame-src` solo `www.google.com` y `consent.google.com`. `next dev`
  no aplica esas cabeceras: para probarlas, usa `npm run build && npm run preview`.
- En el modo celular de Chrome DevTools el mapa puede verse a la mitad del cuadro. Es un fallo del simulador con
  densidad de pantalla (DPR) mayor que 1, no del sitio: pon el DPR en 1.

## Pendiente

| Qué | Dónde |
| --- | --- |
| Pasarela de pago (Wompi, Mercado Pago, PayU…) | Implementar `PaymentGateway` en `src/lib/payments/` |
| Confirmar el punto del mapa: queda a unos 700 m del lugar «Floralma café» de Google Maps | `src/config/site.ts` → `location.coordinates` |
| Dominio definitivo y razón social (marcados con `TODO`) | `src/config/site.ts` → `url`, `legalName` |

Mientras no haya pasarela, el checkout valida el formulario y ofrece enviar el pedido por WhatsApp; **no simula pagos**.
