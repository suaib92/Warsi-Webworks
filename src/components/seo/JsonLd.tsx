import Script from 'next/script';

export default function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Warsi WebWorks",
    "url": "https://warsiwebworks.com",
    "logo": "https://warsiwebworks.com/icon.png",
    "sameAs": [
      "https://www.linkedin.com/in/mohd-suaib-warsi/",
      "https://github.com/suaib92",
      "https://linkedin.com/company/warsiwebworks"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+917078719621",
      "contactType": "customer service",
      "areaServed": ["IN", "US", "GB", "AE", "AU", "CA"],
      "availableLanguage": ["en", "hi"]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Warsi WebWorks",
    "url": "https://warsiwebworks.com"
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Warsi WebWorks",
    "image": "https://warsiwebworks.com/og-image.png",
    "@id": "https://warsiwebworks.com",
    "url": "https://warsiwebworks.com",
    "telephone": "+917078719621",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Moradabad",
      "addressRegion": "Uttar Pradesh",
      "postalCode": "244001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.8386,
      "longitude": 78.7733
    },
    "areaServed": [
      "Moradabad", "Rampur", "Sambhal", "Amroha", "Bareilly", "Bijnor", "Haldwani", "Rudrapur", "Kashipur"
    ]
  };

  return (
    <>
      <Script
        id="schema-organization"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        strategy="afterInteractive"
      />
      <Script
        id="schema-localbusiness"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        strategy="afterInteractive"
      />
    </>
  );
}
