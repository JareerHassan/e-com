"use client";

import { SalesDealCard } from "@/components/sales/SalesDealCard";
import { topDealsProducts } from "@/data/sales";

type Props = {
  onQuickView: (productName: string) => void;
};

export function TopDealsSection({ onQuickView }: Props) {
  return (
    <section
      id="top-deals"
      className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-muted-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Best sellers
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
              Top deals right now
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--color-text-muted)]">
              Fan favorites with the biggest savings—tap quick view for details or add
              straight to your bag.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {topDealsProducts.map((p) => (
            <SalesDealCard
              key={p.id}
              product={p}
              onQuickView={() => onQuickView(p.name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
