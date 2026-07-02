import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";
import { getDb } from "@/lib/db";
import { listPublishedPosts } from "@/lib/db/posts";
import { company } from "@/lib/company";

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

export default async function BlogPage() {
  const db = await getDb();
  const posts = await listPublishedPosts(db);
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
    "name": `${company.brandName} Blog`,
    "description": "Expert insights on perfume packaging trends, manufacturing innovations, and design inspiration.",
    "url": `${siteUrl}/blog`,
      "blogPost": posts.map((post) => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "datePublished": post.publishedAt,
      "author": {
        "@type": "Person",
        "name": post.author
      },
      "image": `${siteUrl}${post.coverImage}`,
      "url": `${siteUrl}/blog/${post.slug}`,
      "publisher": {
        "@type": "Organization",
        "name": company.legalName,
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
                  <Image src={post.coverImage || "/images/blog-1.jpg"} alt={post.title} fill className="object-cover" />
                  <span className="absolute top-2 right-2 bg-yellow-600 text-white text-xs px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <time dateTime={post.publishedAt}>
                        {formatDate(post.publishedAt)}
                      </time>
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
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-yellow-600 hover:text-yellow-700 font-medium text-sm inline-flex items-center"
                  >
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function formatDate(value: string) {
  return value.slice(0, 10);
}
