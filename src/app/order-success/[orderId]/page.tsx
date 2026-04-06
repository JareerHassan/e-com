import type { Metadata } from "next";
import { OrderSuccessClient } from "@/components/order/OrderSuccessClient";

export const metadata: Metadata = {
  title: "Order confirmed | Lumina",
  description: "Your order was placed successfully.",
};

export default function OrderSuccessPage() {
  return <OrderSuccessClient />;
}
