import type { Metadata } from "next";
import { SalesPageClient } from "@/components/sales/SalesPageClient";

export const metadata: Metadata = {
  title: "Sales & Deals | Lumina",
  description:
    "Limited-time offers, flash sales, and category deals—save up to 50% on Lumina favorites.",
};

export default function SalesPage() {
  return <SalesPageClient />;
}
