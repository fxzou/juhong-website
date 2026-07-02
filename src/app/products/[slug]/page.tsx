import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import { getDb } from "@/lib/db";
import {
  getPublishedProductBySlug,
  listPublishedProducts,
} from "@/lib/db/products";
import { company } from "@/lib/company";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const db = await getDb();
  const product = await getPublishedProductBySlug(db, slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.seoTitle || product.title,
    description: product.seoDescription || product.summary,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: product.seoTitle || product.title,
      description: product.seoDescription || product.summary,
      url: `${siteUrl}/products/${product.slug}`,
      images: product.mainImage ? [{ url: product.mainImage }] : undefined,
    },
  };
}

export async function generateStaticParams() {
  const db = await getDb();
  const products = await listPublishedProducts(db);
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const db = await getDb();
  const product = await getPublishedProductBySlug(db, slug);

  if (!product) {
    notFound();
  }

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.summary,
    image: product.mainImage ? `${siteUrl}${product.mainImage}` : undefined,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: company.brandName,
    },
    manufacturer: {
      "@type": "Organization",
      name: company.legalName,
    },
    material: "Zinc Alloy",
    url: `${siteUrl}/products/${product.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <section className="pt-32 pb-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center text-sm text-gray-300 hover:text-white mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-yellow-400 font-medium mb-3">{product.category}</p>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                {product.title}
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                {product.summary}
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-700">
              <Image
                src={product.mainImage || "/images/product-luxury.jpg"}
                alt={product.title}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
            <div className="space-y-12">
              {product.galleryImages.length > 1 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {product.galleryImages.map((image) => (
                    <div key={image} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                      <Image src={image} alt={product.title} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              ) : null}

              <div>
                <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
                  Product Details
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {product.description}
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                  Specifications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
                      <CheckCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-900">{spec.label}</p>
                        <p className="text-sm text-gray-600">{spec.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-gray-50 p-6">
                <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">
                  OEM/ODM Support
                </h2>
                <p className="text-gray-700">
                  We support custom shapes, logo details, finish matching, sample
                  development, and bulk production for fragrance brands and packaging
                  buyers.
                </p>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 h-fit rounded-lg border border-gray-200 bg-white p-6 shadow-luxury">
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">
                Send Inquiry
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                Share your quantity, finish requirements, and bottle details for a
                quotation.
              </p>
              <InquiryForm
                sourcePath={`/products/${product.slug}`}
                productId={product.id}
                productTitle={product.title}
                productInterest={product.title}
              />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
