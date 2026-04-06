"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { getSlugForProductId } from "@/data/pdpCatalog";
import type { WomensProduct } from "@/data/womensProducts";

type Props = {
  product: WomensProduct;
  wishlisted: boolean;
  onToggleWishlist: () => void;
  onQuickView: () => void;
};

export function WomensProductCard({
  product: p,
  wishlisted,
  onToggleWishlist,
  onQuickView,
}: Props) {
  const { addItem } = useCart();
  const color = p.colors[0];
  const size = p.sizes[Math.min(1, p.sizes.length - 1)] ?? p.sizes[0];
  const hasDiscount = p.originalPrice != null && p.originalPrice > p.price;
  const detailSlug = getSlugForProductId(p.id);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[var(--shadow-card)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-muted-bg)]">
        {detailSlug ? (
          <Link href={`/product/${detailSlug}`} className="absolute inset-0 z-0">
            <Image
              src={p.image}
              alt={p.name}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </Link>
        ) : (
          <Image
            src={p.image}
            alt={p.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        )}
        <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {hasDiscount && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold text-white shadow-md">
            Sale
          </span>
        )}
        {p.isNew && (
          <span className="absolute right-4 top-4 z-10 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--color-text)] shadow-sm backdrop-blur-sm">
            New
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          className={`absolute right-3 top-14 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white/95 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 ${
            wishlisted ? "text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"
          }`}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <HeartIcon filled={wishlisted} className="h-5 w-5" />
        </button>

        <div className="absolute inset-x-3 bottom-3 z-20 flex translate-y-3 flex-col gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={onQuickView}
            className="w-full rounded-full border border-white/80 bg-white/95 py-2.5 text-sm font-semibold text-[var(--color-text)] shadow-lg backdrop-blur-sm transition-transform hover:scale-[1.02] hover:text-[var(--color-primary)]"
          >
            Quick view
          </button>
          <button
            type="button"
            onClick={() =>
              addItem({
                name: p.name,
                price: p.price,
                image: p.image,
                color: color?.name ?? "Default",
                size,
                quantity: 1,
              })
            }
            className="btn-gradient w-full rounded-full py-2.5 text-sm font-semibold shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Add to cart
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-[family-name:var(--font-heading)] text-base font-semibold leading-snug text-[var(--color-text)] line-clamp-2">
            {detailSlug ? (
              <Link
                href={`/product/${detailSlug}`}
                className="transition-colors hover:text-[var(--color-primary)]"
              >
                {p.name}
              </Link>
            ) : (
              p.name
            )}
          </h3>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-[var(--color-primary)]">
            ${p.price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-[var(--color-text-muted)] line-through">
              ${p.originalPrice!.toFixed(2)}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-center gap-1 text-xs text-[var(--color-text-muted)]">
          <StarRow rating={p.rating} />
          <span className="ml-1 tabular-nums">{p.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>
  );
}

function StarRow({ rating }: { rating: number }) {
  const filled = Math.min(5, Math.round(rating));
  return (
    <span className="flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-3.5 w-3.5 ${
            i < filled ? "text-[var(--color-primary)]" : "text-[var(--color-border)]"
          }`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

function HeartIcon({
  className,
  filled,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      className={className}
      fill={filled ? "currentColor" : "none"}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    </svg>
  );
}
