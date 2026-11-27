import type { Metadata } from "next";
import { CartTemplate } from "@/components/templates/CartTemplate";

export const metadata: Metadata = {
  title: "Tu bolsa",
  robots: { index: false, follow: true },
  alternates: { canonical: "/carrito" },
};

export default function CartPage() {
  return <CartTemplate />;
}
