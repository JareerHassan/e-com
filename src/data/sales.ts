/** Fixed end times for demo countdowns (client compares to now) */
export const MEGA_SALE_END_ISO = "2026-12-31T23:59:59.000Z";
export const LIMITED_OFFER_END_ISO = "2026-06-15T23:59:59.000Z";

export type SaleDealProduct = {
  id: string;
  name: string;
  image: string;
  originalPrice: number;
  salePrice: number;
  discountPercent: number;
  meta: string;
  color: string;
  size: string;
  /** Optional per-item flash end for mini timers */
  flashEndIso?: string;
};

function pct(original: number, sale: number) {
  return Math.round(((original - sale) / original) * 100);
}

export const flashSaleProducts: SaleDealProduct[] = [
  {
    id: "flash-1",
    name: "Court Classic Low",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80",
    originalPrice: 189,
    salePrice: 129,
    discountPercent: 0,
    meta: "Sneakers · Black",
    color: "Black",
    size: "9",
    flashEndIso: "2026-12-28T12:00:00.000Z",
  },
  {
    id: "flash-2",
    name: "Urban Pulse Knit",
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80",
    originalPrice: 199,
    salePrice: 119,
    discountPercent: 0,
    meta: "Lifestyle · White",
    color: "White",
    size: "8",
  },
  {
    id: "flash-3",
    name: "Trail Runner XT",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80",
    originalPrice: 189,
    salePrice: 139,
    discountPercent: 0,
    meta: "Performance · Gray",
    color: "Gray",
    size: "10",
  },
  {
    id: "flash-4",
    name: "Studio Slip-On",
    image:
      "https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNob3NlfGVufDB8fDB8fHww",
    originalPrice: 129,
    salePrice: 79,
    discountPercent: 0,
    meta: "Casual · Beige",
    color: "Beige",
    size: "11",
  },
  {
    id: "flash-5",
    name: "Lumina Air Runner Pro",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    originalPrice: 229,
    salePrice: 159,
    discountPercent: 0,
    meta: "Running · Crimson",
    color: "Crimson",
    size: "9",
  },
].map((p) => ({
  ...p,
  discountPercent:
    p.discountPercent > 0 ? p.discountPercent : pct(p.originalPrice, p.salePrice),
}));

export const topDealsProducts: SaleDealProduct[] = [
  {
    id: "top-1",
    name: "Velocity Sprint",
    image:
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=600&q=80",
    originalPrice: 179,
    salePrice: 99,
    discountPercent: 0,
    meta: "Track · Volt",
    color: "Volt",
    size: "10",
  },
  {
    id: "top-2",
    name: "Heritage Leather",
    image:
      "https://images.unsplash.com/photo-1600185365926-3a2e3d404d66?w=600&q=80",
    originalPrice: 249,
    salePrice: 169,
    discountPercent: 0,
    meta: "Leather · Tan",
    color: "Tan",
    size: "9",
  },
  {
    id: "top-3",
    name: "Cloud Stride",
    image:
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&q=80",
    originalPrice: 159,
    salePrice: 89,
    discountPercent: 0,
    meta: "Comfort · Navy",
    color: "Navy",
    size: "8",
  },
  {
    id: "top-4",
    name: "Metro High-Top",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80",
    originalPrice: 199,
    salePrice: 129,
    discountPercent: 0,
    meta: "Street · Black",
    color: "Black",
    size: "10",
  },
  {
    id: "top-5",
    name: "Aero Lite Mesh",
    image:
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80",
    originalPrice: 139,
    salePrice: 69,
    discountPercent: 0,
    meta: "Training · Gray",
    color: "Gray",
    size: "9",
  },
  {
    id: "top-6",
    name: "Sunset Runner",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=80",
    originalPrice: 169,
    salePrice: 99,
    discountPercent: 0,
    meta: "Lifestyle · Coral",
    color: "Coral",
    size: "8",
  },
  {
    id: "top-7",
    name: "Peak Trail GTX",
    image:
      "https://images.unsplash.com/photo-1551107666-7e6f734c42e7?w=600&q=80",
    originalPrice: 219,
    salePrice: 149,
    discountPercent: 0,
    meta: "Outdoor · Olive",
    color: "Olive",
    size: "11",
  },
  {
    id: "top-8",
    name: "Court Vintage",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80",
    originalPrice: 149,
    salePrice: 79,
    discountPercent: 0,
    meta: "Retro · Cream",
    color: "Cream",
    size: "9",
  },
].map((p) => ({
  ...p,
  discountPercent:
    p.discountPercent > 0 ? p.discountPercent : pct(p.originalPrice, p.salePrice),
}));
