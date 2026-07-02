import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PenTool, Palette, Box, CheckCircle, Truck, Wrench, Layers, Sparkles, Shield } from "lucide-react";
import { company } from "@/lib/company";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: "Custom Perfume Cap Design & Manufacturing | OEM/ODM Services",
  description:
    "Comprehensive OEM/ODM customization services for perfume caps. From 3D design consultation to prototyping and full production. 5-step streamlined process. Start your custom project today.",
  keywords: [
    "custom perfume cap design",
    "perfume cap OEM",
    "perfume cap ODM",
    "custom perfume cap manufacturing",
    "perfume cap prototyping",
    "bespoke perfume caps",
    "perfume cap 3D design",
  ],
  alternates: {
    canonical: "/customization",
  },
  openGraph: {
    title: "Custom Perfume Cap Design & Manufacturing | OEM/ODM",
    description:
      "Comprehensive OEM/ODM customization services. From 3D design to prototyping and full production.",
    url: `${siteUrl}/customization`,
    type: "website",
  },
  twitter: {
    title: "Custom Perfume Cap Design & Manufacturing | OEM/ODM",
    description:
      "Comprehensive OEM/ODM customization services for perfume caps. Start your custom project today.",
  },
};

const steps = [
  {
    icon: PenTool,
    title: "Design Consultation",
    duration: "3-5 days",
    desc: "Share your vision with our design team. We'll create detailed 3D renderings and technical drawings based on your requirements.",
    items: ["Initial concept discussion", "3D modeling and visualization", "Material selection guidance"],
  },
  {
    icon: Palette,
    title: "Prototyping",
    duration: "7-10 days",
    desc: "We create physical prototypes using CNC machining and 3D printing to validate design, fit, and finish.",
    items: ["CNC machined prototypes", "Fit testing on bottles", "Finish samples for approval"],
  },
  {
    icon: CheckCircle,
    title: "Sample Approval",
    duration: "3-5 days",
    desc: "Review and approve the final samples. We refine every detail until you're 100% satisfied.",
    items: ["Quality inspection", "Client review & feedback", "Final adjustments"],
  },
  {
    icon: Wrench,
    title: "Production",
    duration: "15-30 days",
    desc: "Full-scale production with rigorous quality control at every stage.",
    items: ["Die casting & machining", "Surface treatment", "Assembly & finishing"],
  },
  {
    icon: Truck,
    title: "Delivery",
    duration: "5-15 days",
    desc: "Careful packaging and worldwide shipping with full tracking and insurance.",
    items: ["Protective packaging", "Worldwide shipping", "Tracking & insurance"],
  },
];

const options = [
  { icon: Layers, title: "Material Options", items: ["Zinc alloy (various grades)", "Brass inserts", "Over-molding options", "Mixed materials"] },
  { icon: Sparkles, title: "Surface Finishes", items: ["Gold/silver plating", "Powder coating", "PVD coating", "Paint finishes"] },
  { icon: Box, title: "Decoration", items: ["Logo embossing", "Laser engraving", "Hot stamping", "Crystal setting"] },
  { icon: Shield, title: "Quality Options", items: ["Standard QC", "Premium QC", "Luxury QC", "Custom inspection criteria"] },
];

export default function CustomizationPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
      { "@type": "ListItem", "position": 2, "name": "Customization", "item": `${siteUrl}/customization` },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Custom Perfume Cap Design & Manufacturing",
    "description": "Comprehensive OEM/ODM customization services for zinc alloy perfume caps. From 3D design consultation to prototyping and full-scale production.",
    "provider": {
      "@type": "Organization",
      "name": company.legalName,
      "url": siteUrl
    },
    "serviceType": "Manufacturing",
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Customization Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Design Consultation" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Prototyping" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mass Production" } }
      ]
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Custom <span className="text-gradient-gold">Perfume Cap</span> Design
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Transform your vision into reality with our comprehensive OEM/ODM
            customization services. From concept to production, we bring your unique
            designs to life.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="gradient-gold text-white px-8 py-4 rounded-md font-medium hover:opacity-90 transition-opacity inline-block"
            >
              Start Your Custom Project
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Customization Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A streamlined 5-step process from initial concept to final delivery
            </p>
          </div>
          <div className="space-y-12">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className={`flex flex-col ${i % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-8`}
              >
                <div className="flex-1">
                  <div className="bg-gray-50 p-8 rounded-lg">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center text-white mr-4">
                        <step.icon className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                        <span className="text-sm text-yellow-600 font-medium">{step.duration}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-4 leading-relaxed">{step.desc}</p>
                    <ul className="space-y-2">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="w-24 h-24 gradient-gold rounded-full flex items-center justify-center text-white text-3xl font-bold font-display">
                    {i + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Customization Options
            </h2>
            <p className="text-xl text-gray-600">
              Endless possibilities for your perfect perfume cap
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {options.map((opt) => (
              <div key={opt.title} className="bg-white p-6 rounded-lg shadow-lg hover-lift">
                <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  <opt.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">{opt.title}</h3>
                <ul className="space-y-2">
                  {opt.items.map((item) => (
                    <li key={item} className="flex items-center text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Recent Custom Projects
            </h2>
            <p className="text-xl text-gray-600">A glimpse of our latest work</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["/images/project-1.jpg", "/images/project-2.jpg", "/images/project-3.jpg"].map((img, i) => (
              <div key={i} className="relative h-80 rounded-lg overflow-hidden shadow-luxury hover-lift">
                <Image src={img} alt={`Custom perfume cap project ${i + 1} by ${company.brandName}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
