import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: "Products - Zinc Alloy Perfume Caps | Custom & Universal Designs",
  description:
    "Explore our comprehensive range of zinc alloy perfume caps: luxury custom caps, universal classic caps, premium finishes, crystal accent caps, magnetic closure caps, and eco-friendly options.",
  keywords: [
    "zinc alloy perfume caps",
    "custom perfume caps",
    "universal perfume caps",
    "luxury perfume caps",
    "gold perfume caps",
    "silver perfume caps",
    "crystal perfume caps",
    "magnetic perfume caps",
    "eco-friendly perfume caps",
  ],
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Perfume Caps Collection - Custom & Universal Designs",
    description:
      "Comprehensive range of zinc alloy perfume caps: luxury custom, universal classic, premium finishes, crystal accent, magnetic closure, and eco-friendly options.",
    url: `${siteUrl}/products`,
    type: "website",
  },
  twitter: {
    title: "Perfume Caps Collection - Custom & Universal Designs",
    description:
      "Explore our comprehensive range of zinc alloy perfume caps for luxury fragrance brands.",
  },
};

const categories = [
  {
    name: "Luxury Custom Caps",
    desc: "Bespoke designs crafted to match your brand identity. Choose from unlimited shapes, finishes, and decorative options.",
    img: "/images/product-luxury.jpg",
    features: ["Custom shapes & designs", "Premium plating options", "Logo embossing", "Hand-finished details"],
  },
  {
    name: "Universal Classic Caps",
    desc: "Ready-to-ship standard designs compatible with most perfume bottle necks. Quick delivery and competitive pricing.",
    img: "/images/product-universal.jpg",
    features: ["Standard sizes available", "Quick lead times", "Competitive pricing", "Consistent quality"],
  },
  {
    name: "Premium Finishes",
    desc: "Elevate your product with our range of premium surface finishes including gold, silver, rose gold, and custom colors.",
    img: "/images/product-finishes.jpg",
    features: ["Gold & silver plating", "Rose gold & copper", "Matte & glossy finishes", "Custom color matching"],
  },
  {
    name: "Crystal & Glass Accent Caps",
    desc: "Combine zinc alloy with crystal or glass elements for a truly luxurious presentation that stands out on any shelf.",
    img: "/images/product-crystal.jpg",
    features: ["Swarovski crystals", "Hand-set stones", "Glass inlays", "Mixed material designs"],
  },
  {
    name: "Magnetic Closure Caps",
    desc: "Innovative magnetic closure mechanisms for a satisfying user experience and secure bottle sealing.",
    img: "/images/product-magnetic.jpg",
    features: ["Precision magnets", "Smooth operation", "Secure closure", "Premium feel"],
  },
  {
    name: "Eco-Friendly Options",
    desc: "Sustainable manufacturing processes and recycled zinc alloy options for environmentally conscious brands.",
    img: "/images/product-eco.jpg",
    features: ["Recycled materials", "Eco-friendly plating", "Sustainable packaging", "Carbon-neutral options"],
  },
];

export default function ProductsPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": `${siteUrl}/products` },
    ],
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Zinc Alloy Perfume Caps",
    "description": "Premium zinc alloy perfume caps available in custom and universal designs with various finishes including gold, silver, and custom plating.",
    "brand": {
      "@type": "Brand",
      "name": "PerfumeCaps"
    },
    "manufacturer": {
      "@type": "Organization",
      "name": "PerfumeCaps"
    },
    "category": "Perfume Packaging",
    "material": "Zinc Alloy",
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "USD",
      "lowPrice": "0.50",
      "highPrice": "10.00",
      "offerCount": "6",
      "availability": "https://schema.org/InStock",
      "url": `${siteUrl}/products`
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Zinc Alloy <span className="text-gradient-gold">Perfume Caps</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore our comprehensive range of custom and universal zinc alloy
            perfume caps designed for luxury fragrance brands.
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Product Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From custom luxury designs to universal standard caps, we have the
              perfect solution for your brand.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <article
                key={cat.name}
                className="bg-white rounded-lg shadow-luxury overflow-hidden hover-lift border border-gray-100"
              >
                <div className="h-64 bg-gray-200 relative">
                  <Image src={cat.img} alt={cat.name} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{cat.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{cat.desc}</p>
                  <ul className="space-y-2 mb-4">
                    {cat.features.map((f) => (
                      <li key={f} className="flex items-center text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="block w-full text-center gradient-gold text-white py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Send Inquiry
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            We specialize in custom designs. Share your vision and we&apos;ll create
            the perfect perfume cap for your brand.
          </p>
          <Link
            href="/customization"
            className="inline-flex items-center gradient-gold text-white px-8 py-4 rounded-md font-medium hover:opacity-90 transition-opacity"
          >
            Explore Customization <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
