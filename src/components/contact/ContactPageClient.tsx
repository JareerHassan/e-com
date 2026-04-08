"use client";

import { CartSidebar } from "@/components/CartSidebar";
import { ContactFormSection } from "@/components/ContactFormSection";
import { ContactHeroSection } from "@/components/ContactHeroSection";
import { ContactInfoSection } from "@/components/ContactInfoSection";
import { ContactSupportSection } from "@/components/ContactSupportSection";
import { FAQLinkSection } from "@/components/FAQLinkSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MapSection } from "@/components/MapSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export function ContactPageClient() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1">
        <ContactHeroSection />
        <ContactInfoSection />
        <ContactFormSection />
        <MapSection />
        <ContactSupportSection />
        {/* <FAQLinkSection /> */}
        {/* <NewsletterSection /> */}
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}
