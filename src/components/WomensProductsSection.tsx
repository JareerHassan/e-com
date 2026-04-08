"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductCard, type ShowcaseProduct } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";

const womensProducts: ShowcaseProduct[] = [
  {
    src: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
    name: "Aria Heel Sandal",
    price: 139,
    sale: true,
    meta: "Heels · Nude · US 8",
    slug: "aria-heel-sandal",
  },
  {
    src: "https://images.unsplash.com/photo-1543508282-5c1f427f023f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fHNob2VzfGVufDB8fDB8fHww",
    name: "Luxe Stride Loafer",
    price: 119,
    sale: false,
    meta: "Leather · Tan · US 7",
    slug: "luxe-stride-loafer",
  },
  {
    src: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80",
    name: "Cloudwalk Sneaker",
    price: 149,
    sale: true,
    meta: "Sneakers · Blush · US 9",
    slug: "cloudwalk-sneaker",
  },
  {
    src: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=80",
    name: "Minimal Slide",
    price: 89,
    sale: false,
    meta: "Slides · Black · US 8",
    slug: "minimal-slide",
  },
];

export function WomensProductsSection() {
  const [quick, setQuick] = useState<string | null>(null);

  return (
    <section
      id="womens"
      className="border-t border-[var(--color-border)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Women&apos;s
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
              Curated for her
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
              Elevated textures and refined fits—distinct from our men&apos;s line,
              with a soft rose-tinted backdrop for visual separation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/womens"
              className="text-sm font-semibold text-[var(--color-primary)] transition-colors hover:underline"
            >
              View all women&apos;s
            </Link>
            <Link
              href="/#mens"
              className="text-sm font-semibold text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] hover:underline"
            >
              Shop men&apos;s
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {womensProducts.map((p) => (
            <ProductCard
              key={p.name}
              product={p}
              onQuickView={() => setQuick(p.name)}
            />
          ))}
        </div>
      </div>

      <QuickViewModal
        productName={quick}
        onClose={() => setQuick(null)}
        browseHref="#womens"
      />
    </section>
  );
}
