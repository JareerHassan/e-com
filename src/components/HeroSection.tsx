"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { HERO_PRODUCT } from "@/data/heroProduct";

export function HeroSection() {
  const [parallax, setParallax] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();

  // Parallax effect on scroll
  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const y = Math.min(window.scrollY, 400);
      setParallax(y * 0.08);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function buyNow() {
    addItem({
      name: HERO_PRODUCT.name,
      price: HERO_PRODUCT.price,
      image: HERO_PRODUCT.image,
      color: HERO_PRODUCT.color,
      size: HERO_PRODUCT.size,
      quantity: 1,
    });
  }

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[72vh] w-full overflow-hidden bg-[var(--color-bg)] sm:min-h-[78vh]"
    >
      {/* Static Background Image */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translateY(${parallax}px)` }}
      >
        <Image
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920&q=85"
          alt="Premium running sneaker on gradient background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Soft overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" aria-hidden />
        {/* <div className="absolute inset-0 bg-white/30" aria-hidden />  */}
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[78vh] sm:px-6 lg:px-8">
        <div className="max-w-xl animate-fade-in-up">

          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-semibold leading-[var(--line-tight)] tracking-tight text-white sm:text-5xl lg:text-6xl">
            All-day comfort.
            <span className="mt-1 block text-white">
              Zero compromise.
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-[var(--line-relaxed)] text-white/90">
            Responsive cushioning, breathable knit, and a silhouette built to
            stand out—your go-to pair for every run and every street.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={buyNow}
              className="btn-gradient inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Buy Now
            </button>
            <Link
              href="#mens"
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)]/80 px-6 py-3.5 text-base font-semibold text-[var(--color-text)] shadow-sm backdrop-blur-sm transition-colors hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
            >
              Explore collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}