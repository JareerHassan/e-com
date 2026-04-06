"use client";

import type { MensSortOption } from "@/components/mens/filterUtils";

const OPTIONS: { value: MensSortOption; label: string }[] = [
  { value: "new", label: "Newest" },
  { value: "popular", label: "Popular" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

type Props = {
  value: MensSortOption;
  onChange: (v: MensSortOption) => void;
  resultCount: number;
};

export function SortBar({ value, onChange, resultCount }: Props) {
  return (
    <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[var(--color-text-muted)]">
        <span className="font-semibold text-[var(--color-text)]">{resultCount}</span>{" "}
        {resultCount === 1 ? "item" : "items"}
      </p>
      <label className="group flex w-full items-center gap-3 sm:w-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
          Sort
        </span>
        <div className="relative min-w-[min(100%,240px)] flex-1 sm:min-w-[220px] sm:flex-initial">
          <select
            value={value}
            onChange={(e) => onChange(e.target.value as MensSortOption)}
            className="w-full cursor-pointer appearance-none rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] py-3 pl-4 pr-10 text-sm font-medium text-[var(--color-text)] shadow-sm outline-none transition-all duration-200 hover:border-[var(--color-primary)]/40 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20"
          >
            {OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronIcon className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)]" />
        </div>
      </label>
    </div>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );
}
