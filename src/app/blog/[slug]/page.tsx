import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { getDb } from "@/lib/db";
import { getPublishedPostBySlug, listPublishedPosts } from "@/lib/db/posts";
import { company } from "@/lib/company";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const db = await getDb();
  const post = await getPublishedPostBySlug(db, slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
  };
}

export async function generateStaticParams() {
  const db = await getDb();
  const posts = await listPublishedPosts(db);
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const db = await getDb();
  const post = await getPublishedPostBySlug(db, slug);

  if (!post) {
    notFound();
  }

  const recentPosts = (await listPublishedPosts(db, 4)).filter(
    (item) => item.id !== post.id,
  );

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    image: post.coverImage ? `${siteUrl}${post.coverImage}` : undefined,
    url: `${siteUrl}/blog/${post.slug}`,
    publisher: {
      "@type": "Organization",
      name: company.legalName,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <section className="pt-32 pb-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm text-gray-300 hover:text-white mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
          <p className="text-yellow-400 font-medium mb-3">{post.category}</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-300">
            <span className="inline-flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            </span>
            <span className="inline-flex items-center">
              <User className="w-4 h-4 mr-2" />
              {post.author}
            </span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
            <article>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-gray-100 mb-10">
                <Image
                  src={post.coverImage || "/images/blog-1.jpg"}
                  alt={post.title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                {post.excerpt}
              </p>
              <div className="space-y-5 text-gray-700 leading-relaxed">
                {post.content.split(/\n+/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>

            <aside className="lg:sticky lg:top-28 h-fit rounded-lg border border-gray-200 bg-gray-50 p-6">
              <h2 className="text-xl font-display font-bold text-gray-900 mb-4">
                Recent Posts
              </h2>
              <div className="space-y-4">
                {recentPosts.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="block rounded-md bg-white p-4 hover:shadow-sm"
                  >
                    <p className="text-xs text-yellow-700 mb-1">{item.category}</p>
                    <h3 className="font-semibold text-gray-900 text-sm">
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

function formatDate(value: string) {
  return value.slice(0, 10);
}
