export type Department = "mens" | "womens";

export type ProductReview = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
};

export type ProductDetail = {
  slug: string;
  productId: string;
  department: Department;
  categoryKey: string;
  categoryLabel: string;
  name: string;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  longDescription: string;
  rating: number;
  reviewCount: number;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  specs: { label: string; value: string }[];
  highlights: string[];
  reviews: ProductReview[];
  relatedSlugs: string[];
};

export const PDP_PRODUCTS: ProductDetail[] = [
  {
    slug: "court-classic-low",
    productId: "m1",
    department: "mens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Court Classic Low",
    price: 129,
    originalPrice: 159,
    shortDescription:
      "Heritage court silhouette with cushioned footbed and durable rubber cupsole.",
    longDescription: `The Court Classic Low is built for all-day wear with a premium leather upper and breathable lining. The cushioned midsole absorbs impact while the rubber outsole keeps traction on city streets.

Designed to pair with denim, chinos, or joggers, it’s a versatile staple that only gets better with age.`,
    rating: 4.7,
    reviewCount: 128,
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&q=85",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1200&q=85",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&q=85",
      "https://images.unsplash.com/photo-1595950652756-1c3580a1e0b0?w=1200&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "White", hex: "#f5f5f5" },
    ],
    specs: [
      { label: "Upper", value: "Full-grain leather" },
      { label: "Sole", value: "Rubber cupsole" },
      { label: "Fit", value: "True to size" },
      { label: "Weight", value: "340g (single, size M)" },
      { label: "Origin", value: "Designed in Portland" },
    ],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [
      {
        id: "r1",
        name: "James P.",
        rating: 5,
        comment: "Perfect fit out of the box. Wore them all week with zero break-in.",
        date: "2026-03-12",
      },
      {
        id: "r2",
        name: "Leo M.",
        rating: 4,
        comment: "Great look—wish the white stayed cleaner longer but that’s leather.",
        date: "2026-02-28",
      },
    ],
    relatedSlugs: ["trail-runner-xt", "urban-pulse-knit", "velocity-sprint"],
  },
  {
    slug: "trail-runner-xt",
    productId: "m2",
    department: "mens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Trail Runner XT",
    price: 159,
    shortDescription: "Lightweight trail shoe with responsive foam and grippy lug outsole.",
    longDescription: `Trail Runner XT balances cushion and stability for mixed terrain. The engineered mesh upper keeps feet cool, while the reinforced toe cap adds protection on rocky paths.`,
    rating: 4.6,
    reviewCount: 94,
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1200&q=85",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1200&q=85",
      "https://images.unsplash.com/photo-1551107666-7e6f734c42e7?w=1200&q=85",
    ],
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Gray", hex: "#6b7280" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    specs: [
      { label: "Drop", value: "8mm" },
      { label: "Stack height", value: "28mm heel" },
      { label: "Upper", value: "Engineered mesh" },
    ],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [
      {
        id: "r1",
        name: "Chris T.",
        rating: 5,
        comment: "Grip is insane on wet trails. Ordering a second pair.",
        date: "2026-03-01",
      },
    ],
    relatedSlugs: ["court-classic-low", "urban-pulse-knit", "velocity-sprint"],
  },
  {
    slug: "urban-pulse-knit",
    productId: "m3",
    department: "mens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Urban Pulse Knit",
    price: 149,
    originalPrice: 179,
    shortDescription: "Knit upper with sock-like fit and responsive cushioning.",
    longDescription: `Urban Pulse Knit moves with you—stretch zones, padded collar, and a featherlight midsole for commuting and weekend miles.`,
    rating: 4.8,
    reviewCount: 203,
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&q=85",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=85",
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=1200&q=85",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "White", hex: "#f5f5f5" }],
    specs: [
      { label: "Upper", value: "Knit textile" },
      { label: "Midsole", value: "EVA foam" },
    ],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [],
    relatedSlugs: ["court-classic-low", "trail-runner-xt", "velocity-sprint"],
  },
  {
    slug: "velocity-sprint",
    productId: "m13",
    department: "mens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Velocity Sprint",
    price: 139,
    shortDescription: "Track-inspired speed trainer with snappy response.",
    longDescription: `Velocity Sprint is tuned for tempo days—pebax-style plate feel and breathable upper keep turnover quick.`,
    rating: 4.9,
    reviewCount: 76,
    images: [
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=1200&q=85",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&q=85",
    ],
    sizes: ["M", "L", "XL"],
    colors: [{ name: "Volt", hex: "#bef264" }],
    specs: [{ label: "Use", value: "Road / track" }],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [
      {
        id: "r1",
        name: "Alex R.",
        rating: 5,
        comment: "Fastest shoe in my rotation. Loud colors, faster splits.",
        date: "2026-03-18",
      },
    ],
    relatedSlugs: ["court-classic-low", "trail-runner-xt", "urban-pulse-knit"],
  },
  {
    slug: "aria-heel-sandal",
    productId: "w1",
    department: "womens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Aria Heel Sandal",
    price: 139,
    originalPrice: 179,
    shortDescription: "Strappy heel with cushioned footbed and stable block heel.",
    longDescription: `Aria balances elevation with comfort—soft straps, padded insole, and a walkable heel height for events that go late.`,
    rating: 4.8,
    reviewCount: 156,
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&q=85",
      "https://images.unsplash.com/photo-1515347619252-60a937bf547a?w=1200&q=85",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&q=85",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Nude", hex: "#e8c4b8" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    specs: [
      { label: "Heel height", value: "65mm" },
      { label: "Material", value: "Leather upper" },
    ],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [
      {
        id: "r1",
        name: "Priya S.",
        rating: 5,
        comment: "Wore these to a wedding—no blisters. Gorgeous in person.",
        date: "2026-03-05",
      },
    ],
    relatedSlugs: ["cloudwalk-sneaker", "minimal-slide", "silk-bias-midi-dress"],
  },
  {
    slug: "cloudwalk-sneaker",
    productId: "w3",
    department: "womens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Cloudwalk Sneaker",
    price: 149,
    originalPrice: 189,
    shortDescription: "Plush cushioning with a sleek, minimal upper.",
    longDescription: `Cloudwalk wraps your foot in soft foam and breathable mesh—perfect for travel days and long walks.`,
    rating: 4.9,
    reviewCount: 241,
    images: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&q=85",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1200&q=85",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=85",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blush", hex: "#f5c6d6" },
      { name: "White", hex: "#f5f5f5" },
    ],
    specs: [{ label: "Midsole", value: "Cloud foam" }],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [],
    relatedSlugs: ["aria-heel-sandal", "minimal-slide", "silk-bias-midi-dress"],
  },
  {
    slug: "minimal-slide",
    productId: "w4",
    department: "womens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Minimal Slide",
    price: 89,
    shortDescription: "Single-strap slide with contoured footbed.",
    longDescription: `Minimal Slide is your pool-to-street companion—quick dry materials and a molded footbed for easy summer miles.`,
    rating: 4.4,
    reviewCount: 62,
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=1200&q=85",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&q=85",
    ],
    sizes: ["S", "M", "L"],
    colors: [{ name: "Black", hex: "#1a1a1a" }],
    specs: [{ label: "Sole", value: "EVA" }],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [],
    relatedSlugs: ["aria-heel-sandal", "cloudwalk-sneaker", "silk-bias-midi-dress"],
  },
  {
    slug: "silk-bias-midi-dress",
    productId: "w5",
    department: "womens",
    categoryKey: "dresses",
    categoryLabel: "Dresses",
    name: "Silk Bias Midi Dress",
    price: 198,
    originalPrice: 248,
    shortDescription: "Bias-cut silk blend with adjustable straps.",
    longDescription: `The Silk Bias Midi drapes beautifully with a fluid silhouette—dress it up with heels or down with sneakers.`,
    rating: 4.7,
    reviewCount: 88,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&q=85",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=1200&q=85",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#e8dcc8" },
      { name: "Rose", hex: "#d4a5a5" },
    ],
    specs: [
      { label: "Fabric", value: "Silk blend" },
      { label: "Care", value: "Dry clean" },
    ],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [
      {
        id: "r1",
        name: "Nina K.",
        rating: 5,
        comment: "Stunning drape—felt expensive. True to size.",
        date: "2026-03-10",
      },
    ],
    relatedSlugs: ["aria-heel-sandal", "cloudwalk-sneaker", "minimal-slide"],
  },
  {
    slug: "studio-slip-on",
    productId: "m4",
    department: "mens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Studio Slip-On",
    price: 99,
    shortDescription: "Easy slip-on with contoured footbed and flexible sole.",
    longDescription: `Studio Slip-On is your grab-and-go pair—lightweight, flexible, and finished with a soft lining for barefoot comfort.`,
    rating: 4.4,
    reviewCount: 54,
    images: [
      "https://images.unsplash.com/photo-1595950652756-1c3580a1e0b0?w=1200&q=85",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1200&q=85",
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Beige", hex: "#d4c4b0" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    specs: [
      { label: "Upper", value: "Canvas / textile" },
      { label: "Sole", value: "Rubber" },
    ],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [],
    relatedSlugs: ["court-classic-low", "trail-runner-xt", "urban-pulse-knit"],
  },
  {
    slug: "luxe-stride-loafer",
    productId: "w2",
    department: "womens",
    categoryKey: "shoes",
    categoryLabel: "Shoes",
    name: "Luxe Stride Loafer",
    price: 119,
    shortDescription: "Leather loafer with cushioned insole and refined silhouette.",
    longDescription: `Luxe Stride pairs soft leather with a supportive footbed—polished enough for work, comfortable enough for weekend walks.`,
    rating: 4.6,
    reviewCount: 71,
    images: [
      "https://images.unsplash.com/photo-1515347619252-60a937bf547a?w=1200&q=85",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&q=85",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Tan", hex: "#c4a574" },
      { name: "Cocoa", hex: "#5c4033" },
    ],
    specs: [
      { label: "Upper", value: "Leather" },
      { label: "Heel", value: "Flat" },
    ],
    highlights: [
      "Free delivery on orders over $75",
      "30-day easy returns",
      "Secure checkout with encryption",
    ],
    reviews: [],
    relatedSlugs: ["aria-heel-sandal", "cloudwalk-sneaker", "minimal-slide"],
  },
];

export function getProductBySlug(slug: string): ProductDetail | undefined {
  return PDP_PRODUCTS.find((p) => p.slug === slug);
}

export function getAllPdpSlugs(): string[] {
  return PDP_PRODUCTS.map((p) => p.slug);
}

export function getSlugForProductId(productId: string): string | undefined {
  return PDP_PRODUCTS.find((p) => p.productId === productId)?.slug;
}

export function getRelatedProducts(slugs: string[]): ProductDetail[] {
  return slugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is ProductDetail => p != null);
}
