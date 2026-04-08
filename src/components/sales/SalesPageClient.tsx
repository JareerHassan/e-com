"use client";

import { useState } from "react";
import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterSection } from "@/components/NewsletterSection";
import { QuickViewModal } from "@/components/QuickViewModal";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CategoryDealsSection } from "@/components/sales/CategoryDealsSection";
import { FlashSaleSection } from "@/components/sales/FlashSaleSection";
import { LimitedOfferBanner } from "@/components/sales/LimitedOfferBanner";
import { SalesHeroSection } from "@/components/sales/SalesHeroSection";
import { TopDealsSection } from "@/components/sales/TopDealsSection";
import { WhyShopWithUsSection } from "@/components/sales/WhyShopWithUsSection";

export function SalesPageClient() {
  const [quick, setQuick] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1">
        <SalesHeroSection />
        <FlashSaleSection onQuickView={setQuick} />
        <CategoryDealsSection />
        <TopDealsSection onQuickView={setQuick} />
        {/* <LimitedOfferBanner /> */}
        <WhyShopWithUsSection />
        <TestimonialsSection />
        {/* <NewsletterSection /> */}
      </main>
      <Footer />
      <CartSidebar />
      <QuickViewModal
        productName={quick}
        onClose={() => setQuick(null)}
        browseHref="/sales#top-deals"
      />
    </div>
  );
}
