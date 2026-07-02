import type { Metadata } from "next";
import Image from "next/image";
import { Shield, Award, Microscope, CheckCircle, Clock, Headphones, Package, Truck } from "lucide-react";
import { company } from "@/lib/company";
import { factoryImages } from "@/lib/factory-content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: "Quality Control & Service Standards | Zamak Perfume Caps",
  description:
    `Quality control process for ${company.brandName} zamak perfume caps, including material checks, in-process inspection, surface finish control, final inspection, and export packaging verification.`,
  keywords: [
    "perfume cap quality control",
    "perfume cap testing",
    "quality assurance perfume caps",
    "zamak perfume cap inspection",
    "zinc alloy cap quality",
  ],
  alternates: {
    canonical: "/quality",
  },
  openGraph: {
    title: "Quality Control & Service Standards | Zamak Perfume Caps",
    description:
      "Material checks, production control, surface finish inspection, final inspection, and export packaging verification.",
    url: `${siteUrl}/quality`,
    type: "website",
  },
  twitter: {
    title: "Quality Control & Service Standards | Zamak Perfume Caps",
    description:
      "Quality control process for zamak and zinc alloy perfume caps.",
  },
};

const standards = [
  {
    icon: Shield,
    title: "Material Excellence",
    desc: "Zamak and zinc alloy material checked before production",
    items: ["Material verification", "Supplier review", "Batch traceability", "Incoming inspection"],
  },
  {
    icon: Microscope,
    title: "Production Control",
    desc: "Advanced quality monitoring at every production stage",
    items: ["In-process inspections", "Dimensional accuracy checks", "Surface quality monitoring", "Batch traceability"],
  },
  {
    icon: Award,
    title: "Final Inspection",
    desc: "Comprehensive testing before every shipment leaves our facility",
    items: ["Visual inspection", "Functional testing", "Durability testing", "Packaging verification"],
  },
];

const serviceSteps = [
  { icon: Clock, title: "Quick Response", desc: "We respond to all inquiries within 24 hours with detailed quotations." },
  { icon: Headphones, title: "Dedicated Support", desc: "Each client gets a dedicated account manager for personalized service." },
  { icon: Package, title: "Flexible Order Support", desc: "We support standard mold orders, samples, and custom production planning." },
  { icon: Truck, title: "Export Coordination", desc: "Protective packing and shipment coordination for international perfume packaging orders." },
];

const inspectionPoints = [
  { name: "Material Check", desc: "Zamak and zinc alloy material verification before production" },
  { name: "Mold Review", desc: "Mold condition, fit, and dimensional checks before sampling" },
  { name: "Surface Finish Control", desc: "Color, plating, polishing, and coating appearance inspection" },
  { name: "Assembly Check", desc: "Bottle fit, insert fit, closure feel, and functional inspection" },
  { name: "Final QC", desc: "Visual and dimensional review before packing" },
  { name: "Export Packing", desc: "Protective packaging for international shipping" },
];

export default function QualityPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
      { "@type": "ListItem", "position": 2, "name": "Quality & Service", "item": `${siteUrl}/quality` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `How does ${company.brandName} control perfume cap quality?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Juhong controls zamak perfume cap quality through material checking, mold review, in-process inspection, surface finish control, assembly inspection, final QC, and export packaging verification."
        }
      },
      {
        "@type": "Question",
        "name": "What quality testing do you perform on perfume caps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We check material batches, mold condition, appearance, dimensions, surface finish, bottle fit, assembly feel, and export packaging before shipment. Additional finish or functional tests can be arranged according to order requirements."
        }
      },
      {
        "@type": "Question",
        "name": "Can you inspect custom perfume cap requirements?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. For OEM and ODM perfume cap projects, we can inspect dimensions, finish samples, insert fit, bottle matching, packaging protection, and buyer-defined inspection criteria before mass production and shipment."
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
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 to-gray-800 pt-32 pb-20 text-white">
        <div className="absolute inset-0 opacity-30">
          <Image
            src={factoryImages.quality}
            alt={`${company.shortName} quality inspection department`}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Quality <span className="text-gradient-gold">& Service</span> Excellence
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Practical inspection, production follow-up, and export packing support
            for consistent zamak perfume cap orders.
          </p>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Quality Standards
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Practical checks for material, mold fit, surface finish, assembly, and export packing
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {standards.map((s) => (
              <div key={s.title} className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm hover-lift">
                <div className="w-16 h-16 gradient-gold rounded-lg flex items-center justify-center mx-auto mb-6 text-white">
                  <s.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{s.title}</h3>
                <p className="text-gray-600 mb-6 text-center">{s.desc}</p>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Promise */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Service Promise
            </h2>
            <p className="text-xl text-gray-600">
              Exceptional service at every step of your journey with us
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceSteps.map((s) => (
              <div key={s.title} className="text-center p-6 bg-white rounded-lg border border-gray-100 shadow-sm hover-lift">
                <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center mx-auto mb-4 text-white">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inspection Standards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Inspection Standards
            </h2>
            <p className="text-xl text-gray-600">
              Practical checks used to keep perfume cap orders consistent
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inspectionPoints.map((c) => (
              <div
                key={c.name}
                className="flex items-start rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover-lift"
              >
                <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center mr-4 text-white flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{c.name}</h3>
                  <p className="text-sm text-gray-600">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QC Image */}
      <section className="bg-gray-900 py-16 text-white sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Quality Control <span className="text-gradient-gold">In Action</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Quality control is built into material receiving, mold review,
                die-casting, surface treatment, assembly, and packing. The goal is
                to keep the visible details of zamak perfume caps consistent across
                samples, approval pieces, and bulk shipments.
              </p>
              <ul className="space-y-3">
                {["Incoming zamak material checks", "Mold and dimensional review", "Surface finish and color inspection", "Bottle fit and export packing checks"].map((item) => (
                  <li key={item} className="flex items-center text-gray-300">
                    <CheckCircle className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-800 shadow-luxury">
              <Image
                src={factoryImages.quality}
                alt={`${company.brandName} perfume cap quality inspection process`}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
