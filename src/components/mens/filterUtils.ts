import type { MensCategory, MensProduct } from "@/data/mensProducts";
import { MENS_PRICE_MAX } from "@/data/mensProducts";

export type MensSortOption = "price-asc" | "price-desc" | "new" | "popular";

export type MensFiltersState = {
  categories: MensCategory[];
  priceMin: number;
  priceMax: number;
  sizes: string[];
  colorHexes: string[];
  minRating: number;
};

export const defaultMensFilters = (): MensFiltersState => ({
  categories: [],
  priceMin: 0,
  priceMax: MENS_PRICE_MAX,
  sizes: [],
  colorHexes: [],
  minRating: 0,
});

export function filterMensProducts(
  products: MensProduct[],
  f: MensFiltersState
): MensProduct[] {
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

export function sortMensProducts(
  products: MensProduct[],
  sort: MensSortOption
): MensProduct[] {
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
