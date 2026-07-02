import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Users, Globe, Star } from "lucide-react";
import { getDb } from "@/lib/db";
import { listPublishedProducts } from "@/lib/db/products";
import { company } from "@/lib/company";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: `${company.brandName} - Zamak Perfume Cap Manufacturer | Custom OEM/ODM`,
  description:
    `${company.legalName} is a direct zamak and zinc alloy perfume cap manufacturer founded in ${company.foundingYear}. Custom molds, OEM/ODM service, existing cap molds, and export support.`,
  keywords: [
    "perfume cap manufacturer",
    "zinc alloy perfume caps",
    "custom perfume caps",
    "perfume cap OEM",
    "perfume cap ODM",
    "luxury perfume caps",
    "perfume packaging manufacturer",
    "metal perfume caps China",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${company.brandName} - Zamak Perfume Cap Manufacturer`,
    description:
      "Direct zamak and zinc alloy perfume cap manufacturer with mold development and OEM/ODM service for global fragrance packaging buyers.",
    url: siteUrl,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${company.brandName} - Zamak Perfume Cap Manufacturer`,
      },
    ],
  },
  twitter: {
    title: `${company.brandName} - Zamak Perfume Cap Manufacturer`,
    description:
      "Direct zamak and zinc alloy perfume cap manufacturer with custom OEM/ODM service.",
  },
};

const features = [
  {
    icon: Award,
    title: `${company.experienceYears} Manufacturing`,
    desc: `Founded in ${company.foundingYear} with long-term metal product experience`,
  },
  {
    icon: Users,
    title: `${company.customersServed} Customers Served`,
    desc: "Supporting fragrance packaging buyers and brand projects",
  },
  {
    icon: Globe,
    title: `${company.exportShare} Export Business`,
    desc: "Serving buyers across major global packaging markets",
  },
  {
    icon: Star,
    title: `${company.moldLibrary} Existing Molds`,
    desc: "Large mold library for faster samples and development",
  },
];

export default async function HomePage() {
  const db = await getDb();
  const products = await listPublishedProducts(db, 3);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": siteUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the minimum order quantity for custom perfume caps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our minimum order quantity is 500 pieces for standard designs and 3,000 pieces for fully custom designs. We offer flexible MOQ to accommodate both small trial orders and large production runs."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to produce custom perfume caps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sample production takes 7-10 days, and bulk production takes 15-30 days depending on complexity and quantity. We maintain a 98% on-time delivery rate."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer OEM/ODM services for perfume caps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide comprehensive OEM/ODM services including custom design, 3D modeling, prototyping, and full production. Our team works with you from concept to delivery."
        }
      },
      {
        "@type": "Question",
        "name": "What materials do you use for perfume caps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We primarily use high-grade zinc alloy for durability and premium finish. We also offer brass inserts, over-molding options, and mixed material designs to meet specific requirements."
        }
      },
      {
        "@type": "Question",
        "name": "Can I get free samples before placing an order?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer a free sample program where you can request up to 3 free samples to test quality before placing an order. Contact us to request your free samples."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight">
              Direct Zamak
              <span className="block text-gradient-gold">Perfume Cap</span>
              Manufacturer
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {company.legalName} manufactures premium zamak and zinc alloy
              perfume caps with custom design, ready mold options, and OEM/ODM
              export service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="gradient-gold text-white px-8 py-4 rounded-md text-lg font-medium hover:opacity-90 transition-opacity inline-flex items-center"
              >
                Get Free Quote <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="border border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-md text-lg font-medium transition-colors"
              >
                Request Samples
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-20">
          <Image
            src="/images/hero-perfume.jpg"
            alt="Premium zinc alloy perfume caps manufacturing facility"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Why Choose {company.shortName}?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Direct factory support for zamak perfume caps, custom molds, surface
              finishes, sampling, and export orders
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f) => (
              <div key={f.title} className="text-center p-6 rounded-lg hover-lift">
                <div className="w-16 h-16 gradient-gold rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  <f.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our premium zinc alloy perfume caps collection
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((p) => (
              <div
                key={p.slug}
                className="bg-white rounded-lg shadow-luxury overflow-hidden hover-lift"
              >
                <div className="h-64 bg-gray-200 relative">
                  <Image
                    src={p.mainImage || "/images/product-luxury.jpg"}
                    alt={p.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {p.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{p.summary}</p>
                  <Link
                    href={`/products/${p.slug}`}
                    className="block w-full text-center gradient-gold text-white py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center border border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-white px-8 py-3 rounded-md text-sm font-medium transition-colors"
            >
              View All Products <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Ready to Start Your Custom Design?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              From concept to production, we&apos;ll bring your perfume cap vision to
              life with precision and quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/customization"
                className="gradient-gold text-white px-8 py-4 rounded-md font-medium hover:opacity-90 transition-opacity"
              >
                Start Your Custom Design
              </Link>
              <Link
                href="/contact"
                className="border border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-md font-medium transition-colors"
              >
                Contact Us Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
