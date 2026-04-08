"use client";

import { useCallback, useMemo, useState } from "react";
import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NewsletterSection } from "@/components/NewsletterSection";
import { QuickViewModal } from "@/components/QuickViewModal";
import {
  defaultMensFilters,
  filterMensProducts,
  sortMensProducts,
  type MensFiltersState,
  type MensSortOption,
} from "@/components/mens/filterUtils";
import { FeaturedBanner } from "@/components/mens/FeaturedBanner";
import { FilterSidebar } from "@/components/mens/FilterSidebar";
import { LoadMoreSection } from "@/components/mens/LoadMoreSection";
import { MensHeroSection } from "@/components/mens/MensHeroSection";
import { MensProductsGrid } from "@/components/mens/MensProductsGrid";
import { SortBar } from "@/components/mens/SortBar";
import { WhyChooseUsSection } from "@/components/mens/WhyChooseUsSection";
import { mensProducts } from "@/data/mensProducts";
import type { MensProduct } from "@/data/mensProducts";

const PAGE_SIZE = 8;

export function MensPageClient() {
  const [filters, setFilters] = useState(defaultMensFilters);
  const [sort, setSort] = useState<MensSortOption>("new");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [filterOpen, setFilterOpen] = useState(false);
  const [quick, setQuick] = useState<MensProduct | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const filteredSorted = useMemo(() => {
    const f = filterMensProducts(mensProducts, filters);
    return sortMensProducts(f, sort);
  }, [filters, sort]);

  const setFiltersAndReset = useCallback((next: MensFiltersState) => {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const setSortAndReset = useCallback((next: MensSortOption) => {
    setSort(next);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const visibleProducts = useMemo(
    () => filteredSorted.slice(0, visibleCount),
    [filteredSorted, visibleCount]
  );

  const hasMore = visibleCount < filteredSorted.length;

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
        <MensHeroSection />
        <section
          id="mens-shop"
          className="scroll-mt-24 border-b border-[var(--color-border)] bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_40%,#ffffff_100%)] px-4 py-[var(--space-section)] sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-none lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-primary)]">
                Browse
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
                All men&apos;s
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-[var(--line-relaxed)] text-[var(--color-text-muted)]">
                Filter by category, size, color, and price—fast sorting keeps you
                moving.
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
                  <MensProductsGrid
                    products={visibleProducts}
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
        <FeaturedBanner />
        <WhyChooseUsSection />
        {/* <NewsletterSection /> */}
      </main>
      <Footer />
      <CartSidebar />
      <QuickViewModal
        productName={quick?.name ?? null}
        onClose={() => setQuick(null)}
        browseHref="/mens#mens-shop"
      />
    </div>
  );
}
