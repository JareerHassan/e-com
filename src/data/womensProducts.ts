export type WomensCategory = "dresses" | "tops" | "shoes" | "accessories";

export type WomensProduct = {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  category: WomensCategory;
  sizes: ("XS" | "S" | "M" | "L")[];
  colors: { name: string; hex: string }[];
  rating: number;
  isNew?: boolean;
  popularScore?: number;
};

export const WOMENS_PRICE_MAX = 320;

export const womensProducts: WomensProduct[] = [
  {
    id: "w1",
    name: "Aria Heel Sandal",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=85",
    price: 139,
    originalPrice: 179,
    category: "shoes",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Nude", hex: "#e8c4b8" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    rating: 4.8,
    isNew: true,
    popularScore: 98,
  },
  {
    id: "w2",
    name: "Luxe Stride Loafer",
    image:
      "https://images.unsplash.com/photo-1515347619252-60a937bf547a?w=800&q=85",
    price: 119,
    category: "shoes",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Tan", hex: "#c4a574" },
      { name: "Cocoa", hex: "#5c4033" },
    ],
    rating: 4.6,
    popularScore: 88,
  },
  {
    id: "w3",
    name: "Cloudwalk Sneaker",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=85",
    price: 149,
    originalPrice: 189,
    category: "shoes",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Blush", hex: "#f5c6d6" },
      { name: "White", hex: "#f5f5f5" },
    ],
    rating: 4.9,
    isNew: true,
    popularScore: 102,
  },
  {
    id: "w4",
    name: "Minimal Slide",
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=85",
    price: 89,
    category: "shoes",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Black", hex: "#1a1a1a" }],
    rating: 4.4,
    popularScore: 72,
  },
  {
    id: "w5",
    name: "Silk Bias Midi Dress",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=85",
    price: 198,
    originalPrice: 248,
    category: "dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#e8dcc8" },
      { name: "Rose", hex: "#d4a5a5" },
    ],
    rating: 4.7,
    popularScore: 91,
  },
  {
    id: "w6",
    name: "Linen Wrap Dress",
    image:
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=85",
    price: 168,
    category: "dresses",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Sage", hex: "#9caa8c" },
      { name: "Ivory", hex: "#f7f3ea" },
    ],
    rating: 4.5,
    isNew: true,
    popularScore: 85,
  },
  {
    id: "w7",
    name: "Cashmere Blend Knit",
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=85",
    price: 128,
    category: "tops",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Pearl", hex: "#eae6e1" },
      { name: "Mauve", hex: "#c9a9b8" },
    ],
    rating: 4.6,
    popularScore: 79,
  },
  {
    id: "w8",
    name: "Structured Poplin Shirt",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=85",
    price: 98,
    category: "tops",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Sky", hex: "#b8d4e8" },
    ],
    rating: 4.3,
    popularScore: 68,
  },
  {
    id: "w9",
    name: "Ribbed Tank Set",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=85",
    price: 64,
    category: "tops",
    sizes: ["XS", "S", "M"],
    colors: [
      { name: "Blush", hex: "#f0c8d0" },
      { name: "Charcoal", hex: "#3d3d3d" },
    ],
    rating: 4.5,
    popularScore: 76,
  },
  {
    id: "w10",
    name: "Leather Crossbody",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=85",
    price: 156,
    originalPrice: 195,
    category: "accessories",
    sizes: ["S"],
    colors: [
      { name: "Cognac", hex: "#8b4513" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    rating: 4.8,
    popularScore: 94,
  },
  {
    id: "w11",
    name: "Gold Hoop Set",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85",
    price: 48,
    category: "accessories",
    sizes: ["S"],
    colors: [{ name: "Gold", hex: "#d4af37" }],
    rating: 4.7,
    isNew: true,
    popularScore: 82,
  },
  {
    id: "w12",
    name: "Silk Scarf",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=85",
    price: 72,
    category: "accessories",
    sizes: ["S"],
    colors: [
      { name: "Floral", hex: "#e8b4bc" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    rating: 4.4,
    popularScore: 71,
  },
  {
    id: "w13",
    name: "Evening Stiletto",
    image:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f9d?w=800&q=85",
    price: 189,
    originalPrice: 229,
    category: "shoes",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Noir", hex: "#0d0d0d" },
      { name: "Ruby", hex: "#9b2335" },
    ],
    rating: 4.9,
    popularScore: 96,
  },
  {
    id: "w14",
    name: "Pleated Maxi Dress",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=85",
    price: 214,
    category: "dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Midnight", hex: "#2c2c3e" }],
    rating: 4.6,
    popularScore: 89,
  },
  {
    id: "w15",
    name: "Oversized Knit Cardigan",
    image:
      "https://images.unsplash.com/photo-1431048509425-4c79a6e2f0c5?w=800&q=85",
    price: 142,
    category: "tops",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Oat", hex: "#d4c4b0" },
      { name: "Fog", hex: "#c5c5c5" },
    ],
    rating: 4.5,
    popularScore: 84,
  },
  {
    id: "w16",
    name: "Minimal Belt",
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=800&q=85",
    price: 56,
    category: "accessories",
    sizes: ["S"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Tan", hex: "#c4a574" },
    ],
    rating: 4.2,
    popularScore: 65,
  },
];

export const CATEGORY_LABELS: Record<WomensCategory, string> = {
  dresses: "Dresses",
  tops: "Tops",
  shoes: "Shoes",
  accessories: "Accessories",
};

export const SIZE_OPTIONS = ["XS", "S", "M", "L"] as const;
