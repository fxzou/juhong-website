export default function StructuredData() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://perfumecaps.com";

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PerfumeCaps",
    "url": siteUrl,
    "logo": `${siteUrl}/images/logo.png`,
    "description": "Professional zinc alloy perfume cap manufacturer with 15+ years experience serving global perfume brands with OEM/ODM services.",
    "foundingDate": "2009",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No. 888 Industrial Road",
      "addressLocality": "Shanghai",
      "addressRegion": "Pudong New Area",
      "postalCode": "200120",
      "addressCountry": "CN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+86-138-0000-0000",
      "contactType": "customer service",
      "email": "info@perfumecaps.com",
      "availableLanguage": ["English", "Chinese"]
    },
    "sameAs": [
      "https://www.facebook.com/perfumecaps",
      "https://www.linkedin.com/company/perfumecaps",
      "https://twitter.com/perfumecaps"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": siteUrl,
    "name": "PerfumeCaps",
    "description": "Premium zinc alloy perfume cap manufacturer offering custom design and OEM/ODM services",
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
