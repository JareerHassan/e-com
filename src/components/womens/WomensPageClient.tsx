"use client";

import { useCallback, useMemo, useState } from "react";
import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterSection } from "@/components/NewsletterSection";
import { QuickViewModal } from "@/components/QuickViewModal";
import {
  defaultWomensFilters,
  filterWomensProducts,
  sortWomensProducts,
  type SortOption,
  type WomensFiltersState,
} from "@/components/womens/filterUtils";
import { FilterSidebar } from "@/components/womens/FilterSidebar";
import { LoadMoreSection } from "@/components/womens/LoadMoreSection";
import { SortBar } from "@/components/womens/SortBar";
import { StyleInspirationSection } from "@/components/womens/StyleInspirationSection";
import { WhyChooseUsSection } from "@/components/womens/WhyChooseUsSection";
import { WomensHeroSection } from "@/components/womens/WomensHeroSection";
import { FeaturedCollectionSection } from "@/components/womens/FeaturedCollectionSection";
import { WomensProductsGrid } from "@/components/womens/WomensProductsGrid";
import { womensProducts } from "@/data/womensProducts";
import type { WomensProduct } from "@/data/womensProducts";

const PAGE_SIZE = 8;

export function WomensPageClient() {
  const [filters, setFilters] = useState(defaultWomensFilters);
  const [sort, setSort] = useState<SortOption>("new");
  const [wishlist, setWishlist] = useState<Set<string>>(() => new Set());
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filterOpen, setFilterOpen] = useState(false);
  const [quick, setQuick] = useState<WomensProduct | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const filteredSorted = useMemo(() => {
    const f = filterWomensProducts(womensProducts, filters);
    return sortWomensProducts(f, sort);
  }, [filters, sort]);

  const setFiltersAndReset = useCallback((next: WomensFiltersState) => {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const setSortAndReset = useCallback((next: SortOption) => {
    setSort(next);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const visibleProducts = useMemo(
    () => filteredSorted.slice(0, visibleCount),
    [filteredSorted, visibleCount]
  );

  const hasMore = visibleCount < filteredSorted.length;

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  function handleLoadMore() {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    window.setTimeout(() => {
      setVisibleCount((c) => Math.min(c + PAGE_SIZE, filteredSorted.length));
      setLoadingMore(false);
    }, 450);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)]">
      <Header />
      <main className="flex-1">
        <WomensHeroSection />
        <section
          id="womens-shop"
          className="scroll-mt-24 border-b border-[var(--color-border)] bg-[linear-gradient(180deg,#ffffff_0%,#fdf2f8_35%,#ffffff_100%)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-none lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-primary)]">
                Shop
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
                All women&apos;s
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
                Filter by fit, palette, and budget—every piece is chosen for a soft,
                premium feel.
              </p>
            </div>

            <div className="mt-12 lg:grid lg:grid-cols-[minmax(0,280px)_1fr] lg:items-start lg:gap-10 xl:gap-14">
              <FilterSidebar
                filters={filters}
                onChange={setFiltersAndReset}
                mobileOpen={filterOpen}
                onMobileOpenChange={setFilterOpen}
              />
              <div className="min-w-0 lg:pt-2">
                <SortBar
                  value={sort}
                  onChange={setSortAndReset}
                  resultCount={filteredSorted.length}
                />
                <div className="mt-8">
                  <WomensProductsGrid
                    products={visibleProducts}
                    wishlist={wishlist}
                    onToggleWishlist={toggleWishlist}
                    onQuickView={setQuick}
                  />
                </div>
                <LoadMoreSection
                  hasMore={hasMore}
                  loading={loadingMore}
                  onLoadMore={handleLoadMore}
                />
              </div>
            </div>
          </div>
        </section>
        <FeaturedCollectionSection />
        <StyleInspirationSection />
        <WhyChooseUsSection />
        {/* <NewsletterSection /> */}
      </main>
      <Footer />
      <CartSidebar />
      <QuickViewModal
        productName={quick?.name ?? null}
        onClose={() => setQuick(null)}
        browseHref="/womens#womens-shop"
      />
    </div>
  );
}
