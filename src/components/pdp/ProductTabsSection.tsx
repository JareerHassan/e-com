"use client";

import { useState } from "react";
import type { ProductReview } from "@/data/pdpCatalog";
import { ReviewsSection } from "@/components/pdp/ReviewsSection";

type Spec = { label: string; value: string };

type Props = {
  longDescription: string;
  specs: Spec[];
  productName: string;
  reviews: ProductReview[];
  reviewCount: number;
  onReviewsChange: (reviews: ProductReview[]) => void;
};

const tabs = [
  { id: "description" as const, label: "Description" },
  { id: "specifications" as const, label: "Specifications" },
  { id: "reviews" as const, label: "Reviews" },
];

export function ProductTabsSection({
  longDescription,
  specs,
  productName,
  reviews,
  reviewCount,
  onReviewsChange,
}: Props) {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("description");

  return (
    <div className="mt-12 border-t border-[var(--color-border)] pt-10">
      <div className="flex flex-wrap gap-2 border-b border-[var(--color-border)]">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`relative min-h-[44px] rounded-t-[var(--radius-lg)] px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                isActive
                  ? "text-[var(--color-primary)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[var(--color-primary)]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="animate-fade-in py-8">
        {active === "description" && (
          <div className="prose prose-sm max-w-none text-[var(--color-text)] sm:prose-base">
            {longDescription.split("\n\n").map((para, i) => (
              <p key={i} className="mb-4 leading-[var(--line-relaxed)] text-[var(--color-text-muted)] last:mb-0">
                {para}
              </p>
            ))}
          </div>
        )}

        {active === "specifications" && (
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)]">
            <table className="w-full text-left text-sm">
              <tbody>
                {specs.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-[var(--color-border)] last:border-0"
                  >
                    <th className="w-1/3 bg-[var(--color-muted-bg)] px-4 py-3 font-semibold text-[var(--color-text)]">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {active === "reviews" && (
          <ReviewsSection
            productName={productName}
            reviews={reviews}
            reviewCount={reviewCount}
            onReviewsChange={onReviewsChange}
          />
        )}
      </div>
    </div>
  );
}
