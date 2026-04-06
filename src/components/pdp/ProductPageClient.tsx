"use client";

import { useCallback, useMemo, useState } from "react";
import { CartSidebar } from "@/components/CartSidebar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ActionButtons } from "@/components/pdp/ActionButtons";
import { Breadcrumb, type BreadcrumbItem } from "@/components/pdp/Breadcrumb";
import { ProductGallery } from "@/components/pdp/ProductGallery";
import { ProductHighlights } from "@/components/pdp/ProductHighlights";
import { ProductInfo } from "@/components/pdp/ProductInfo";
import { ProductTabsSection } from "@/components/pdp/ProductTabsSection";
import { QuantitySelector } from "@/components/pdp/QuantitySelector";
import { RelatedProductsSection } from "@/components/pdp/RelatedProductsSection";
import { TrustBadgesSection } from "@/components/pdp/TrustBadgesSection";
import { VariantSelector } from "@/components/pdp/VariantSelector";
import type { ProductDetail, ProductReview } from "@/data/pdpCatalog";
import { getRelatedProducts } from "@/data/pdpCatalog";
import { useCart } from "@/context/CartContext";

type Props = {
  product: ProductDetail;
};

export function ProductPageClient({ product: p }: Props) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(p.sizes[0] ?? "");
  const [selectedColorHex, setSelectedColorHex] = useState(
    p.colors[0]?.hex ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<ProductReview[]>(p.reviews);

  const colorName =
    p.colors.find((c) => c.hex === selectedColorHex)?.name ?? p.colors[0]?.name ?? "Default";

  const mainImage = p.images[0];

  const breadcrumbItems: BreadcrumbItem[] = useMemo(
    () => [
      { label: "Home", href: "/" },
      {
        label: p.department === "mens" ? "Men" : "Women",
        href: p.department === "mens" ? "/mens" : "/womens",
      },
      {
        label: p.categoryLabel,
        href: p.department === "mens" ? "/mens" : "/womens",
      },
      { label: p.name, href: `/product/${p.slug}` },
    ],
    [p]
  );

  const related = useMemo(() => getRelatedProducts(p.relatedSlugs), [p.relatedSlugs]);

  const displayReviewCount = p.reviewCount + Math.max(0, reviews.length - p.reviews.length);

  const handleAdd = useCallback(() => {
    addItem({
      name: p.name,
      price: p.price,
      image: mainImage,
      color: colorName,
      size: selectedSize,
      quantity,
    });
  }, [addItem, p.name, p.price, mainImage, colorName, selectedSize, quantity]);

  const handleBuyNow = useCallback(() => {
    handleAdd();
  }, [handleAdd]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] pb-28 md:pb-0">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Breadcrumb items={breadcrumbItems} />

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <ProductGallery images={p.images} productName={p.name} />
            <div className="flex flex-col gap-6">
              <ProductInfo
                name={p.name}
                price={p.price}
                originalPrice={p.originalPrice}
                shortDescription={p.shortDescription}
                rating={p.rating}
                reviewCount={displayReviewCount}
              />
              <VariantSelector
                sizes={p.sizes}
                colors={p.colors}
                selectedSize={selectedSize}
                selectedColorHex={selectedColorHex}
                onSizeChange={setSelectedSize}
                onColorChange={setSelectedColorHex}
              />
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <div className="hidden lg:block">
                <ActionButtons onAddToCart={handleAdd} onBuyNow={handleBuyNow} />
              </div>
              <ProductHighlights items={p.highlights} />
            </div>
          </div>

          <ProductTabsSection
            longDescription={p.longDescription}
            specs={p.specs}
            productName={p.name}
            reviews={reviews}
            reviewCount={displayReviewCount}
            onReviewsChange={setReviews}
          />
        </div>

        <RelatedProductsSection products={related} currentSlug={p.slug} />
        <TrustBadgesSection />
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--color-border)] bg-[var(--color-bg)]/95 py-3 shadow-[0_-8px_32px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
        <div className="mx-auto max-w-lg px-4">
          <div className="mb-3 flex items-baseline justify-between gap-2">
            <p className="min-w-0 truncate text-xs text-[var(--color-text-muted)]">{p.name}</p>
            <p className="shrink-0 text-lg font-bold text-[var(--color-primary)]">${p.price.toFixed(2)}</p>
          </div>
          <ActionButtons onAddToCart={handleAdd} onBuyNow={handleBuyNow} />
        </div>
      </div>

      <Footer />
      <CartSidebar />
    </div>
  );
}
