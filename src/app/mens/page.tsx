import type { Metadata } from "next";
import { MensPageClient } from "@/components/mens/MensPageClient";

export const metadata: Metadata = {
  title: "Men's Collection | Lumina",
  description:
    "Browse men's shirts, pants, shoes, and accessories with filters, sorting, and a smooth shopping experience.",
};

export default function MensPage() {
  return <MensPageClient />;
}
