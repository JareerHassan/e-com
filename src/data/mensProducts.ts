export type MensCategory = "shirts" | "pants" | "shoes" | "accessories";

export type MensProduct = {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  category: MensCategory;
  sizes: ("S" | "M" | "L" | "XL")[];
  colors: { name: string; hex: string }[];
  rating: number;
  isNew?: boolean;
  popularScore?: number;
};

export const MENS_PRICE_MAX = 340;

export const mensProducts: MensProduct[] = [
  {
    id: "m1",
    name: "Court Classic Low",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=85",
    price: 129,
    originalPrice: 159,
    category: "shoes",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "White", hex: "#f5f5f5" },
    ],
    rating: 4.7,
    isNew: true,
    popularScore: 95,
  },
  {
    id: "m2",
    name: "Trail Runner XT",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=85",
    price: 159,
    category: "shoes",
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Gray", hex: "#6b7280" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    rating: 4.6,
    popularScore: 88,
  },
  {
    id: "m3",
    name: "Urban Pulse Knit",
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=85",
    price: 149,
    originalPrice: 179,
    category: "shoes",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "White", hex: "#f5f5f5" }],
    rating: 4.8,
    isNew: true,
    popularScore: 101,
  },
  {
    id: "m4",
    name: "Studio Slip-On",
    image:
      "https://images.unsplash.com/photo-1595950652756-1c3580a1e0b0?w=800&q=85",
    price: 99,
    category: "shoes",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Beige", hex: "#d4c4b0" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    rating: 4.4,
    popularScore: 72,
  },
  {
    id: "m5",
    name: "Oxford Button Shirt",
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=85",
    price: 88,
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Blue", hex: "#3b5b8c" },
    ],
    rating: 4.5,
    popularScore: 80,
  },
  {
    id: "m6",
    name: "Tech Tee 2-Pack",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=85",
    price: 54,
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#3d3d3d" },
      { name: "Olive", hex: "#4a5d3a" },
    ],
    rating: 4.3,
    popularScore: 68,
  },
  {
    id: "m7",
    name: "Merino Crew",
    image:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=85",
    price: 98,
    category: "shirts",
    sizes: ["S", "M", "L"],
    colors: [{ name: "Heather", hex: "#9ca3af" }],
    rating: 4.6,
    isNew: true,
    popularScore: 77,
  },
  {
    id: "m8",
    name: "Slim Taper Denim",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=85",
    price: 118,
    originalPrice: 148,
    category: "pants",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Indigo", hex: "#3730a3" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    rating: 4.7,
    popularScore: 91,
  },
  {
    id: "m9",
    name: "Stretch Chino",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa8018698690?w=800&q=85",
    price: 92,
    category: "pants",
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Khaki", hex: "#c4a574" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    rating: 4.5,
    popularScore: 84,
  },
  {
    id: "m10",
    name: "Cargo Tech Pant",
    image:
      "https://images.unsplash.com/photo-1506629082955-511b1aa562f8?w=800&q=85",
    price: 108,
    category: "pants",
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Slate", hex: "#475569" }],
    rating: 4.4,
    popularScore: 73,
  },
  {
    id: "m11",
    name: "Leather Weekender",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=85",
    price: 198,
    originalPrice: 248,
    category: "accessories",
    sizes: ["S"],
    colors: [
      { name: "Cognac", hex: "#8b4513" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    rating: 4.8,
    popularScore: 89,
  },
  {
    id: "m12",
    name: "Canvas Cap",
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=85",
    price: 38,
    category: "accessories",
    sizes: ["S"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Stone", hex: "#a8a29e" },
    ],
    rating: 4.2,
    popularScore: 61,
  },
  {
    id: "m13",
    name: "Velocity Sprint",
    image:
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&q=85",
    price: 139,
    category: "shoes",
    sizes: ["M", "L", "XL"],
    colors: [{ name: "Volt", hex: "#bef264" }],
    rating: 4.9,
    popularScore: 96,
  },
  {
    id: "m14",
    name: "Flannel Overshirt",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=85",
    price: 112,
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Plaid", hex: "#7c2d12" },
      { name: "Forest", hex: "#14532d" },
    ],
    rating: 4.5,
    popularScore: 79,
  },
  {
    id: "m15",
    name: "Jogger Set",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=85",
    price: 124,
    category: "pants",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Gray", hex: "#6b7280" },
    ],
    rating: 4.6,
    isNew: true,
    popularScore: 86,
  },
  {
    id: "m16",
    name: "Minimal Belt",
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=800&q=85",
    price: 48,
    category: "accessories",
    sizes: ["S"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Tan", hex: "#c4a574" },
    ],
    rating: 4.3,
    popularScore: 66,
  },
];

export const MENS_CATEGORY_LABELS: Record<MensCategory, string> = {
  shirts: "Shirts",
  pants: "Pants",
  shoes: "Shoes",
  accessories: "Accessories",
};

export const MENS_SIZE_OPTIONS = ["S", "M", "L", "XL"] as const;
