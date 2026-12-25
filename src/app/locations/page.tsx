import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { cities, cityData } from "@/data/services";
import { SITE } from "@/data/site";

const UTTARAKHAND_CITIES = new Set(["kashipur", "rudrapur", "haldwani"]);

const coreServices = [
  { slug: "website-development-moradabad", name: "Website Development" },
  { slug: "ecommerce-development-moradabad", name: "Ecommerce Development" },
  { slug: "react-development-moradabad", name: "React Development" },
  { slug: "nextjs-development-moradabad", name: "Next.js Development" },
  { slug: "mobile-app-development-moradabad", name: "Mobile App Development" },
  { slug: "seo-services-moradabad", name: "SEO Services" },
  { slug: "shopify-development-moradabad", name: "Shopify Development" },
  { slug: "wordpress-development-moradabad", name: "WordPress Development" },
];

export const metadata: Metadata = {
  title: "Areas We Serve: UP & Uttarakhand | Warsi WebWorks",
  description: "Based in Moradabad, Warsi WebWorks builds websites, ecommerce stores, apps and SEO for businesses across Uttar Pradesh and Uttarakhand.",
  alternates: {
    canonical: `${SITE.url}/locations`,
  },
  openGraph: {
    title: "Areas We Serve: UP & Uttarakhand | Warsi WebWorks",
    description: "Based in Moradabad, Warsi WebWorks builds websites, ecommerce stores, apps and SEO for businesses across Uttar Pradesh and Uttarakhand.",
    url: `${SITE.url}/locations`,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Areas We Serve - Warsi WebWorks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Areas We Serve: UP & Uttarakhand | Warsi WebWorks",
    description: "Based in Moradabad, Warsi WebWorks builds websites, ecommerce stores, apps and SEO for businesses across Uttar Pradesh and Uttarakhand.",
    images: [`${SITE.url}/og-image.png`],
  },
};

export default function LocationsPage() {
  const uttarPradeshCities = cities.filter((slug) => !UTTARAKHAND_CITIES.has(slug));
  const uttarakhandCities = cities.filter((slug) => UTTARAKHAND_CITIES.has(slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/locations#webpage`,
        "url": `${SITE.url}/locations`,
        "name": "Areas We Serve: UP & Uttarakhand | Warsi WebWorks",
        "description": "Service-area overview for businesses across Uttar Pradesh and Uttarakhand served from Moradabad.",
        "isPartOf": { "@id": SITE.websiteId },
        "about": { "@id": `${SITE.url}/locations#service` },
        "breadcrumb": { "@id": `${SITE.url}/locations#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/locations#service`,
        "name": "Website Development, Ecommerce & SEO Across UP and Uttarakhand",
        "serviceType": "Website Development",
        "provider": { "@id": SITE.orgId },
        "areaServed": cities.map((slug) => ({
          "@type": "City",
          "name": cityData[slug].name,
          "containedInPlace": {
            "@type": "State",
            "name": UTTARAKHAND_CITIES.has(slug) ? "Uttarakhand" : "Uttar Pradesh",
          },
        })),
      },
    ],
  };

  return (
    <main className="pt-32 pb-20 bg-base min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <Breadcrumbs items={[
          { name: "Home", url: "/" },
          { name: "Areas We Serve", url: "/locations" },
        ]} />

        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-accent mb-4">
            <MapPin className="w-4 h-4" />
            <span className="font-semibold uppercase tracking-[0.08em] text-[11px]">Service Area</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary tracking-tighter mb-6 leading-tight">
            Areas we serve.
          </h1>
          <p className="text-lg text-text-body leading-relaxed mb-4">
            We operate from <strong>{SITE.address.display}</strong> ({SITE.address.note}) during <strong>{SITE.hours.display}</strong> and partner remotely or on-site with businesses across Western Uttar Pradesh, Rohilkhand, and Uttarakhand.
          </p>
          <p className="text-sm text-text-muted">
            Note: We maintain one studio base in Moradabad — not separate branch offices in each town below.
          </p>
        </div>

        {/* Cities grouped by state */}
        <div className="space-y-14 mb-20">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-6">
              Uttar Pradesh
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {uttarPradeshCities.map((slug) => {
                const c = cityData[slug];
                return (
                  <div key={slug} className="bg-card border border-border-subtle rounded-[12px] p-5">
                    <h3 className="text-lg font-bold text-text-primary mb-1">{c.name}</h3>
                    <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">{c.region}</p>
                    <p className="text-sm text-text-body leading-relaxed">
                      Supporting local {c.industry} businesses with custom websites, ecommerce, and SEO.
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-6">
              Uttarakhand
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {uttarakhandCities.map((slug) => {
                const c = cityData[slug];
                return (
                  <div key={slug} className="bg-card border border-border-subtle rounded-[12px] p-5">
                    <h3 className="text-lg font-bold text-text-primary mb-1">{c.name}</h3>
                    <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">{c.region}</p>
                    <p className="text-sm text-text-body leading-relaxed">
                      Supporting local {c.industry} businesses with custom websites, ecommerce, and SEO.
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* INR Starting Prices */}
        <section className="mb-20 border-t border-border-subtle pt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-4">
            Transparent INR Starting Pricing
          </h2>
          <p className="text-text-body mb-8 max-w-2xl">
            Every project across Uttar Pradesh and Uttarakhand is quoted in Indian Rupees based on scope.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[SITE.pricing.business, SITE.pricing.ecommerce, SITE.pricing.custom].map((tier) => (
              <div key={tier.label} className="bg-card border border-border-subtle rounded-[12px] p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">{tier.label}</p>
                <p className="text-2xl font-bold text-text-primary mb-1">{tier.range}</p>
                <p className="text-xs text-text-muted">Starting from {tier.from}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted mt-4">
            Typical running costs: domain {SITE.pricing.domainYearly}, hosting {SITE.pricing.hostingYearly}, optional maintenance {SITE.pricing.maintenanceMonthly}.
          </p>
        </section>

        {/* Core Services */}
        <section className="mb-16 border-t border-border-subtle pt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight mb-6">
            Explore Our Core Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {coreServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group bg-card border border-border-subtle rounded-[10px] p-4 flex items-center justify-between hover:border-accent/40 hover:bg-card-hover transition-colors"
              >
                <span className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">
                  {s.name}
                </span>
                <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors shrink-0" />
              </Link>
            ))}
          </div>

          <div className="bg-card border border-border-subtle rounded-[16px] p-8 md:p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
              Ready to discuss your project?
            </h2>
            <p className="text-text-body mb-6 max-w-xl mx-auto">
              Reach out for a scoped INR quote — {SITE.phoneDisplay} ({SITE.hours.display}) or {SITE.email}.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-8 py-4 rounded-[8px] transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
