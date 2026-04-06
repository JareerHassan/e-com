"use client";

import { MensProductCard } from "@/components/mens/MensProductCard";
import type { MensProduct } from "@/data/mensProducts";

type Props = {
  products: MensProduct[];
  onQuickView: (product: MensProduct) => void;
};

export function MensProductsGrid({ products, onQuickView }: Props) {
  if (products.length === 0) {
    return (
      <div className="rounded-[var(--radius-xl)] border border-dashed border-[var(--color-border)] bg-[var(--color-muted-bg)]/50 px-6 py-20 text-center animate-fade-in">
        <p className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--color-text)]">
          No products match your filters
        </p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Adjust price range or clear filters to see more from the men&apos;s collection.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        <div
          key={p.id}
          className="animate-fade-in-up"
          style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }}
        >
          <MensProductCard product={p} onQuickView={() => onQuickView(p)} />
        </div>
      ))}
    </div>
  );
}
