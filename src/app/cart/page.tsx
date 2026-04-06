import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Cart | Lumina",
  description: "Review your bag and proceed to secure checkout.",
};

export default function CartPage() {
  return <CartPageClient />;
}
