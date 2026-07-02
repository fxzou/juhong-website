import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Users, Globe, Star } from "lucide-react";
import { getDb } from "@/lib/db";
import { listPublishedProducts } from "@/lib/db/products";
import { company } from "@/lib/company";
import { factoryCapabilities, factoryImages } from "@/lib/factory-content";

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
          "text": "Sample production usually takes 7-10 days, and bulk production usually takes 15-30 days depending on mold complexity, surface finish, quantity, and packaging requirements."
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
          "text": "Standard sample and existing mold options can be discussed before placing an order. Contact us with your bottle details, cap size, finish requirements, and target quantity so we can recommend a suitable sample plan."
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
      <section className="relative min-h-[760px] overflow-hidden bg-neutral-950 text-white sm:min-h-[720px]">
        <div className="absolute inset-0">
          <Image
            src={factoryImages.parkNamed}
            alt={`${company.legalName} factory park for perfume cap manufacturing`}
            fill
            className="object-cover opacity-55"
            priority
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.92),rgba(10,10,10,0.72),rgba(10,10,10,0.35))]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto flex min-h-[760px] max-w-7xl items-center px-4 py-24 sm:min-h-[720px] sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-8">
            <div className="flex flex-wrap gap-2">
              {["Direct Factory", "Zamak Caps", "OEM/ODM", "Export Support"].map((item) => (
                <span key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-yellow-100 backdrop-blur">
                  {item}
                </span>
              ))}
            </div>
            <div className="space-y-5">
              <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Direct Zamak
                <span className="block text-gradient-gold">Perfume Cap</span>
                Manufacturer
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-gray-200 sm:text-xl">
                {company.legalName} manufactures premium zamak and zinc alloy
                perfume caps with ready mold options, custom design, finishing,
                inspection, and export service.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                [company.experienceYears, "Manufacturing"],
                [company.moldLibrary, "Mold Options"],
                [company.customersServed, "Customers"],
                [company.exportShare, "Export Share"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/15 bg-black/30 p-3 backdrop-blur">
                  <div className="text-2xl font-bold text-yellow-300">{value}</div>
                  <div className="text-xs uppercase tracking-wide text-gray-300">{label}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md px-6 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 gradient-gold"
              >
                Get Factory Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/customization"
                className="inline-flex items-center justify-center rounded-md border border-white/70 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white hover:text-black"
              >
                View Custom Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 sm:py-20">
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
              <div key={f.title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover-lift">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg text-white gradient-gold">
                  <f.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Capabilities */}
      <section className="bg-neutral-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-yellow-400">
                Factory Capability
              </p>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                From raw zamak material to finished fragrance packaging caps
              </h2>
            </div>
            <p className="text-base leading-7 text-gray-300 sm:text-lg">
              Real production departments support mold making, die casting,
              polishing, surface preparation, quality inspection, and export
              packing for perfume cap orders.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {factoryCapabilities.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
                <div className="relative aspect-[4/3] bg-neutral-800">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-yellow-500 text-black">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-300">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50 sm:py-20">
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
                className="bg-white rounded-lg shadow-luxury overflow-hidden hover-lift border border-gray-100"
              >
                <div className="aspect-[4/3] bg-gray-200 relative">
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
