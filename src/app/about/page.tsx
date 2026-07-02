import type { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Globe, Factory, Target, Heart, Zap, Shield } from "lucide-react";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

export const metadata: Metadata = {
  title: "About Us - 15+ Years Perfume Cap Manufacturing Excellence",
  description:
    "Learn about PerfumeCaps' journey since 2009. ISO certified manufacturer with 500+ global clients, 50+ countries served, and 10M+ caps produced yearly. Discover our story, values, and achievements.",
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
    title: "About PerfumeCaps - 15+ Years of Manufacturing Excellence",
    description:
      "Founded in 2009, PerfumeCaps has grown into a leading zinc alloy perfume cap manufacturer serving 500+ global brands across 50+ countries.",
    url: `${siteUrl}/about`,
    type: "website",
  },
  twitter: {
    title: "About PerfumeCaps - 15+ Years of Manufacturing Excellence",
    description:
      "Founded in 2009, serving 500+ global brands across 50+ countries with premium zinc alloy perfume caps.",
  },
};

const stats = [
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Global Clients" },
  { icon: Globe, value: "50+", label: "Countries Served" },
  { icon: Factory, value: "10M+", label: "Caps Produced Yearly" },
];

const values = [
  { icon: Target, title: "Precision", desc: "Every cap is crafted with meticulous attention to detail and exact specifications." },
  { icon: Heart, title: "Passion", desc: "We love what we do and it shows in every product we deliver." },
  { icon: Zap, title: "Innovation", desc: "Continuously investing in new technologies and manufacturing techniques." },
  { icon: Shield, title: "Integrity", desc: "Honest pricing, transparent processes, and reliable delivery timelines." },
];

const timeline = [
  { year: "2009", title: "Company Founded", desc: "Started with a single production line and a dream." },
  { year: "2012", title: "First Export Order", desc: "Expanded to international markets with our first European client." },
  { year: "2015", title: "ISO 9001 Certified", desc: "Achieved international quality management certification." },
  { year: "2018", title: "New Factory", desc: "Moved to a 20,000 sqm state-of-the-art facility." },
  { year: "2021", title: "500th Client", desc: "Reached milestone of serving 500+ global brands." },
  { year: "2024", title: "Industry Leader", desc: "Recognized as top zinc alloy perfume cap manufacturer." },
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
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
            About <span className="text-gradient-gold">PerfumeCaps</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in premium zinc alloy perfume cap manufacturing,
            delivering excellence for over 15 years to global perfume brands.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2009, PerfumeCaps began as a small family business with
                  a vision to create the finest zinc alloy perfume caps in the
                  industry. What started with a single production line has grown into
                  a state-of-the-art manufacturing facility serving clients worldwide.
                </p>
                <p>
                  Our commitment to quality, innovation, and customer satisfaction
                  has made us the preferred choice for luxury perfume brands, emerging
                  fragrance companies, and private label manufacturers across 50+
                  countries.
                </p>
                <p>
                  Today, we combine traditional craftsmanship with cutting-edge
                  technology to deliver perfume caps that not only meet but exceed
                  international quality standards.
                </p>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-luxury">
              <Image
                src="/images/about-factory.jpg"
                alt="PerfumeCaps factory and manufacturing facility in Shanghai, China"
                fill
                className="object-cover"
              />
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
