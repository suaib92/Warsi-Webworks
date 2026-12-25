import { SITE } from "@/data/site";

export default function JsonLd() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": SITE.orgId,
        "name": SITE.name,
        "url": `${SITE.url}/`,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE.url}/icon.png`,
          "width": 192,
          "height": 192,
        },
        "telephone": SITE.phoneE164,
        "email": SITE.email,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": SITE.address.city,
          "addressRegion": SITE.address.state,
          "postalCode": SITE.address.postalCode,
          "addressCountry": SITE.address.country,
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [...SITE.hours.days],
          "opens": SITE.hours.opens,
          "closes": SITE.hours.closes,
        },
        "founder": {
          "@type": "Person",
          "@id": SITE.founderId,
          "name": SITE.founderName,
          "jobTitle": SITE.founderTitle,
          "sameAs": [SITE.socials.linkedin, SITE.socials.github],
        },
        "areaServed": [
          { "@type": "City", "name": "Moradabad" },
          { "@type": "State", "name": "Uttar Pradesh" },
          { "@type": "State", "name": "Uttarakhand" },
          { "@type": "Country", "name": "India" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": SITE.websiteId,
        "name": SITE.name,
        "url": `${SITE.url}/`,
        "publisher": {
          "@id": SITE.orgId,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
    />
  );
}
