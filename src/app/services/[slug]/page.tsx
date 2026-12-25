import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { baseServices, cityData, descriptions, getSpintax, moradabadServiceSlugs } from "@/data/services";
import { SITE } from "@/data/site";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import InternalLinks from "@/components/seo/InternalLinks";
import ServiceLocationsMatrix from "@/components/seo/ServiceLocationsMatrix";

export const dynamicParams = false;

export async function generateStaticParams() {
  return moradabadServiceSlugs.map((slug) => ({ slug }));
}

function parseSlug(slug: string) {
  if (!moradabadServiceSlugs.includes(slug)) return null;

  const serviceKey = slug.replace(/-moradabad$/, "");
  const baseService = baseServices[serviceKey];
  if (!baseService) return null;

  const cityInfo = cityData.moradabad;
  const spintaxDescArray = descriptions[serviceKey as keyof typeof descriptions];
  const dynamicDesc = getSpintax(slug, spintaxDescArray).replace(/{city}/g, cityInfo.name);

  return {
    ...baseService,
    citySlug: "moradabad",
    cityName: cityInfo.name,
    cityPopulation: cityInfo.population,
    cityRegion: cityInfo.region,
    cityIndustry: cityInfo.industry,
    h1: `${baseService.h1} ${cityInfo.name}`,
    desc: dynamicDesc,
    benefits: baseService.benefits.map((b: string) => b.replace(/{city}/g, cityInfo.name)),
    serviceSlug: serviceKey,
  };
}

const SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "website-development-moradabad": {
    title: "Website Development Services in Moradabad | Warsi WebWorks",
    description: "Custom React and Next.js websites for Moradabad businesses: discovery, UX prototyping, development, SEO setup, testing and deployment.",
  },
  "ecommerce-development-moradabad": {
    title: "Ecommerce Development in Moradabad | Warsi WebWorks",
    description: "Ecommerce websites for Moradabad retailers, exporters and manufacturers, built with Shopify or headless Next.js by Warsi WebWorks.",
  },
  "seo-services-moradabad": {
    title: "Technical SEO Services in Moradabad | Warsi WebWorks",
    description: "Technical SEO for Moradabad businesses: site audits, Core Web Vitals, schema markup and content strategy from Warsi WebWorks.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = parseSlug(slug);
  if (!s) return { title: "Service Not Found" };
  const override = SEO_OVERRIDES[slug];
  const title = override?.title ?? `${s.title} in ${s.cityName} | ${SITE.name}`;
  const description = override?.description ?? s.desc;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE.url}/services/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE.url}/services/${slug}`,
      siteName: SITE.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${SITE.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE.url}/og-image.png`],
    },
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = parseSlug(slug);

  if (!s) {
    notFound();
  }

  const allFaqs = [...(s.faqs ?? []), ...(s.specificFaqs ?? [])];
  const processSteps =
    s.process && s.process.length > 0
      ? s.process
      : s.methodology.map((m) => ({ step: m.title, detail: m.desc }));

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE.url}/services/${slug}#service`,
      "name": `${s.title} in ${s.cityName}`,
      "serviceType": s.title,
      "provider": { "@id": SITE.orgId },
      "areaServed": {
        "@type": "City",
        "name": s.cityName,
        "containedInPlace": {
          "@type": "State",
          "name": "Uttar Pradesh",
        },
      },
      "description": s.desc,
    },
  ];

  if (allFaqs.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": allFaqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a,
        },
      })),
    });
  }

  return (
    <main className="pt-32 pb-20 bg-base min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <Breadcrumbs items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: s.title, url: `/services/${slug}` },
        ]} />
        <Link href="/locations" className="text-text-muted hover:text-accent text-sm mb-8 inline-block">
          <span aria-hidden="true">&larr; </span>Areas we serve
        </Link>
        <p className="text-text-muted font-semibold tracking-[0.08em] uppercase text-[11px] mb-4">Service</p>
        <h1 className="text-4xl md:text-6xl font-bold text-text-primary tracking-tighter mb-4 leading-tight">{s.h1}</h1>
        <p className="text-xl text-accent font-semibold mb-6">{s.tagline}</p>

        {s.priceRange && (
          <div className="inline-flex flex-wrap items-center gap-3 bg-card border border-border-subtle rounded-[10px] px-5 py-3 mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">Typical INR Range</span>
            <span className="text-lg font-bold text-text-primary">{s.priceRange}</span>
          </div>
        )}

        <p className="text-lg text-text-body leading-relaxed mb-12">{s.desc}</p>

        <div className="prose prose-invert max-w-none mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-6">{s.title} for {s.cityName} Businesses</h2>
          <p className="text-text-body leading-relaxed text-lg mb-6">{s.extendedOverview}</p>
        </div>

        <div className="bg-card border border-border-subtle rounded-[12px] p-8 mb-16">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Built from {s.cityName} for {s.cityRegion} &amp; Beyond</h2>
          <p className="text-text-body leading-relaxed mb-4">
            Based in <strong>{SITE.address.display}</strong> ({SITE.address.note}), we work directly with businesses across {s.cityName} — known for <strong>{s.cityIndustry}</strong> — as well as nearby cities across Uttar Pradesh and Uttarakhand.
          </p>
          <p className="text-text-body leading-relaxed">
            <strong>Industry Applications:</strong> {s.industryApplications}
          </p>
        </div>

        {s.deliverables && s.deliverables.length > 0 && (
          <div className="bg-card border border-border-subtle rounded-[12px] p-8 mb-12">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Specific Deliverables</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {s.deliverables.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-text-body">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="bg-card border border-border-subtle rounded-[12px] p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Technologies &amp; Architecture</h2>
            <ul className="space-y-4">
              {s.features.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-text-body">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card border border-border-subtle rounded-[12px] p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Why Choose This Service</h2>
            <ul className="space-y-4">
              {s.benefits.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-text-body">
                  <span className="text-accent text-lg font-bold shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Our Process</h2>
          <div className="space-y-6">
            {processSteps.map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-6 bg-card border border-border-subtle rounded-[12px] p-6">
                <div className="flex-shrink-0">
                  <span className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center text-xl font-bold">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary mb-2">{item.step}</h3>
                  <p className="text-text-body leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {allFaqs.length > 0 && (
        <section className="container mx-auto px-6 md:px-12 max-w-4xl mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {allFaqs.map((faq, i) => (
              <div key={i} className="bg-card border border-border-subtle p-6 rounded-lg">
                <h3 className="text-xl font-bold text-text-primary mb-3">{faq.q}</h3>
                <p className="text-text-body leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="container mx-auto px-6 md:px-12 max-w-6xl mb-24">
        <ServiceLocationsMatrix
          baseServiceSlug={s.serviceSlug}
          baseServiceTitle={s.title}
          currentCitySlug={s.citySlug}
        />
        <InternalLinks category="service" currentSlug={s.serviceSlug} />

        <div className="mt-12 text-center">
          <Link href="/contact" className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-8 py-4 rounded-[8px] transition-all duration-300">
            Request a Quote in {s.cityName}
          </Link>
        </div>
      </section>
    </main>
  );
}
