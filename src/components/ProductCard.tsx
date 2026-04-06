"use client";

import Image from "next/image";
import Link from "next/link";

export type ShowcaseProduct = {
  src: string;
  name: string;
  price: number;
  sale: boolean;
  meta: string;
  /** When set, image and title link to the product detail page */
  slug?: string;
};

type Props = {
  product: ShowcaseProduct;
  onQuickView: () => void;
};

export function ProductCard({ product: p, onQuickView }: Props) {
  const detailHref = p.slug ? `/product/${p.slug}` : null;

  return (
    <article className="group relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-muted-bg)]">
        {detailHref ? (
          <Link href={detailHref} className="absolute inset-0 z-0">
            <Image
              src={p.src}
              alt={p.name}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </Link>
        ) : (
          <Image
            src={p.src}
            alt={p.name}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        )}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[var(--color-primary)]/0 transition-colors duration-300 group-hover:bg-[var(--color-primary)]/15" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {p.sale && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[var(--color-primary)] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            Sale
          </span>
        )}
        <button
          type="button"
          onClick={onQuickView}
          className="absolute bottom-3 right-3 z-20 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] shadow-md opacity-0 transition-all duration-300 group-hover:opacity-100 hover:text-[var(--color-primary)]"
        >
          Quick view
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[var(--color-text)]">
          {detailHref ? (
            <Link
              href={detailHref}
              className="transition-colors hover:text-[var(--color-primary)]"
            >
              {p.name}
            </Link>
          ) : (
            p.name
          )}
        </h3>
        <p className="mt-1 text-xs text-[var(--color-text-muted)]">{p.meta}</p>
        <p className="mt-1 text-lg font-semibold text-[var(--color-primary)]">
          ${p.price.toFixed(2)}
        </p>
      </div>
    </article>
  );
}
