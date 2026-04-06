import type { Metadata } from "next";
import { WomensPageClient } from "@/components/womens/WomensPageClient";

export const metadata: Metadata = {
  title: "Women's Collection | Lumina",
  description:
    "Elegance meets style—shop dresses, tops, shoes, and accessories with refined filters and premium presentation.",
};

export default function WomensPage() {
  return <WomensPageClient />;
}
