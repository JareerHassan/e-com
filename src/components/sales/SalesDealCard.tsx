"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import type { SaleDealProduct } from "@/data/sales";
import { CountdownTimer } from "@/components/sales/CountdownTimer";

type Props = {
  product: SaleDealProduct;
  onQuickView: () => void;
  /** Show small flash timer when product has flashEndIso */
  showMiniTimer?: boolean;
  className?: string;
};

export function SalesDealCard({
  product: p,
  onQuickView,
  showMiniTimer,
  className = "",
}: Props) {
  const { addItem } = useCart();

  return (
    <article
      className={`group relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-card-hover)] ${className}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-muted-bg)]">
        <Image
          src={p.image}
          alt={p.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 25vw"
        />
        <div className="absolute inset-0 bg-[var(--color-primary)]/0 transition-colors duration-300 group-hover:bg-[var(--color-primary)]/10" />
        <span className="absolute left-3 top-3 rounded-full bg-[var(--color-primary)] px-2.5 py-1 text-xs font-bold text-white shadow-md">
          -{p.discountPercent}%
        </span>
        {showMiniTimer && p.flashEndIso && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-2 pb-2 pt-8">
            <CountdownTimer endIso={p.flashEndIso} compact className="justify-start" />
          </div>
        )}
        <button
          type="button"
          onClick={onQuickView}
          className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] shadow-md opacity-0 transition-all duration-300 group-hover:opacity-100 hover:text-[var(--color-primary)]"
        >
          Quick view
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[var(--color-text)] line-clamp-2">{p.name}</h3>
        <p className="mt-1 text-xs text-[var(--color-text-muted)]">{p.meta}</p>
        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-lg font-bold text-[var(--color-primary)]">
            ${p.salePrice.toFixed(2)}
          </span>
          <span className="text-sm text-[var(--color-text-muted)] line-through">
            ${p.originalPrice.toFixed(2)}
          </span>
        </div>
        <button
          type="button"
          onClick={() =>
            addItem({
              name: p.name,
              price: p.salePrice,
              image: p.image,
              color: p.color,
              size: p.size,
              quantity: 1,
            })
          }
          className="btn-gradient mt-4 w-full rounded-full py-2.5 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
