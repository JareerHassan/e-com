import type { Metadata } from "next";
import { CheckoutPageClient } from "@/components/checkout/CheckoutPageClient";

export const metadata: Metadata = {
  title: "Checkout | Lumina",
  description: "Secure checkout with shipping and payment options.",
};

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}
