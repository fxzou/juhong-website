import { company } from "@/lib/company";

export default function StructuredData() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": company.legalName,
    "alternateName": company.brandName,
    "url": siteUrl,
    "logo": `${siteUrl}/images/logo.png`,
    "description": company.description,
    "foundingDate": company.foundingYear,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": company.address,
      "addressLocality": "Dongguan",
      "addressRegion": "Guangdong",
      "addressCountry": "CN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "name": company.primaryContact.name,
      "telephone": company.primaryPhoneSchema,
      "contactType": "sales",
      "email": company.email,
      "availableLanguage": ["English", "Chinese"]
    },
    "sameAs": [
      "https://www.zamakperfumecap.com/"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": siteUrl,
    "name": company.brandName,
    "description": "Zamak and zinc alloy perfume cap manufacturer offering custom design, mold development, and OEM/ODM services",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${siteUrl}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
