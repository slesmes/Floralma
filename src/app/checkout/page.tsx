import type { Metadata } from "next";
import { CheckoutTemplate } from "@/components/templates/CheckoutTemplate";

export const metadata: Metadata = {
  title: "Finalizar pedido",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout" },
};

export default function CheckoutPage() {
  return <CheckoutTemplate />;
}
