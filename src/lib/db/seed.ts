import type { DbAdapter } from "./adapter";
import { createProduct, listProducts } from "./products";
import type { ProductInput } from "./types";

const initialProducts: ProductInput[] = [
  {
    title: "Luxury Custom Caps",
    slug: "luxury-custom-caps",
    category: "Custom Caps",
    summary: "Bespoke designs crafted to match your brand identity.",
    description:
      "Custom zinc alloy perfume caps for fragrance brands that need distinctive silhouettes, premium weight, and brand-specific finishing.",
    mainImage: "/images/product-luxury.jpg",
    galleryImages: ["/images/product-luxury.jpg"],
    specifications: [
      { label: "Material", value: "Zinc alloy" },
      { label: "MOQ", value: "3,000 pcs for custom designs" },
      { label: "Sample Lead Time", value: "7-10 days" },
    ],
    seoTitle: "Luxury Custom Perfume Caps",
    seoDescription: "Bespoke zinc alloy perfume caps for luxury fragrance brands.",
    isPublished: true,
    sortOrder: 1,
  },
  {
    title: "Universal Classic Caps",
    slug: "universal-classic-caps",
    category: "Universal Caps",
    summary: "Ready-to-ship standard designs compatible with most perfume bottle necks.",
    description:
      "Standard perfume cap designs for fast sampling and production. Suitable for brands that need reliable quality and shorter lead times.",
    mainImage: "/images/product-universal.jpg",
    galleryImages: ["/images/product-universal.jpg"],
    specifications: [
      { label: "Material", value: "Zinc alloy" },
      { label: "MOQ", value: "500 pcs for standard designs" },
      { label: "Bulk Lead Time", value: "15-30 days" },
    ],
    seoTitle: "Universal Classic Perfume Caps",
    seoDescription: "Standard zinc alloy perfume caps with quick lead times.",
    isPublished: true,
    sortOrder: 2,
  },
  {
    title: "Premium Finishes",
    slug: "premium-finishes",
    category: "Surface Finishes",
    summary: "Gold, silver, rose gold, matte, glossy, and custom color finishing options.",
    description:
      "Premium plating and surface finishing options for zinc alloy perfume caps, including gold, silver, rose gold, matte, glossy, and custom color matching.",
    mainImage: "/images/product-finishes.jpg",
    galleryImages: ["/images/product-finishes.jpg"],
    specifications: [
      { label: "Finishes", value: "Gold, silver, rose gold, matte, glossy" },
      { label: "Color Matching", value: "Available" },
      { label: "Inspection", value: "100% before shipment" },
    ],
    seoTitle: "Premium Perfume Cap Finishes",
    seoDescription: "Premium plating and custom finish options for perfume caps.",
    isPublished: true,
    sortOrder: 3,
  },
  {
    title: "Crystal & Glass Accent Caps",
    slug: "crystal-glass-accent-caps",
    category: "Luxury Caps",
    summary: "Zinc alloy caps combined with crystal or glass elements.",
    description:
      "Luxury perfume caps that combine zinc alloy with crystal or glass accents for high-end retail presentation.",
    mainImage: "/images/product-crystal.jpg",
    galleryImages: ["/images/product-crystal.jpg"],
    specifications: [
      { label: "Materials", value: "Zinc alloy, crystal, glass accents" },
      { label: "Decoration", value: "Hand-set accents available" },
      { label: "Use Case", value: "Luxury fragrance packaging" },
    ],
    seoTitle: "Crystal and Glass Accent Perfume Caps",
    seoDescription: "Luxury zinc alloy caps with crystal and glass accent options.",
    isPublished: true,
    sortOrder: 4,
  },
  {
    title: "Magnetic Closure Caps",
    slug: "magnetic-closure-caps",
    category: "Functional Caps",
    summary: "Premium caps with smooth magnetic closure mechanisms.",
    description:
      "Magnetic closure perfume caps designed for a secure fit, smooth operation, and a premium customer experience.",
    mainImage: "/images/product-magnetic.jpg",
    galleryImages: ["/images/product-magnetic.jpg"],
    specifications: [
      { label: "Closure", value: "Magnetic" },
      { label: "Fit", value: "Customized to bottle neck" },
      { label: "Testing", value: "Functional inspection before shipment" },
    ],
    seoTitle: "Magnetic Closure Perfume Caps",
    seoDescription: "Premium magnetic perfume caps with secure closure feel.",
    isPublished: true,
    sortOrder: 5,
  },
  {
    title: "Eco-Friendly Options",
    slug: "eco-friendly-options",
    category: "Sustainable Caps",
    summary: "Recycled zinc alloy options and more sustainable finishing choices.",
    description:
      "More sustainable perfume cap options using recycled zinc alloy choices and responsible finishing processes for environmentally conscious fragrance brands.",
    mainImage: "/images/product-eco.jpg",
    galleryImages: ["/images/product-eco.jpg"],
    specifications: [
      { label: "Material Option", value: "Recycled zinc alloy" },
      { label: "Packaging", value: "Sustainable packaging options" },
      { label: "Best For", value: "Eco-conscious fragrance brands" },
    ],
    seoTitle: "Eco-Friendly Perfume Cap Options",
    seoDescription: "Sustainable zinc alloy perfume cap options for fragrance brands.",
    isPublished: true,
    sortOrder: 6,
  },
];

export async function seedInitialContent(db: DbAdapter) {
  const existing = await listProducts(db);
  const existingSlugs = new Set(existing.map((product) => product.slug));

  for (const product of initialProducts) {
    if (!existingSlugs.has(product.slug)) {
      await createProduct(db, product);
    }
  }
}
