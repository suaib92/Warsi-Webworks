import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = {
  title: "Web Development, Ecommerce and SEO Services | Warsi WebWorks",
  description: "Website, ecommerce, React, Next.js, mobile app, SEO, Shopify and WordPress development services from Warsi WebWorks in Moradabad.",
  alternates: {
    canonical: "https://warsiwebworks.com/services",
  },
  openGraph: {
    title: "Web Development, Ecommerce and SEO Services | Warsi WebWorks",
    description: "Website, ecommerce, React, Next.js, mobile app, SEO, Shopify and WordPress development services from Warsi WebWorks in Moradabad.",
    url: "https://warsiwebworks.com/services",
    siteName: "Warsi WebWorks",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://warsiwebworks.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Web Development, Ecommerce and SEO Services | Warsi WebWorks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development, Ecommerce and SEO Services | Warsi WebWorks",
    description: "Website, ecommerce, React, Next.js, mobile app, SEO, Shopify and WordPress development services from Warsi WebWorks in Moradabad.",
    images: ["https://warsiwebworks.com/og-image.png"],
  },
};

const services = [
  {
    id: "01",
    title: "Website Development",
    desc: "High-performance digital platforms engineered for conversion. We build robust, scalable architectures that load instantly and rank high.",
    features: ["Next.js & React powered", "Server-side rendered SEO", "Sub-second load times", "Responsive by default"],
    slug: "website-development-moradabad",
  },
  {
    id: "02",
    title: "Ecommerce Development",
    desc: "Immersive shopping experiences. From custom storefronts to complex inventory systems, we build commerce solutions that scale.",
    features: ["Shopify Plus & custom builds", "Payment gateway integration", "Inventory management", "Mobile-optimized checkout"],
    slug: "ecommerce-development-moradabad",
  },
  {
    id: "03",
    title: "React Development",
    desc: "Complex web applications built on modern React stack. Real-time data, complex state management, and custom APIs.",
    features: ["React + Redux/Zustand", "REST & GraphQL APIs", "Real-time data with WebSockets", "Cloud deployment"],
    slug: "react-development-moradabad",
  },
  {
    id: "04",
    title: "Next.js Development",
    desc: "The modern web's fastest framework. We build hyper-fast, SEO-friendly applications that dominate organic search.",
    features: ["Server-Side Rendering (SSR)", "App Router & Server Components", "Automatic Optimization", "Vercel deployment"],
    slug: "nextjs-development-moradabad",
  },
  {
    id: "05",
    title: "Mobile App Development",
    desc: "Native-feeling cross-platform applications. We bring your product to users' pockets with fluid animations and offline capability.",
    features: ["React Native cross-platform", "App Store & Play Store ready", "Offline-first architecture", "Push notifications"],
    slug: "mobile-app-development-moradabad",
  },
  {
    id: "06",
    title: "SEO Services",
    desc: "Data-driven growth. We engineer websites to dominate search engines through technical excellence, semantic architecture, and Core Web Vitals.",
    features: ["Technical SEO audits", "Core Web Vitals optimization", "Local SEO for Moradabad", "Content strategy"],
    slug: "seo-services-moradabad",
  },
  {
    id: "07",
    title: "Shopify Development",
    desc: "Custom Shopify storefronts engineered for high-volume sales and seamless conversions.",
    features: ["Headless Shopify with Next.js", "Custom Liquid themes", "WooCommerce migrations", "Core Web Vitals optimization"],
    slug: "shopify-development-moradabad",
  },
  {
    id: "08",
    title: "WordPress Development",
    desc: "Secure, custom-coded WordPress architectures that abandon bloated templates.",
    features: ["Custom themes from scratch", "Headless WordPress", "Advanced security hardening", "SEO & Page speed optimization"],
    slug: "wordpress-development-moradabad",
  }
];


const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Warsi WebWorks Services",
  "description": "Premium website development, ecommerce, mobile app, SEO, and UI/UX design services.",
  "url": "https://warsiwebworks.com/services",
  "numberOfItems": services.length,
  "itemListElement": services.map((s, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": s.title,
    "url": `https://warsiwebworks.com/services/${s.slug}`,
    "description": s.desc,
  })),
};

export default function ServicesPage() {
  return (
    <main className="pt-32 pb-20 bg-base min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <Breadcrumbs items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" }
        ]} />
        <div className="max-w-3xl mb-20">
          <p className="text-text-muted font-semibold tracking-[0.08em] uppercase text-[11px] mb-4">Our Services</p>
          <h1 className="text-5xl md:text-7xl font-bold text-text-primary tracking-tighter mb-8">
            World-class digital solutions.
          </h1>
          <p className="text-xl text-text-body leading-relaxed">
            Every service is engineered with the same philosophy — performance, scalability, and beautiful design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/services/${s.slug}`}
              className="group relative p-6 bg-card border border-border-subtle rounded-[12px] overflow-hidden hover:bg-card-hover hover:border-accent/30 transition-all duration-150"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="text-2xl font-black text-text-disabled group-hover:text-accent transition-colors">
                  {s.id}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-3 tracking-tight group-hover:text-accent transition-colors">
                {s.title}
              </h3>
              <p className="text-text-body text-base leading-relaxed mb-6">
                {s.desc}
              </p>
              <ul className="space-y-2 mb-6">
                {s.features.map((f) => (
                  <li key={f} className="text-sm text-text-muted flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <span className="text-accent font-semibold text-sm group-hover:translate-x-1 transition-transform inline-block">
                Learn more &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
