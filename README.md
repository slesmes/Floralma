# Floralma · Tienda online

Tienda de Café Floralma (Supía, Caldas). Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Motion + GSAP/ScrollTrigger + Lenis + Zustand + React Hook Form + Zod.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Estructura (Atomic Design)

```
src/
  app/                  Páginas (Home, /cafes, /cafes/[slug], /carrito, /checkout, /contacto, /legal/[slug])
  components/
    atoms/              Button, Typography, Logo, Price, Badge, Divider, Container, Icon, Input, JsonLd
    molecules/          VariantSelector, QuantitySelector, ProductPrice, CartButton, NavigationItem,
                        FormField, CartLineItem, CartSummary, AddToCartButton, Accordion, EmptyCart…
    organisms/          Navbar, MobileMenu, HeroSection, ProductCard, ProductGrid, ProductDetails,
                        CartDrawer, ShoppingCart, CheckoutForm, ContactForm, Footer, secciones de la home…
    templates/          HomeTemplate, ProductListingTemplate, ProductDetailTemplate, CheckoutTemplate,
                        CartTemplate, ContentTemplate
    illustrations/      Flor del logo, rama botánica, sello de origen y empaque vectorial
    providers/          Lenis + GSAP, MotionConfig, rehidratación del carrito
  config/site.ts        Datos de marca, contacto, horarios, redes, flags de comercio
  data/                 Catálogo (products.ts), contenido editorial (content.ts), legales (legal.ts)
  hooks/                useCart, useProductSelection, useGsapContext, useDialogBehavior…
  store/                Zustand: carrito persistido en localStorage + estado de UI
  lib/payments/         Contrato PaymentGateway (sin pasarela conectada todavía)
```

## Pendiente por parte del negocio

| Qué | Dónde |
| --- | --- |
| Precios | `src/data/products.ts` → `PRICE_BY_SIZE` (125 g, 250 g, 500 g, 2,5 kg) |
| Historia de la familia | `src/data/content.ts` → `storyContent` |
| **Reconocimientos** (hoy con textos e imágenes de referencia) | `src/data/content.ts` → `recognitionsContent` (el primero es el destacado); fotos en `public/images/reconocimientos/`; luego `isPlaceholder: false` |
| Tarifa de envío y municipios sin costo | `src/config/site.ts` → `commerce.shipping` (lista de municipios DANE en `src/data/colombia.ts`) |
| Textos legales | `src/data/legal.ts` |
| Dominio, correo, redes adicionales | `src/config/site.ts` |
| Pasarela de pago (Wompi, Mercado Pago, PayU…) | Implementar `PaymentGateway` en `src/lib/payments/` |
| Fotos en alta resolución | `public/images/` (las actuales vienen de Instagram, 640 px) |

Mientras no haya pasarela, el checkout valida el formulario y ofrece enviar el pedido por WhatsApp; **no simula pagos**.
