import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Reference Architectures & Capability Builds | Warsi WebWorks",
  description: "Explore reference architectures for Aura Commerce, Fintech Core Platform and Nexus Health App: stack choices, technical patterns and capabilities.",
  alternates: {
    canonical: `${SITE.url}/portfolio`,
  },
  openGraph: {
    title: "Reference Architectures & Capability Builds | Warsi WebWorks",
    description: "Explore reference architectures for Aura Commerce, Fintech Core Platform and Nexus Health App: stack choices, technical patterns and capabilities.",
    url: `${SITE.url}/portfolio`,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Reference Architectures & Capability Builds | Warsi WebWorks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reference Architectures & Capability Builds | Warsi WebWorks",
    description: "Explore reference architectures for Aura Commerce, Fintech Core Platform and Nexus Health App: stack choices, technical patterns and capabilities.",
    images: [`${SITE.url}/og-image.png`],
  },
};

const projects = [
  {
    slug: "aura-commerce",
    title: "Aura Commerce",
    tag: "Ecommerce Concept",
    desc: "Reference headless storefront architecture built with Next.js and Shopify Storefront API for fast catalog browsing and mobile checkout.",
    tech: ["Next.js", "Shopify", "Tailwind CSS", "Vercel"],
    kind: "Reference Build",
  },
  {
    slug: "fintech-core",
    title: "Fintech Core Platform",
    tag: "Web App Concept",
    desc: "Reference real-time analytics dashboard architecture combining React, Node.js, WebSockets, and role-based access control.",
    tech: ["React", "Node.js", "WebSockets", "D3.js"],
    kind: "Reference Build",
  },
  {
    slug: "nexus-health",
    title: "Nexus Health App",
    tag: "Mobile Concept",
    desc: "Reference cross-platform patient app architecture exploring offline-first sync, appointment flows, and video consultation tooling.",
    tech: ["React Native", "Firebase", "WebRTC"],
    kind: "Reference Build",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Warsi WebWorks Reference Architectures",
  "description": "Reference architectures and capability builds demonstrating our engineering stack.",
  "url": `${SITE.url}/portfolio`,
  "numberOfItems": projects.length,
  "itemListElement": projects.map((p, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": p.title,
    "url": `${SITE.url}/portfolio/${p.slug}`,
    "description": p.desc,
  })),
};

export default function PortfolioPage() {
  return (
    <main className="pt-32 pb-20 bg-base min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <Breadcrumbs items={[
          { name: "Home", url: "/" },
          { name: "Portfolio", url: "/portfolio" }
        ]} />
        <div className="max-w-3xl mb-16">
          <p className="text-text-muted font-semibold tracking-[0.08em] uppercase text-[11px] mb-4">Reference Architectures & Capability Builds</p>
          <h1 className="text-5xl md:text-7xl font-bold text-text-primary tracking-tighter mb-6">
            What our stack can build.
          </h1>
          <p className="text-xl text-text-body leading-relaxed">
            These concept architectures illustrate the technical patterns we use for ecommerce, real-time web apps, and mobile products. Verified client case studies with live links and permission are published as clients approve them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/portfolio/${p.slug}`}
              className="group bg-card border border-border-subtle rounded-[10px] overflow-hidden hover:bg-card-hover transition-all duration-300 flex flex-col"
            >
              <div className="h-64 relative w-full overflow-hidden bg-surface flex items-center justify-center">
                <Image
                  src={`/images/portfolio/${p.slug}/thumbnail.webp`}
                  alt={`${p.title} Reference Architecture Thumbnail - Warsi WebWorks`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain p-4 transition-all duration-500 ease-out group-hover:scale-[1.015]"
                />
                <span className="absolute top-3 right-3 px-2 py-0.5 bg-base/90 border border-border-subtle text-accent text-[10px] font-semibold uppercase tracking-wider rounded">
                  {p.kind}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col gap-2">
                <span className="text-[10px] text-accent font-medium uppercase tracking-wider">{p.tag}</span>
                <h2 className="text-base font-semibold text-text-primary group-hover:text-accent transition-colors leading-snug">{p.title}</h2>
                <p className="text-text-muted text-xs leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-1 mt-auto pt-2">
                  {p.tech.map((t) => (
                    <span key={t} className="px-1.5 py-[2px] bg-surface border border-border-subtle/60 text-text-muted/70 rounded-[3px] text-[10px] font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
