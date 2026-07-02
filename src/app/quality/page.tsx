import type { Metadata } from "next";
import Image from "next/image";
import { Shield, Award, Microscope, CheckCircle, Clock, Headphones, Package, Truck } from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: "Quality Control & Service Standards | ISO Certified Manufacturer",
  description:
    "ISO 9001 certified quality control with comprehensive testing. Material excellence, production control, final inspection. 98% on-time delivery. SGS, REACH, RoHS compliant.",
  keywords: [
    "perfume cap quality control",
    "ISO 9001 perfume cap manufacturer",
    "perfume cap testing",
    "quality assurance perfume caps",
    "SGS certified perfume caps",
    "REACH compliant perfume caps",
    "RoHS compliant caps",
  ],
  alternates: {
    canonical: "/quality",
  },
  openGraph: {
    title: "Quality Control & Service Standards | ISO Certified",
    description:
      "ISO 9001 certified quality control. Comprehensive testing, 98% on-time delivery. SGS, REACH, RoHS compliant.",
    url: `${siteUrl}/quality`,
    type: "website",
  },
  twitter: {
    title: "Quality Control & Service Standards | ISO Certified",
    description:
      "ISO 9001 certified quality control with comprehensive testing and 98% on-time delivery.",
  },
};

const standards = [
  {
    icon: Shield,
    title: "Material Excellence",
    desc: "Premium zinc alloy sourced from certified suppliers with full traceability",
    items: ["High-grade zinc alloy", "Certified suppliers", "Full material traceability", "Regular supplier audits"],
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
  { icon: Package, title: "Flexible MOQ", desc: "We accommodate both small trial orders and large production runs." },
  { icon: Truck, title: "On-Time Delivery", desc: "98% on-time delivery rate with real-time order tracking." },
];

const certifications = [
  { name: "ISO 9001:2015", desc: "Quality Management System" },
  { name: "ISO 14001:2015", desc: "Environmental Management" },
  { name: "SGS Certified", desc: "Material Safety Testing" },
  { name: "REACH Compliant", desc: "EU Chemical Regulation" },
  { name: "RoHS Compliant", desc: "Restriction of Hazardous Substances" },
  { name: "BSCI Audited", desc: "Business Social Compliance" },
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
        "name": "What quality certifications does PerfumeCaps hold?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "PerfumeCaps holds ISO 9001:2015 (Quality Management), ISO 14001:2015 (Environmental Management), SGS certification for material safety, and is REACH and RoHS compliant. We are also BSCI audited for social compliance."
        }
      },
      {
        "@type": "Question",
        "name": "What quality testing do you perform on perfume caps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We perform CMM dimensional inspection, salt spray testing (48+ hours), adhesion testing for coatings, and torque testing for closures. Every cap undergoes visual inspection, functional testing, durability testing, and packaging verification before shipment."
        }
      },
      {
        "@type": "Question",
        "name": "What is your defective rate?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our defective rate is below 0.1%. We maintain this through rigorous quality control at every production stage, from material sourcing to final inspection before shipment."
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
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Quality <span className="text-gradient-gold">& Service</span> Excellence
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Uncompromising quality standards and exceptional service that have made
            us the trusted choice for global perfume brands.
          </p>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Quality Standards
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every cap meets the highest international quality and safety standards
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {standards.map((s) => (
              <div key={s.title} className="bg-gray-50 p-8 rounded-lg hover-lift">
                <div className="w-16 h-16 gradient-gold rounded-full flex items-center justify-center mx-auto mb-6 text-white">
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
      <section className="py-20 bg-gray-50">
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
              <div key={s.title} className="text-center p-6 bg-white rounded-lg shadow-lg hover-lift">
                <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Certifications & Compliance
            </h2>
            <p className="text-xl text-gray-600">
              Internationally recognized certifications that guarantee quality
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((c) => (
              <div
                key={c.name}
                className="flex items-center p-6 bg-gray-50 rounded-lg hover-lift"
              >
                <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center mr-4 text-white flex-shrink-0">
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
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Quality Control <span className="text-gradient-gold">In Action</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Our state-of-the-art quality control lab is equipped with advanced
                testing instruments to ensure every cap meets our exacting standards.
                From material composition analysis to final dimensional checks, we
                leave nothing to chance.
              </p>
              <ul className="space-y-3">
                {["CMM dimensional inspection", "Salt spray testing (48+ hours)", "Adhesion testing for coatings", "Torque testing for closures"].map((item) => (
                  <li key={item} className="flex items-center text-gray-300">
                    <CheckCircle className="w-5 h-5 text-yellow-500 mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden">
              <Image
                src="/images/quality-control.jpg"
                alt="PerfumeCaps quality control lab with testing equipment"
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
