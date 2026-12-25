import Hero from "@/components/sections/Hero";
import Metrics from "@/components/sections/Metrics";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import WhyUs from "@/components/sections/WhyUs";
import TechStack from "@/components/sections/TechStack";
import Process from "@/components/sections/Process";
import GoogleProfile from "@/components/sections/GoogleProfile";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import InternalLinks from "@/components/seo/InternalLinks";
import { SITE } from "@/data/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Development Company in Moradabad | Warsi WebWorks",
  description: "Websites, ecommerce, React, Next.js, mobile apps and SEO from Warsi WebWorks in Moradabad, serving Rampur, Bareilly, Amroha and nearby cities.",
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: "Website Development Company in Moradabad | Warsi WebWorks",
    description: "Websites, ecommerce, React, Next.js, mobile apps and SEO from Warsi WebWorks in Moradabad, serving Rampur, Bareilly, Amroha and nearby cities.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Warsi WebWorks - Website Development Company in Moradabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Company in Moradabad | Warsi WebWorks",
    description: "Websites, ecommerce, React, Next.js, mobile apps and SEO from Warsi WebWorks in Moradabad, serving Rampur, Bareilly, Amroha and nearby cities.",
    images: [`${SITE.url}/og-image.png`],
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/#webpage`,
    "url": `${SITE.url}/`,
    "name": "Website Development Company in Moradabad | Warsi WebWorks",
    "description": "Websites, ecommerce, React, Next.js, mobile apps and SEO from Warsi WebWorks in Moradabad, serving Rampur, Bareilly, Amroha and nearby cities.",
    "isPartOf": { "@id": SITE.websiteId },
    "about": { "@id": SITE.orgId },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Metrics />
      <Portfolio />
      <Services />
      <Testimonials />
      <WhyUs />
      <TechStack />
      <Process />
      <GoogleProfile />
      <FAQ />
      <div className="container mx-auto px-4 md:px-6">
        <InternalLinks category="home" />
      </div>
      <Contact />
    </>
  );
}
