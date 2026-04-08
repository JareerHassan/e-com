import { CartSidebar } from "@/components/CartSidebar";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MensProductsSection } from "@/components/MensProductsSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { SaleBanner } from "@/components/SaleBanner";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WomensProductsSection } from "@/components/WomensProductsSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <MensProductsSection />
        <WomensProductsSection />
        <SaleBanner />
        <FeaturesSection />
        <TestimonialsSection />
        {/* <NewsletterSection /> */}
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
}
