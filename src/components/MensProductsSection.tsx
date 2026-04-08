"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductCard, type ShowcaseProduct } from "@/components/ProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";

const mensProducts: ShowcaseProduct[] = [
  {
    src: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80",
    name: "Court Classic Low",
    price: 129,
    sale: true,
    meta: "Sneakers · Black · US 9",
    slug: "court-classic-low",
  },
  {
    src: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80",
    name: "Trail Runner XT",
    price: 159,
    sale: false,
    meta: "Performance · Gray · US 10",
    slug: "trail-runner-xt",
  },
  {
    src: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80",
    name: "Urban Pulse Knit",
    price: 149,
    sale: true,
    meta: "Lifestyle · White · US 8",
    slug: "urban-pulse-knit",
  },
  {
    src: "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fHNob2VzfGVufDB8fDB8fHww",
    name: "Studio Slip-On",
    price: 99,
    sale: false,
    meta: "Casual · Beige · US 11",
    slug: "studio-slip-on",
  },
];

export function MensProductsSection() {
  const [quick, setQuick] = useState<string | null>(null);

  return (
    <section
      id="mens"
      className="border-t border-[var(--color-border)] bg-[#ffffff] px-4 py-[var(--space-section)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Men&apos;s
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
              Featured for him
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
              Performance silhouettes and everyday staples—built for comfort and
              clean lines.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/mens"
              className="text-sm font-semibold text-[var(--color-primary)] transition-colors hover:underline"
            >
              View all men&apos;s
            </Link>
            <Link
              href="/womens"
              className="text-sm font-semibold text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] hover:underline"
            >
              Shop women&apos;s
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mensProducts.map((p) => (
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
        browseHref="#mens"
      />
    </section>
  );
}
