"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { HERO_PRODUCT } from "@/data/heroProduct";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920&q=85",
    alt: "Premium running sneaker on gradient background",
  },
  {
    src: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1920&q=85",
    alt: "Athletic footwear lifestyle shot",
  },
  {
    src: "https://images.unsplash.com/photo-1595950652756-1c3580a1e0b0?w=1920&q=85",
    alt: "Sneaker detail and texture",
  },
];

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [parallax, setParallax] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();

  useEffect(() => {
    const t = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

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
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translateY(${parallax}px)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              i === index ? "z-0 opacity-100" : "z-0 opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
            {/* Soft white + brand gradient for readability */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/20 sm:from-white sm:via-white/75 sm:to-transparent"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)]/[0.06] via-transparent to-transparent to-60%"
              aria-hidden
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-4 py-16 sm:min-h-[78vh] sm:px-6 lg:px-8">
        <div className="max-w-xl animate-fade-in-up">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            Flagship · Lumina Air Runner Pro
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-[var(--line-tight)] tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
            All-day comfort.
            <span className="mt-1 block text-[var(--color-text)]/90">
              Zero compromise.
            </span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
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

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? "w-8 bg-[var(--color-primary)]"
                : "w-2.5 bg-[var(--color-text-muted)]/30 hover:bg-[var(--color-text-muted)]/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
