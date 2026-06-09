import type { Product, Category } from "@/types";

export const MOCK_CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "Handbags",
    slug: "handbags",
    description: "Luxury handcrafted handbags",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
    createdAt: new Date(),
  },
  {
    id: "cat-2",
    name: "Wallets",
    slug: "wallets",
    description: "Premium men's wallets",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800",
    createdAt: new Date(),
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Artisan Leather Tote",
    slug: "artisan-leather-tote",
    description:
      "Handcrafted from the finest Italian leather, this spacious tote combines timeless elegance with everyday functionality. Features reinforced handles and a secure interior pocket system.",
    price: 895,
    salePrice: null,
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800",
    ],
    categoryId: "cat-1",
    category: MOCK_CATEGORIES[0],
    inventory: 12,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "prod-2",
    name: "Classic Bi-Fold Wallet",
    slug: "classic-bi-fold-wallet",
    description:
      "Sleek bi-fold wallet crafted from full-grain leather. Features 6 card slots, 2 bill compartments, and a clear ID window. The perfect blend of sophistication and practicality.",
    price: 245,
    salePrice: 195,
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800",
    ],
    categoryId: "cat-2",
    category: MOCK_CATEGORIES[1],
    inventory: 35,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "prod-3",
    name: "Embossed Satchel",
    slug: "embossed-satchel",
    description:
      "Luxurious satchel with distinctive crocodile embossing. Gold-tone hardware and adjustable shoulder strap. Interior features laptop compartment and organization panels.",
    price: 1250,
    salePrice: null,
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800",
    ],
    categoryId: "cat-1",
    category: MOCK_CATEGORIES[0],
    inventory: 8,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "prod-4",
    name: "Minimalist Card Holder",
    slug: "minimalist-card-holder",
    description:
      "Ultra-slim card holder perfect for the essentials. Holds up to 4 cards with easy access design. Made from buttery soft leather that develops beautiful patina.",
    price: 125,
    salePrice: null,
    images: [
      "https://images.unsplash.com/photo-1606503825008-909a67e63c3d?w=800",
    ],
    categoryId: "cat-2",
    category: MOCK_CATEGORIES[1],
    inventory: 50,
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "prod-5",
    name: "Structured Crossbody",
    slug: "structured-crossbody",
    description:
      "Modern crossbody bag with architectural lines. Features magnetic closure, adjustable strap, and anti-scratch lining. The perfect everyday bag for the fashion-forward.",
    price: 675,
    salePrice: 549,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800",
    ],
    categoryId: "cat-1",
    category: MOCK_CATEGORIES[0],
    inventory: 18,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "prod-6",
    name: "Travel Wallet",
    slug: "travel-wallet",
    description:
      "Comprehensive travel wallet with passport slot, boarding pass pocket, and multiple currency compartments. RFID blocking technology for security.",
    price: 320,
    salePrice: null,
    images: [
      "https://images.unsplash.com/photo-1606503825008-909a67e63c3d?w=800",
    ],
    categoryId: "cat-2",
    category: MOCK_CATEGORIES[1],
    inventory: 22,
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export async function getProducts() {
  return MOCK_PRODUCTS;
}

export async function getFeaturedProducts() {
  return MOCK_PRODUCTS.filter((p) => p.featured);
}

export async function getProductBySlug(slug: string) {
  return MOCK_PRODUCTS.find((p) => p.slug === slug) || null;
}

export async function getProductsByCategory(categorySlug: string) {
  return MOCK_PRODUCTS.filter((p) => p.category?.slug === categorySlug);
}

export async function getCategories() {
  return MOCK_CATEGORIES;
}