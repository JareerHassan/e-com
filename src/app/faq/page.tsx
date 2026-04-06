import type { Metadata } from "next";
import { FaqPageClient } from "@/components/faq/FaqPageClient";

export const metadata: Metadata = {
  title: "FAQ — Lumina",
  description:
    "Answers about orders, shipping, returns, and payments. Search or browse by topic.",
};

export default function FaqPage() {
  return <FaqPageClient />;
}
