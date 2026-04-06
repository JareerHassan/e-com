"use client";

import { WomensProductCard } from "@/components/womens/WomensProductCard";
import type { WomensProduct } from "@/data/womensProducts";

type Props = {
  products: WomensProduct[];
  wishlist: Set<string>;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: WomensProduct) => void;
};

export function WomensProductsGrid({
  products,
  wishlist,
  onToggleWishlist,
  onQuickView,
}: Props) {
  if (products.length === 0) {
    return (
      <div className="rounded-[var(--radius-xl)] border border-dashed border-[var(--color-border)] bg-[var(--color-muted-bg)]/50 px-6 py-20 text-center animate-fade-in">
        <p className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--color-text)]">
          No pieces match your filters
        </p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Try widening your price range or clearing a filter to see more.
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
          <WomensProductCard
            product={p}
            wishlisted={wishlist.has(p.id)}
            onToggleWishlist={() => onToggleWishlist(p.id)}
            onQuickView={() => onQuickView(p)}
          />
        </div>
      ))}
    </div>
  );
}
