"use client";

import { useMemo } from "react";
import {
  CATEGORY_LABELS,
  SIZE_OPTIONS,
  WOMENS_PRICE_MAX,
  type WomensCategory,
  womensProducts,
} from "@/data/womensProducts";
import {
  defaultWomensFilters,
  type WomensFiltersState,
} from "@/components/womens/filterUtils";

const CATEGORIES: WomensCategory[] = [
  "dresses",
  "tops",
  "shoes",
  "accessories",
];

const RATING_OPTIONS = [
  { value: 0, label: "Any" },
  { value: 3, label: "3★ & up" },
  { value: 4, label: "4★ & up" },
  { value: 4.5, label: "4.5★ & up" },
] as const;

type Props = {
  filters: WomensFiltersState;
  onChange: (next: WomensFiltersState) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
};

export function FilterSidebar({
  filters: f,
  onChange,
  mobileOpen,
  onMobileOpenChange,
}: Props) {
  const colorOptions = useMemo(() => {
    const map = new Map<string, string>();
    womensProducts.forEach((p) => {
      p.colors.forEach((c) => map.set(c.hex, c.name));
    });
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, []);

  function toggleCategory(cat: WomensCategory) {
    const has = f.categories.includes(cat);
    onChange({
      ...f,
      categories: has
        ? f.categories.filter((c) => c !== cat)
        : [...f.categories, cat],
    });
  }

  function toggleSize(size: string) {
    const has = f.sizes.includes(size);
    onChange({
      ...f,
      sizes: has ? f.sizes.filter((s) => s !== size) : [...f.sizes, size],
    });
  }

  function toggleColor(hex: string) {
    const has = f.colorHexes.includes(hex);
    onChange({
      ...f,
      colorHexes: has
        ? f.colorHexes.filter((h) => h !== hex)
        : [...f.colorHexes, hex],
    });
  }

  const filterBody = (
    <div className="space-y-8">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
          Category
        </h3>
        <ul className="mt-3 space-y-2">
          {CATEGORIES.map((cat) => {
            const active = f.categories.includes(cat);
            return (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`flex w-full items-center justify-between rounded-[var(--radius-lg)] px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)] ring-1 ring-[var(--color-primary)]/30"
                      : "text-[var(--color-text)] hover:bg-[var(--color-muted-bg)]"
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
          Price
        </h3>
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between text-sm tabular-nums text-[var(--color-text)]">
            <span>${f.priceMin}</span>
            <span>${f.priceMax}</span>
          </div>
          <label className="block text-xs text-[var(--color-text-muted)]">
            Min
            <input
              type="range"
              min={0}
              max={WOMENS_PRICE_MAX}
              value={f.priceMin}
              onChange={(e) => {
                const v = Number(e.target.value);
                onChange({
                  ...f,
                  priceMin: Math.min(v, f.priceMax),
                });
              }}
              className="mt-2 h-2 w-full cursor-pointer accent-[var(--color-primary)]"
            />
          </label>
          <label className="block text-xs text-[var(--color-text-muted)]">
            Max
            <input
              type="range"
              min={0}
              max={WOMENS_PRICE_MAX}
              value={f.priceMax}
              onChange={(e) => {
                const v = Number(e.target.value);
                onChange({
                  ...f,
                  priceMax: Math.max(v, f.priceMin),
                });
              }}
              className="mt-2 h-2 w-full cursor-pointer accent-[var(--color-primary)]"
            />
          </label>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
          Size
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((size) => {
            const active = f.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`min-h-[40px] min-w-[44px] rounded-full px-3 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[var(--color-primary)] text-white shadow-md"
                    : "border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-primary)]/50"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
          Color
        </h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {colorOptions.map(([hex, name]) => {
            const active = f.colorHexes.includes(hex);
            return (
              <button
                key={hex}
                type="button"
                title={name}
                onClick={() => toggleColor(hex)}
                className={`relative h-10 w-10 rounded-full border-2 transition-transform duration-200 hover:scale-110 ${
                  active
                    ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/30"
                    : "border-[var(--color-border)]"
                }`}
                style={{ backgroundColor: hex }}
              >
                <span className="sr-only">{name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
          Rating
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {RATING_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => onChange({ ...f, minRating: opt.value })}
              className={`rounded-full px-3 py-2 text-xs font-semibold transition-all duration-200 ${
                f.minRating === opt.value
                  ? "bg-[var(--color-primary)] text-white shadow-md"
                  : "border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-primary)]/40"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChange(defaultWomensFilters())}
        className="mt-8 w-full rounded-full border border-[var(--color-border)] py-3 text-sm font-semibold text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-primary)]/40 hover:text-[var(--color-primary)]"
      >
        Clear all filters
      </button>
    </div>
  );

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
        <button
          type="button"
          onClick={() => onMobileOpenChange(!mobileOpen)}
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-4 text-sm font-semibold text-[var(--color-text)] shadow-sm transition-colors hover:border-[var(--color-primary)]/40"
          aria-expanded={mobileOpen}
        >
          <FilterIcon className="h-5 w-5 text-[var(--color-primary)]" />
          Filters
          {(f.categories.length > 0 ||
            f.sizes.length > 0 ||
            f.colorHexes.length > 0 ||
            f.minRating > 0 ||
            f.priceMin > 0 ||
            f.priceMax < WOMENS_PRICE_MAX) && (
            <span className="rounded-full bg-[var(--color-primary)] px-2 py-0.5 text-xs text-white">
              Active
            </span>
          )}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-out lg:max-h-none lg:overflow-visible ${
          mobileOpen
            ? "max-h-[2000px] opacity-100"
            : "max-h-0 opacity-0 lg:max-h-none lg:opacity-100"
        }`}
      >
        <aside className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-bg)] p-6 shadow-[var(--shadow-card)] lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:rounded-2xl lg:p-7">
          <div className="mb-6 hidden items-center justify-between lg:flex">
            <h2 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--color-text)]">
              Refine
            </h2>
          </div>
          {filterBody}
        </aside>
      </div>
    </>
  );
}

function FilterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
    </svg>
  );
}
