import type { WomensCategory, WomensProduct } from "@/data/womensProducts";
import { WOMENS_PRICE_MAX } from "@/data/womensProducts";

export type SortOption = "price-asc" | "price-desc" | "new" | "popular";

export type WomensFiltersState = {
  categories: WomensCategory[];
  priceMin: number;
  priceMax: number;
  sizes: string[];
  colorHexes: string[];
  minRating: number;
};

export const defaultWomensFilters = (): WomensFiltersState => ({
  categories: [],
  priceMin: 0,
  priceMax: WOMENS_PRICE_MAX,
  sizes: [],
  colorHexes: [],
  minRating: 0,
});

export function filterWomensProducts(
  products: WomensProduct[],
  f: WomensFiltersState
): WomensProduct[] {
  return products.filter((p) => {
    if (f.categories.length > 0 && !f.categories.includes(p.category)) {
      return false;
    }
    if (p.price < f.priceMin || p.price > f.priceMax) return false;
    if (f.sizes.length > 0 && !p.sizes.some((s) => f.sizes.includes(s))) {
      return false;
    }
    if (f.colorHexes.length > 0) {
      const has = p.colors.some((c) => f.colorHexes.includes(c.hex));
      if (!has) return false;
    }
    if (f.minRating > 0 && p.rating < f.minRating) return false;
    return true;
  });
}

export function sortWomensProducts(
  products: WomensProduct[],
  sort: SortOption
): WomensProduct[] {
  const copy = [...products];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "new":
      return copy.sort((a, b) => {
        if (a.isNew && !b.isNew) return -1;
        if (!a.isNew && b.isNew) return 1;
        return a.id.localeCompare(b.id);
      });
    case "popular":
      return copy.sort((a, b) => {
        const pa = a.popularScore ?? a.rating * 20;
        const pb = b.popularScore ?? b.rating * 20;
        return pb - pa;
      });
    default:
      return copy;
  }
}
