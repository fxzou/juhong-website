import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, User, ArrowRight } from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: "Perfume Packaging Blog - Industry Insights & Design Trends",
  description:
    "Expert insights on perfume packaging trends, manufacturing innovations, zinc alloy cap technology, design inspiration, and sustainability in the fragrance industry.",
  keywords: [
    "perfume packaging blog",
    "perfume cap industry trends",
    "perfume packaging design",
    "zinc alloy cap technology",
    "sustainable perfume packaging",
    "perfume manufacturing insights",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Perfume Packaging Blog - Industry Insights & Design Trends",
    description:
      "Expert insights on perfume packaging trends, manufacturing innovations, and design inspiration.",
    url: `${siteUrl}/blog`,
    type: "website",
  },
  twitter: {
    title: "Perfume Packaging Blog - Industry Insights & Design Trends",
    description:
      "Expert insights on perfume packaging trends, manufacturing innovations, and design inspiration.",
  },
};

const categories = [
  "All Posts",
  "Industry Trends",
  "Materials & Technology",
  "Design Inspiration",
  "Manufacturing",
  "Sustainability",
];

const posts = [
  {
    title: "The Future of Sustainable Perfume Packaging",
    excerpt: "Explore how the perfume industry is embracing eco-friendly materials and manufacturing processes without compromising on luxury.",
    category: "Sustainability",
    date: "2024-12-15",
    author: "Sarah Chen",
    img: "/images/blog-1.jpg",
    slug: "future-sustainable-perfume-packaging",
  },
  {
    title: "Zinc Alloy vs. Other Materials: A Comprehensive Comparison",
    excerpt: "Why zinc alloy remains the gold standard for premium perfume caps. We compare weight, durability, finish quality, and cost.",
    category: "Materials & Technology",
    date: "2024-12-08",
    author: "Michael Wang",
    img: "/images/blog-2.jpg",
    slug: "zinc-alloy-vs-other-materials",
  },
  {
    title: "2025 Perfume Cap Design Trends to Watch",
    excerpt: "From minimalist geometric shapes to bold artistic statements, discover the design trends shaping the luxury fragrance industry.",
    category: "Design Inspiration",
    date: "2024-11-28",
    author: "Emma Liu",
    img: "/images/blog-3.jpg",
    slug: "2025-perfume-cap-design-trends",
  },
  {
    title: "How to Choose the Right Perfume Cap for Your Brand",
    excerpt: "A practical guide for fragrance brands on selecting caps that align with brand identity, target market, and budget.",
    category: "Industry Trends",
    date: "2024-11-20",
    author: "David Zhang",
    img: "/images/blog-4.jpg",
    slug: "choose-right-perfume-cap",
  },
  {
    title: "Inside Our Manufacturing Process: From Raw Material to Finished Cap",
    excerpt: "Take a virtual tour of our factory and see how premium zinc alloy perfume caps are crafted step by step.",
    category: "Manufacturing",
    date: "2024-11-10",
    author: "James Li",
    img: "/images/blog-5.jpg",
    slug: "manufacturing-process-raw-to-finished",
  },
  {
    title: "The Art of Metal Finishing: Plating Techniques Explained",
    excerpt: "Understanding different plating methods - from gold and silver to PVD coatings - and how they affect the final look of your caps.",
    category: "Materials & Technology",
    date: "2024-10-30",
    author: "Sarah Chen",
    img: "/images/blog-6.jpg",
    slug: "metal-finishing-plating-techniques",
  },
];

export default function BlogPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${siteUrl}/blog` },
    ],
  };

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "PerfumeCaps Blog",
    "description": "Expert insights on perfume packaging trends, manufacturing innovations, and design inspiration.",
    "url": `${siteUrl}/blog`,
    "blogPost": posts.map((post) => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "datePublished": post.date,
      "author": {
        "@type": "Person",
        "name": post.author
      },
      "image": `${siteUrl}${post.img}`,
      "url": `${siteUrl}/blog/${post.slug}`,
      "publisher": {
        "@type": "Organization",
        "name": "PerfumeCaps",
        "logo": {
          "@type": "ImageObject",
          "url": `${siteUrl}/images/logo.png`
        }
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Industry <span className="text-gradient-gold">Insights</span> & Trends
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Stay ahead with expert insights on perfume packaging trends,
            manufacturing innovations, and design inspiration from industry leaders.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                    i === 0
                      ? "bg-yellow-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.title}
                className="bg-white rounded-lg shadow-luxury overflow-hidden hover-lift"
              >
                <div className="relative h-48 bg-gray-200">
                  <Image src={post.img} alt={post.title} fill className="object-cover" />
                  <span className="absolute top-2 right-2 bg-yellow-600 text-white text-xs px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <time dateTime={post.date}>{post.date}</time>
                    </span>
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                  <button className="text-yellow-600 hover:text-yellow-700 font-medium text-sm inline-flex items-center">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
