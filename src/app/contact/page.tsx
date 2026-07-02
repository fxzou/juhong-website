import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { company } from "@/lib/company";
import { factoryImages } from "@/lib/factory-content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: `Contact ${company.brandName} - Zamak Perfume Cap Quote`,
  description:
    `Contact ${company.legalName} for zamak perfume cap quotes, samples, and OEM/ODM consultation. Felix: ${company.primaryPhone}. Email: ${company.email}. Factory office: Dongguan, Guangdong, China.`,
  keywords: [
    "contact perfumecaps",
    "perfume cap quote",
    "perfume cap manufacturer contact",
    "perfume cap inquiry",
    "perfume cap sample request",
    "custom perfume cap quotation",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact ${company.brandName} - Get Your Custom Quote`,
    description:
      "Contact Juhong for zamak perfume cap quotes, samples, mold options, and OEM/ODM consultation.",
    url: `${siteUrl}/contact`,
    type: "website",
  },
  twitter: {
    title: `Contact ${company.brandName} - Get Your Custom Quote`,
    description:
      "Contact Juhong for zamak perfume cap quotes, samples, and professional consultation.",
  },
};

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    lines: [
      `${company.primaryContact.name}: ${company.primaryContact.phone}`,
      `${company.secondaryContact.name}: ${company.secondaryContact.phone}`,
    ],
    desc: "Call or WhatsApp us for direct support",
  },
  {
    icon: Mail,
    title: "Email",
    lines: [company.email, `WeChat: ${company.primaryContact.wechat}`],
    desc: "Send product drawings, bottle details, or target price",
  },
  {
    icon: MapPin,
    title: "Address",
    lines: ["Dongguan Office", company.address],
    desc: "Factory visits and sample meetings by appointment",
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: [company.workTime, "Monday to Saturday"],
    desc: "China Standard Time (GMT+8)",
  },
];

export default function ContactPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
      { "@type": "ListItem", "position": 2, "name": "Contact", "item": `${siteUrl}/contact` },
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": company.legalName,
    "alternateName": company.brandName,
    "image": `${siteUrl}${factoryImages.parkNamed}`,
    "url": siteUrl,
    "telephone": company.primaryPhoneSchema,
    "email": company.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": company.address,
      "addressLocality": "Dongguan",
      "addressRegion": "Guangdong",
      "addressCountry": "CN"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "18:00"
      }
    ],
    "priceRange": "$$",
    "description": company.description
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 to-gray-800 pt-32 pb-20 text-white">
        <div className="absolute inset-0 opacity-25">
          <Image
            src={factoryImages.parkNamed}
            alt={`${company.shortName} factory exterior for buyer visits`}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Get in <span className="text-gradient-gold">Touch</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to start your project? Contact Felix or Hana for custom quotes,
            existing mold options, samples, and OEM/ODM consultation.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info) => (
              <div key={info.title} className="text-center p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover-lift">
                <div className="w-12 h-12 gradient-gold rounded-lg flex items-center justify-center mx-auto mb-4 text-white">
                  <info.icon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h2>
                <div className="space-y-1 mb-3">
                  {info.lines.map((line) => (
                    <p key={line} className="break-words text-gray-700 font-medium">{line}</p>
                  ))}
                </div>
                <p className="text-sm text-gray-600">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                Send Us an Inquiry
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and our sales team will reply with mold
                options, sample details, and a quotation based on your cap design,
                finish, bottle fit, and target quantity.
              </p>
              <ContactForm />
            </div>
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                Why Work With Us?
              </h2>
              <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-lg bg-gray-200 shadow-luxury">
                <Image
                  src={factoryImages.manager}
                  alt={`${company.shortName} factory team support for perfume cap buyers`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                  <p className="text-sm font-semibold uppercase tracking-wide text-yellow-300">
                    Factory Direct Communication
                  </p>
                  <p className="mt-1 text-sm text-white">
                    Contact Felix or Hana for mold options, sample review, and export order support.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { title: "Sample & Mold Discussion", desc: "Review available molds, finish samples, bottle fit, and custom development needs before ordering." },
                  { title: "Fast Turnaround", desc: "Sample production in 7-10 days, bulk production in 15-30 days." },
                  { title: "Competitive Pricing", desc: "Direct factory pricing with no middlemen. Volume discounts available." },
                  { title: "Quality Review", desc: "Material, finish, fit, appearance, and export packing checks are arranged before shipment." },
                  { title: "Flexible MOQ", desc: "Minimum order from 500 pieces for standard designs, 3000 for custom." },
                  { title: "After-Sales Support", desc: "Dedicated account manager and technical support team." },
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="w-8 h-8 gradient-gold rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                      <span className="text-sm font-bold">&#x2713;</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
