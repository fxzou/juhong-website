import type { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Globe, Factory, Target, Heart, Zap, Shield } from "lucide-react";
import { company } from "@/lib/company";
import { factoryImages } from "@/lib/factory-content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: `About ${company.legalName} - Zamak Perfume Cap Manufacturer`,
  description:
    `${company.legalName} is a direct zamak and zinc alloy perfume cap manufacturer founded in ${company.foundingYear}, serving global fragrance packaging buyers with mold development, OEM/ODM support, and export service.`,
  keywords: [
    "about perfumecaps",
    "perfume cap manufacturer history",
    "zinc alloy cap factory",
    "perfume cap company profile",
    "ISO certified perfume cap manufacturer",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About ${company.brandName} - Zamak Perfume Cap Manufacturing`,
    description:
      `Founded in ${company.foundingYear}, ${company.legalName} manufactures zamak perfume caps and serves buyers across ${company.mainMarkets}.`,
    url: `${siteUrl}/about`,
    type: "website",
  },
  twitter: {
    title: `About ${company.brandName} - Zamak Perfume Cap Manufacturing`,
    description:
      `Founded in ${company.foundingYear}, focused on zamak and zinc alloy perfume caps with OEM/ODM support.`,
  },
};

const stats = [
  { icon: Award, value: company.experienceYears, label: "Years Manufacturing" },
  { icon: Users, value: company.customersServed, label: "Customers Served" },
  { icon: Globe, value: company.exportShare, label: "Export Share" },
  { icon: Factory, value: company.moldLibrary, label: "Mold Library" },
];

const values = [
  { icon: Target, title: "Precision", desc: "Every cap is crafted with meticulous attention to detail and exact specifications." },
  { icon: Heart, title: "Passion", desc: "We love what we do and it shows in every product we deliver." },
  { icon: Zap, title: "Innovation", desc: "Continuously investing in new technologies and manufacturing techniques." },
  { icon: Shield, title: "Integrity", desc: "Honest pricing, transparent processes, and reliable delivery timelines." },
];

const timeline = [
  { year: "2004", title: "Juhong Founded", desc: "Started manufacturing high-quality hardware products in Guangdong." },
  { year: "2009", title: "Perfume Cap Focus", desc: "Began supplying metal perfume cap components for fragrance packaging buyers." },
  { year: "2014", title: "Export Growth", desc: "Expanded direct export service for overseas perfume cap and packaging customers." },
  { year: "2022", title: "Jiangxi Packaging Base", desc: "Developed a dedicated packaging production base in Wanzai, Jiangxi." },
  { year: "2024", title: "Mold Library Expansion", desc: "Built a large ready mold library to support faster sample and order development." },
  { year: "Today", title: "Direct Manufacturer", desc: "Serving global buyers with zamak perfume caps, OEM/ODM service, and export support." },
];

export default function AboutPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
      { "@type": "ListItem", "position": 2, "name": "About Us", "item": `${siteUrl}/about` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 to-gray-800 pt-32 pb-20 text-white">
        <div className="absolute inset-0 opacity-25">
          <Image src={factoryImages.park} alt={`${company.shortName} factory park`} fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            About <span className="text-gradient-gold">{company.shortName}</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Direct manufacturer of zamak and zinc alloy perfume caps for fragrance
            brands, packaging buyers, and OEM/ODM projects worldwide.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  {company.legalName} was founded in {company.foundingYear} and has
                  developed from a hardware manufacturer into a focused supplier of
                  high-end zamak perfume caps, zinc alloy lids, and fragrance
                  packaging accessories.
                </p>
                <p>
                  The company serves buyers in {company.mainMarkets}. Its team of
                  {company.employeeCount} people supports mold development, sampling,
                  finishing, quality inspection, and export coordination for custom
                  perfume cap projects.
                </p>
                <p>
                  With a large ready mold library, including {company.moldLibrary}
                  existing perfume cap mold options, Juhong helps customers shorten
                  development time while still supporting fully customized OEM/ODM
                  designs.
                </p>
              </div>
            </div>
            <div className="grid gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-luxury">
                <Image
                  src={factoryImages.parkNamed}
                  alt={`${company.legalName} factory park with company signage`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={factoryImages.manager}
                    alt={`${company.shortName} factory management team`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={factoryImages.workshop}
                    alt={`${company.shortName} perfume cap production workshop`}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600">
              Numbers that reflect our commitment to excellence
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center p-6 bg-white rounded-lg shadow-lg hover-lift">
                <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  <s.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{s.value}</div>
                <div className="text-gray-600 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center p-6 rounded-lg hover-lift">
                <div className="w-16 h-16 gradient-gold rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  <v.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">Key milestones in our growth story</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {timeline.map((t) => (
              <div key={t.year} className="bg-white p-6 rounded-lg shadow-lg hover-lift">
                <span className="text-gradient-gold font-bold text-2xl">{t.year}</span>
                <h3 className="text-lg font-semibold text-gray-900 mt-2 mb-2">{t.title}</h3>
                <p className="text-gray-600 text-sm">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
