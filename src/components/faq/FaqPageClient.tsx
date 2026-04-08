"use client";

import { useMemo, useState } from "react";
import { CartSidebar } from "@/components/CartSidebar";
import { FAQAccordionSection } from "@/components/FAQAccordionSection";
import { FAQCategories } from "@/components/FAQCategories";
import { FAQHeroSection } from "@/components/FAQHeroSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterSection } from "@/components/NewsletterSection";
import { SearchFAQSection } from "@/components/SearchFAQSection";
import { SupportSection } from "@/components/SupportSection";
import type { FaqCategoryId } from "@/data/faq";
import { faqItems } from "@/data/faq";

function normalize(s: string) {
  return s.toLowerCase().trim();
}

export function FaqPageClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategoryId | "all">("all");

  const filtered = useMemo(() => {
    const q = normalize(query);
    return faqItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        normalize(item.question).includes(q) ||
        normalize(item.answer).includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1">
        <FAQHeroSection />
        <FAQCategories active={category} onChange={setCategory} />
        <SearchFAQSection value={query} onChange={setQuery} />

        <FAQAccordionSection
          key={filtered.map((i) => i.id).join("|")}
          items={filtered}
        />
        <SupportSection />
        {/* <NewsletterSection /> */}
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}
