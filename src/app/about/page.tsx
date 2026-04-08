import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/AboutHeroSection";
import { CallToActionSection } from "@/components/CallToActionSection";
import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterSection } from "@/components/NewsletterSection";
import { OurStorySection } from "@/components/OurStorySection";
import { OurTeamSection } from "@/components/OurTeamSection";
import { StatsSection } from "@/components/StatsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";

export const metadata: Metadata = {
  title: "About Us — Lumina",
  description:
    "Our story, team, and values—Lumina crafts modern footwear with comfort, quality, and care.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1">
        <AboutHeroSection />
        <OurStorySection />
        <WhyChooseUsSection />
        <OurTeamSection />
        <StatsSection />
        <TestimonialsSection />
        <CallToActionSection />
        {/* <NewsletterSection /> */}
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}
