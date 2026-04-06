"use client";

import Image from "next/image";
import Link from "next/link";
import type { ProductDetail } from "@/data/pdpCatalog";

type Props = {
  products: ProductDetail[];
  currentSlug: string;
};

export function RelatedProductsSection({ products, currentSlug }: Props) {
  const list = products.filter((p) => p.slug !== currentSlug).slice(0, 4);
  if (list.length === 0) return null;

  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-muted-bg)]/40 px-4 py-[var(--space-section)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--color-text)] sm:text-3xl">
          You may also like
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <Link
              key={p.slug}
              href={`/product/${p.slug}`}
              className="group overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-muted-bg)]">
                <Image
                  src={p.images[0]}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                  {p.categoryLabel}
                </p>
                <h3 className="mt-1 font-semibold text-[var(--color-text)] line-clamp-2 group-hover:text-[var(--color-primary)]">
                  {p.name}
                </h3>
                <p className="mt-2 text-lg font-bold text-[var(--color-primary)]">
                  ${p.price.toFixed(2)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
