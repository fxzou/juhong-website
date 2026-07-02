import type { DbAdapter } from "./adapter";
import { createPost, listPosts } from "./posts";
import { createProduct, listProducts } from "./products";
import type { PostInput, ProductInput } from "./types";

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

const initialPosts: PostInput[] = [
  {
    title: "The Future of Sustainable Perfume Packaging",
    slug: "future-sustainable-perfume-packaging",
    category: "Sustainability",
    excerpt:
      "Explore how the perfume industry is embracing eco-friendly materials and manufacturing processes without compromising on luxury.",
    content:
      "Sustainable perfume packaging is moving from a niche request to a core requirement for many fragrance brands. Zinc alloy caps can support this shift through recycled material options, longer product life, responsible finishing, and packaging choices that reduce waste while preserving a premium retail feel.",
    coverImage: "/images/blog-1.jpg",
    author: "Sarah Chen",
    seoTitle: "The Future of Sustainable Perfume Packaging",
    seoDescription:
      "How fragrance brands can approach more sustainable perfume packaging without losing premium appeal.",
    isPublished: true,
    publishedAt: "2024-12-15T00:00:00.000Z",
  },
  {
    title: "Zinc Alloy vs. Other Materials: A Comprehensive Comparison",
    slug: "zinc-alloy-vs-other-materials",
    category: "Materials & Technology",
    excerpt:
      "Why zinc alloy remains the gold standard for premium perfume caps. We compare weight, durability, finish quality, and cost.",
    content:
      "Zinc alloy is widely used for premium perfume caps because it balances weight, durability, finishing flexibility, and production cost. Compared with lightweight plastics, it gives a more substantial hand feel. Compared with some decorative metals, it supports efficient molding and consistent finishing at scale.",
    coverImage: "/images/blog-2.jpg",
    author: "Michael Wang",
    seoTitle: "Zinc Alloy vs Other Perfume Cap Materials",
    seoDescription:
      "Compare zinc alloy perfume caps with plastic and other packaging materials.",
    isPublished: true,
    publishedAt: "2024-12-08T00:00:00.000Z",
  },
  {
    title: "2025 Perfume Cap Design Trends to Watch",
    slug: "2025-perfume-cap-design-trends",
    category: "Design Inspiration",
    excerpt:
      "From minimalist geometric shapes to bold artistic statements, discover the design trends shaping the luxury fragrance industry.",
    content:
      "Perfume cap design trends are moving in two strong directions: refined minimalism and expressive custom silhouettes. Brands are using cap weight, edge detail, plating tone, and closure experience to make packaging more memorable on shelf and in hand.",
    coverImage: "/images/blog-3.jpg",
    author: "Emma Liu",
    seoTitle: "2025 Perfume Cap Design Trends",
    seoDescription: "Design trends shaping luxury perfume caps and fragrance packaging.",
    isPublished: true,
    publishedAt: "2024-11-28T00:00:00.000Z",
  },
  {
    title: "How to Choose the Right Perfume Cap for Your Brand",
    slug: "choose-right-perfume-cap",
    category: "Industry Trends",
    excerpt:
      "A practical guide for fragrance brands on selecting caps that align with brand identity, target market, and budget.",
    content:
      "Choosing the right perfume cap starts with brand position, bottle compatibility, target cost, and expected order volume. Standard caps can speed up launch timelines, while custom zinc alloy caps create stronger differentiation for premium fragrance lines.",
    coverImage: "/images/blog-4.jpg",
    author: "David Zhang",
    seoTitle: "How to Choose the Right Perfume Cap",
    seoDescription: "A practical guide to selecting perfume caps for fragrance brands.",
    isPublished: true,
    publishedAt: "2024-11-20T00:00:00.000Z",
  },
  {
    title: "Inside Our Manufacturing Process: From Raw Material to Finished Cap",
    slug: "manufacturing-process-raw-to-finished",
    category: "Manufacturing",
    excerpt:
      "Take a virtual tour of our factory and see how premium zinc alloy perfume caps are crafted step by step.",
    content:
      "Manufacturing zinc alloy perfume caps involves mold preparation, casting, trimming, polishing, plating or painting, assembly, and quality inspection. Each step affects the final feel, fit, and finish of the cap.",
    coverImage: "/images/blog-5.jpg",
    author: "James Li",
    seoTitle: "Perfume Cap Manufacturing Process",
    seoDescription:
      "How zinc alloy perfume caps are manufactured from raw material to finished cap.",
    isPublished: true,
    publishedAt: "2024-11-10T00:00:00.000Z",
  },
  {
    title: "The Art of Metal Finishing: Plating Techniques Explained",
    slug: "metal-finishing-plating-techniques",
    category: "Materials & Technology",
    excerpt:
      "Understanding different plating methods - from gold and silver to PVD coatings - and how they affect the final look of your caps.",
    content:
      "Metal finishing determines much of a perfume cap's final appearance. Plating, painting, polishing, brushing, and PVD-style finishes can create very different impressions even on the same cap shape.",
    coverImage: "/images/blog-6.jpg",
    author: "Sarah Chen",
    seoTitle: "Metal Finishing for Perfume Caps",
    seoDescription:
      "An overview of plating and finishing options for zinc alloy perfume caps.",
    isPublished: true,
    publishedAt: "2024-10-30T00:00:00.000Z",
  },
];

export async function seedInitialContent(db: DbAdapter) {
  const existing = await listProducts(db);
  const existingSlugs = new Set(existing.map((product) => product.slug));

  for (const product of initialProducts) {
    if (!existingSlugs.has(product.slug)) {
      await createSeedProduct(db, product);
    }
  }

  const existingPosts = await listPosts(db);
  const existingPostSlugs = new Set(existingPosts.map((post) => post.slug));

  for (const post of initialPosts) {
    if (!existingPostSlugs.has(post.slug)) {
      await createSeedPost(db, post);
    }
  }
}

async function createSeedProduct(db: DbAdapter, product: ProductInput) {
  try {
    await createProduct(db, product);
  } catch (error) {
    if (!isDuplicateSlugError(error)) {
      throw error;
    }
  }
}

async function createSeedPost(db: DbAdapter, post: PostInput) {
  try {
    await createPost(db, post);
  } catch (error) {
    if (!isDuplicateSlugError(error)) {
      throw error;
    }
  }
}

function isDuplicateSlugError(error: unknown) {
  return error instanceof Error && error.message.includes("slug");
}
