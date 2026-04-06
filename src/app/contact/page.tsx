import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us — Lumina",
  description:
    "Reach Lumina by phone, email, or message. Visit our NYC showroom or send us a note—we’re here to help.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
