"use client";

import { SalesDealCard } from "@/components/sales/SalesDealCard";
import { flashSaleProducts } from "@/data/sales";

type Props = {
  onQuickView: (productName: string) => void;
};

export function FlashSaleSection({ onQuickView }: Props) {
  return (
    <section
      id="flash-sale"
      className="scroll-mt-24 border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Flash sale
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
              Heaviest discounts
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--color-text-muted)]">
              Move fast—these prices won&apos;t last. Swipe on mobile or browse the grid
              below.
            </p>
          </div>
        </div>

        <div className="mt-10 lg:hidden">
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 scrollbar-thin">
            {flashSaleProducts.map((p) => (
              <div
                key={p.id}
                className="w-[min(85vw,320px)] shrink-0 snap-start"
              >
                <SalesDealCard
                  product={p}
                  onQuickView={() => onQuickView(p.name)}
                  showMiniTimer
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 hidden gap-6 lg:grid lg:grid-cols-4 xl:grid-cols-4">
          {flashSaleProducts.map((p) => (
            <SalesDealCard
              key={p.id}
              product={p}
              onQuickView={() => onQuickView(p.name)}
              showMiniTimer
            />
          ))}
        </div>
      </div>
    </section>
  );
}
