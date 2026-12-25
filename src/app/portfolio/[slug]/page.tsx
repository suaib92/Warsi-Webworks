import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { SITE } from "@/data/site";

export const dynamicParams = false;

const projectData: Record<string, {
  title: string;
  tag: string;
  desc: string;
  problem: string;
  approach: string;
  capabilities: string[];
  tech: string[];
  details: string[];
}> = {
  "aura-commerce": {
    title: "Aura Commerce",
    tag: "Ecommerce Reference Build",
    desc: "A concept headless ecommerce architecture pairing a Next.js frontend with Shopify Storefront APIs for fast product browsing and mobile-first checkout.",
    problem: "Growing retail and export catalogs often hit slow template load times, rigid merchandising layouts, and clunky mobile checkout flows that hold back online sales.",
    approach: "This reference architecture decouples the frontend from the commerce engine: Next.js handles server-rendered category and product pages, while Shopify manages inventory, orders, and checkout security.",
    capabilities: [
      "Server-rendered product and category pages for crawlability",
      "Faceted search and catalog filtering architecture",
      "Mobile-first cart and streamlined checkout handoff",
      "Structured Product and Breadcrumb schema patterns",
      "CDN-cached static assets and optimized product imagery",
    ],
    tech: ["Next.js", "Shopify", "Tailwind CSS", "Vercel", "Stripe"],
    details: [
      "Decoupled Next.js storefront with Shopify backend APIs",
      "Responsive image pipeline using WebP and AVIF delivery",
      "Modular product card and collection layout system",
      "Configurable inventory sync webhook pattern",
      "Built for B2C retail or B2B wholesale catalogs",
    ],
  },
  "fintech-core": {
    title: "Fintech Core Platform",
    tag: "Web App Reference Build",
    desc: "A concept real-time analytics dashboard architecture combining React, Node.js, WebSockets, and role-based access control.",
    problem: "Operations and finance teams frequently outgrow static spreadsheets and need a single browser workspace for live metrics, approvals, and user permissions.",
    approach: "This reference build uses a modular React single-page workspace backed by REST APIs and WebSocket channels, with PostgreSQL for transactional data and Redis for fast session/cache lookups.",
    capabilities: [
      "Live data streaming UI over WebSocket channels",
      "Role-based access control (RBAC) for multi-team workflows",
      "Interactive charting and filterable reporting tables",
      "Audit-friendly action logging and validation layers",
      "Modular API architecture ready for third-party webhooks",
    ],
    tech: ["React", "Node.js", "WebSockets", "D3.js", "PostgreSQL", "Redis"],
    details: [
      "Component-driven dashboard layout with responsive tables",
      "Server-side input validation and typed API contracts",
      "Caching pattern using Redis for repeated dashboard queries",
      "Automated export workflows for CSV and PDF reports",
      "Adaptable to internal ERPs, SaaS consoles, or B2B portals",
    ],
  },
  "nexus-health": {
    title: "Nexus Health App",
    tag: "Mobile Reference Build",
    desc: "A concept cross-platform mobile application architecture exploring offline-first data sync, appointment booking, and video consultation workflows.",
    problem: "Service providers and clinics serving mobile-first users need apps that stay usable on inconsistent mobile networks while keeping patient or customer records organized.",
    approach: "This reference architecture uses React Native to share one codebase across Android and iOS, pairing local state persistence with cloud sync and WebRTC-based video call rooms.",
    capabilities: [
      "Shared React Native codebase targeting Android and iOS",
      "Offline-friendly local queue that syncs when back online",
      "Appointment scheduling and push notification flows",
      "Encrypted transport and scoped authentication patterns",
      "Browser/mobile video consultation room integration",
    ],
    tech: ["React Native", "Firebase", "WebRTC", "TypeScript"],
    details: [
      "Cross-platform UI primitives tuned for small screens",
      "Local caching layer for low-connectivity regions",
      "Role-separated views for staff and end users",
      "Integration-ready webhook layer for clinic or CRM systems",
      "Concept architecture — not a certified medical product",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(projectData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projectData[slug];
  if (!p) return { title: "Project Not Found" };
  return {
    title: `${p.title} - ${p.tag} | Warsi WebWorks`,
    description: p.desc,
    alternates: {
      canonical: `${SITE.url}/portfolio/${slug}`,
    },
    openGraph: {
      title: `${p.title} - ${p.tag} | Warsi WebWorks`,
      description: p.desc,
      url: `${SITE.url}/portfolio/${slug}`,
      siteName: SITE.name,
      locale: "en_US",
      type: "article",
      images: [
        {
          url: `${SITE.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${p.title} - ${p.tag}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.title} - ${p.tag} | Warsi WebWorks`,
      description: p.desc,
      images: [`${SITE.url}/og-image.png`],
    },
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projectData[slug];

  if (!p) {
    notFound();
  }

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemPage",
      "name": `${p.title} - ${p.tag}`,
      "description": p.desc,
      "url": `${SITE.url}/portfolio/${slug}`,
      "isPartOf": { "@id": SITE.websiteId },
    },
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "name": p.title,
      "author": { "@id": SITE.orgId },
      "genre": p.tag,
      "text": p.desc,
      "keywords": p.tech.join(", "),
    },
  ];

  return (
    <main className="pt-32 pb-20 bg-base min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <Breadcrumbs items={[
          { name: "Home", url: "/" },
          { name: "Portfolio", url: "/portfolio" },
          { name: p.title, url: `/portfolio/${slug}` }
        ]} />
        <Link href="/portfolio" className="text-text-muted hover:text-accent text-sm mb-8 inline-block">&larr; Back to Reference Builds</Link>

        {/* Hero Image */}
        <div className="relative w-full overflow-hidden border border-border-subtle rounded-[10px] bg-card mb-8 shadow-lg flex justify-center">
          <Image
            src={`/images/portfolio/${slug}/hero.webp`}
            alt={`${p.title} Reference Architecture Banner - Warsi WebWorks`}
            width={1200}
            height={800}
            priority
            className="w-full h-auto object-contain max-h-[65vh] mx-auto"
          />
          <span className="absolute top-4 right-4 px-2.5 py-1 bg-base/90 border border-border-subtle text-accent text-[11px] font-semibold uppercase tracking-wider rounded">
            Concept / Reference Build
          </span>
        </div>

        <div className="max-w-3xl mb-10">
          <span className="text-[10px] text-accent font-medium uppercase tracking-wider">{p.tag}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-4 mt-2">{p.title}</h1>
          <p className="text-base text-text-body leading-relaxed mb-4">{p.desc}</p>
          <p className="text-xs text-text-muted leading-relaxed mb-6 bg-surface border border-border-subtle rounded-[8px] px-4 py-3">
            Note: This page documents a reference architecture / capability demo illustrating how our stack solves this problem type. It is not a published client testimonial or metric claim.
          </p>

          <div className="flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <span key={t} className="px-2 py-1 bg-surface border border-border-subtle/60 text-text-muted/70 rounded-[4px] text-[11px] font-medium">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border-subtle rounded-[12px] p-8 mb-6">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Problem Pattern</h2>
          <p className="text-text-body text-lg leading-relaxed">{p.problem}</p>
        </div>

        <div className="bg-card border border-border-subtle rounded-[12px] p-8 mb-6">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Architectural Approach</h2>
          <p className="text-text-body text-lg leading-relaxed">{p.approach}</p>
        </div>

        <div className="bg-card border border-border-subtle rounded-[12px] p-8 mb-6">
          <h2 className="text-2xl font-bold text-text-primary mb-6">Core Capabilities Demonstrated</h2>
          <ul className="space-y-4">
            {p.capabilities.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-text-body">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card border border-border-subtle rounded-[12px] p-8 mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-6">Implementation Highlights</h2>
          <ul className="space-y-4">
            {p.details.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-text-body">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <Link href="/contact" className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-8 py-4 rounded-[8px] transition-all duration-300">
          Discuss a Similar Build
        </Link>
      </div>
    </main>
  );
}
