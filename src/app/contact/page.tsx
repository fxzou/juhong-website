import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: "Contact PerfumeCaps - Get Your Custom Quote Today",
  description:
    "Contact PerfumeCaps for custom perfume cap quotes, samples, and consultation. Phone: +86 138 0000 0000. Email: info@perfumecaps.com. Factory: Pudong, Shanghai, China. Reply within 24 hours.",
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
    title: "Contact PerfumeCaps - Get Your Custom Quote Today",
    description:
      "Contact us for custom perfume cap quotes, samples, and consultation. Reply within 24 hours.",
    url: `${siteUrl}/contact`,
    type: "website",
  },
  twitter: {
    title: "Contact PerfumeCaps - Get Your Custom Quote Today",
    description:
      "Contact us for custom perfume cap quotes, samples, and professional consultation.",
  },
};

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    lines: ["+86 138 0000 0000", "+86 020 8888 9999"],
    desc: "Call us for immediate assistance",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@perfumecaps.com", "sales@perfumecaps.com"],
    desc: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    title: "Address",
    lines: ["No. 888 Industrial Road", "Pudong New Area, Shanghai"],
    desc: "Visit our factory by appointment",
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 12:00 PM"],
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
    "name": "PerfumeCaps",
    "image": `${siteUrl}/images/about-factory.jpg`,
    "url": siteUrl,
    "telephone": "+86-138-0000-0000",
    "email": "info@perfumecaps.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No. 888 Industrial Road",
      "addressLocality": "Shanghai",
      "addressRegion": "Pudong New Area",
      "postalCode": "200120",
      "addressCountry": "CN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 31.2304,
      "longitude": 121.4737
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "12:00"
      }
    ],
    "priceRange": "$$",
    "description": "Professional zinc alloy perfume cap manufacturer offering custom design and OEM/ODM services."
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
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Get in <span className="text-gradient-gold">Touch</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to start your project? Contact our expert team for custom quotes,
            samples, and professional consultation.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info) => (
              <div key={info.title} className="text-center p-6 bg-gray-50 rounded-lg hover-lift">
                <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  <info.icon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h2>
                <div className="space-y-1 mb-3">
                  {info.lines.map((line) => (
                    <p key={line} className="text-gray-700 font-medium">{line}</p>
                  ))}
                </div>
                <p className="text-sm text-gray-600">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                Send Us an Inquiry
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and our team will get back to you within 24
                hours with a detailed quotation.
              </p>
              <ContactForm />
            </div>
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                Why Work With Us?
              </h2>
              <div className="space-y-6">
                {[
                  { title: "Free Sample Program", desc: "Request up to 3 free samples to test quality before placing an order." },
                  { title: "Fast Turnaround", desc: "Sample production in 7-10 days, bulk production in 15-30 days." },
                  { title: "Competitive Pricing", desc: "Direct factory pricing with no middlemen. Volume discounts available." },
                  { title: "Quality Guarantee", desc: "100% quality inspection before shipment. Defective rate below 0.1%." },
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
