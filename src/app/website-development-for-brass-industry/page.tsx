import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import InternalLinks from "@/components/seo/InternalLinks";
import SimpleContactForm from "@/components/forms/SimpleContactForm";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Websites for Moradabad Brass Exporters | Warsi WebWorks",
  description: "Export-focused digital catalogs, RFQ forms and private buyer portals for Moradabad brass and metal handicraft businesses.",
  alternates: {
    canonical: "https://warsiwebworks.com/website-development-for-brass-industry"
  },
  openGraph: {
    title: "Websites for Moradabad Brass Exporters | Warsi WebWorks",
    description: "Export-focused digital catalogs, RFQ forms and private buyer portals for Moradabad brass and metal handicraft businesses.",
    url: "https://warsiwebworks.com/website-development-for-brass-industry",
    siteName: "Warsi WebWorks",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Websites for Moradabad Brass Exporters | Warsi WebWorks",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Websites for Moradabad Brass Exporters | Warsi WebWorks",
    description: "Export-focused digital catalogs, RFQ forms and private buyer portals for Moradabad brass and metal handicraft businesses.",
    images: ["/og-image.png"],
  },
};

export default function BrassIndustryWebsiteDevelopment() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Brass & Handicraft B2B Web Engineering",
      "serviceType": "B2B Export Web Development",
      "provider": {
        "@id": SITE.orgId
      },
      "areaServed": {
        "@type": "City",
        "name": "Moradabad"
      },
      "description": "Tailored website development and B2B eCommerce architectures specifically engineered for the brass, aluminum, and metal handicraft exporters of Moradabad, India."
    }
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
          { name: "Website Development for Brass Industry", url: "/website-development-for-brass-industry" }
        ]} />
        
        <div className="max-w-4xl mb-16">
          <p className="text-text-muted font-semibold tracking-[0.08em] uppercase text-[11px] mb-4 mt-8">Moradabad Export Solutions</p>
          <h1 className="text-5xl md:text-7xl font-bold text-text-primary tracking-tighter mb-8 leading-tight">
            Digital Architecture for the Brass Industry.
          </h1>
          <p className="text-2xl text-accent font-semibold leading-relaxed mb-6">
            Connect your Moradabad manufacturing unit directly to global wholesale buyers with enterprise B2B catalogs and international SEO.
          </p>
        </div>

        <section className="prose prose-invert max-w-none mb-24 text-text-body text-lg leading-relaxed">
          <p>
            Moradabad, globally renowned as the &quot;Brass City&quot; (Pital Nagri), is an absolute powerhouse of metal handicrafts, aluminum casting, and premium brass manufacturing. However, despite producing world-class export-quality products, many local manufacturers still rely heavily on an antiquated sales pipeline: third-party buying houses in Delhi, incredibly expensive international trade fairs (like Ambiente or IHGF), and cumbersome physical catalogs.
          </p>
          <p>
            <strong>Website development for the brass industry</strong> is about aggressively digitizing this supply chain. It is about taking the unparalleled craftsmanship of your Moradabad factory and placing it directly onto the high-resolution screens of procurement officers in New York, London, and Dubai. At Warsi WebWorks, being headquartered in this region gives us an unparalleled tactical advantage. We intimately understand the operational realities of local exporters. We know that a brass manufacturer doesn&apos;t need a simple, fragile retail website; they require a robust, enterprise-grade B2B platform capable of processing massive product databases, handling complex Request for Quotes (RFQs), and protecting proprietary designs from local IP theft.
          </p>
        </section>

        {/* Deep Engineering Section */}
        <div className="bg-surface/30 border-y border-border-subtle py-16 mb-24 -mx-6 px-6 md:-mx-12 md:px-12">
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary tracking-tighter mb-12">Engineering the Export Pipeline</h2>
          
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">1. Eliminating PDF Catalogs</h3>
              <p className="text-text-body text-lg leading-relaxed mb-4">
                The traditional method of compressing 500-page PDF catalogs and sending them via WhatsApp or email to foreign buyers is highly inefficient. Large PDFs are difficult to navigate on mobile devices, frequently trigger corporate email spam filters, and become instantly obsolete the moment you add a new finish or change a price. We replace this broken system with lightning-fast, Next.js powered digital catalogs. A foreign buyer can instantly filter through 5,000 unique SKUs—sorting precisely by material (brass, aluminum, copper, EPNS), finish (antique, silver-plated, powder-coated), or specific category (planters, cutlery, home decor). This seamless technical experience immediately positions your factory as a highly advanced, reliable partner.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">2. B2B RFQ (Request for Quote) Architecture</h3>
              <p className="text-text-body text-lg leading-relaxed mb-4">
                In export, you rarely sell single items at a fixed price. Buyers negotiate based on Minimum Order Quantities (MOQs), shipping terms (FOB/CIF), and custom finish requirements. Standard eCommerce carts like Shopify fail completely here. We engineer highly customized RFQ architectures. A buyer can click &quot;Add to Quote&quot; on multiple items, specify their required bulk quantities, attach custom CAD files for OEM work, and submit a single, highly structured inquiry directly into your CRM. This drastically reduces the back-and-forth negotiation friction.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">3. Securing Intellectual Property (IP)</h3>
              <p className="text-text-body text-lg leading-relaxed mb-4">
                Design theft is rampant in the Moradabad cluster. Exporters are justifiably terrified of putting their newest, proprietary designs on a public website where competitors can instantly copy them. We solve this through robust <strong>Private Buyer Portals</strong>. We build a public-facing catalog for your standard legacy items (to capture SEO traffic), but your newest, exclusive collections are locked behind secure JWT-authenticated portals. Only international clients that you have explicitly approved and provided login credentials to can view these private collections.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <section className="mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary tracking-tighter mb-12 text-center">B2B Manufacturing Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Dynamic Product Filtering", desc: "Advanced Algolia or Elasticsearch integration allowing buyers to filter 10,000+ items instantly by finish, size, material, or specific collection." },
              { title: "Multi-Currency Displays", desc: "Automatically detect the buyer's IP address and display estimated FOB pricing in USD, EUR, or GBP to reduce conversion friction." },
              { title: "Automated Tear Sheets", desc: "Allow buyers to instantly generate and download beautifully branded PDF tear sheets for individual products directly from the website." },
              { title: "WhatsApp Integration", desc: "Seamlessly connect buyers exploring the website directly to your sales team's WhatsApp Business API for instant international communication." },
              { title: "Factory Tour Media", desc: "Integrate high-resolution, optimized video tours of your casting, polishing, and packaging units to build immediate international trust." },
              { title: "Edge Network Deployment", desc: "Your site is deployed on global CDNs, ensuring your high-res product images load instantly whether the buyer is in Los Angeles or London." }
            ].map((feature, i) => (
              <div key={i} className="bg-surface border border-border-subtle rounded-xl p-6">
                <h3 className="text-xl font-bold text-text-primary mb-3">{feature.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SEO Section */}
        <section className="mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary tracking-tighter mb-8">International SEO for Exporters</h2>
          <div className="prose prose-invert max-w-none text-text-body text-lg leading-relaxed">
            <p>
              Having a beautiful digital catalog is entirely useless if foreign procurement officers cannot find it. While your competitors rely on expensive, manual outreach, we turn your website into an automated lead generation engine through aggressive International SEO.
            </p>
            <p>
              We execute comprehensive technical SEO strategies specifically targeting the US, UK, and European markets. This involves implementing highly technical <strong>Hreflang tags</strong> to ensure Google serves the correct regional version of your site, and utilizing <strong>Organization Schema Markup</strong> to explicitly highlight your ISO certifications, Sedex compliance, and export licenses directly to search engine algorithms.
            </p>
            <p>
              By structuring your site architecture to target high-intent, long-tail commercial queries—such as &quot;wholesale aluminum planters manufacturer India&quot; or &quot;B2B brass home decor supplier&quot;—we ensure your Moradabad factory captures the exact organic traffic that results in massive container orders.
            </p>
          </div>
        </section>

        {/* INR Pricing */}
        <section id="pricing" className="mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary tracking-tighter mb-4">Transparent Pricing for Exporters</h2>
          <p className="text-text-body text-lg mb-10 max-w-2xl">
            One-time build ranges in INR based on catalog size, RFQ workflows, and buyer portal requirements.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-border-subtle rounded-xl p-6 flex flex-col">
              <h3 className="text-xl font-bold text-text-primary mb-2">Export Business &amp; Catalog Site</h3>
              <p className="text-2xl font-bold text-accent mb-4">{SITE.pricing.business.range}</p>
              <p className="text-text-body text-sm leading-relaxed">
                Fast company website and structured product showcase for Moradabad brass and handicraft manufacturers, with RFQ forms and technical SEO setup.
              </p>
            </div>
            <div className="bg-card border border-accent/40 rounded-xl p-6 flex flex-col">
              <h3 className="text-xl font-bold text-text-primary mb-2">B2B / B2C Ecommerce</h3>
              <p className="text-2xl font-bold text-accent mb-4">{SITE.pricing.ecommerce.range}</p>
              <p className="text-text-body text-sm leading-relaxed">
                Searchable multi-category catalog, custom filters, enquiry cart, or online checkout built on Next.js or Shopify for wholesale and retail buyers.
              </p>
            </div>
            <div className="bg-card border border-border-subtle rounded-xl p-6 flex flex-col">
              <h3 className="text-xl font-bold text-text-primary mb-2">Private Buyer Portal / Custom</h3>
              <p className="text-2xl font-bold text-accent mb-4">{SITE.pricing.custom.range}</p>
              <p className="text-text-body text-sm leading-relaxed">
                Login-gated collections to protect new designs, buyer approval workflows, custom tear-sheet generation, and CRM or ERP integrations.
              </p>
            </div>
          </div>
          <p className="text-text-muted text-sm mt-6">
            Recurring costs billed separately: domain {SITE.pricing.domainYearly}, hosting {SITE.pricing.hostingYearly}, optional maintenance {SITE.pricing.maintenanceMonthly}.
          </p>
        </section>

        {/* Quote Form */}
        <section id="quote" className="mb-24 bg-surface/50 border border-border-subtle rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-4">Request an Exporter Website Quote</h2>
              <p className="text-text-body text-lg leading-relaxed mb-6">
                Share your product categories, approximate SKU count, and whether you need a public catalog, RFQ cart, or private buyer portal. We will reply with a realistic scope and timeline.
              </p>
              <div className="space-y-2 text-sm text-text-body">
                <p><strong className="text-text-primary">Location:</strong> {SITE.address.display} ({SITE.address.note})</p>
                <p><strong className="text-text-primary">Hours:</strong> {SITE.hours.display}</p>
                <p>
                  <strong className="text-text-primary">Direct phone:</strong>{" "}
                  <a href={SITE.phoneHref} className="text-accent hover:underline font-medium">{SITE.phoneDisplay}</a>
                </p>
              </div>
            </div>
            <SimpleContactForm />
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-24 border-t border-border-subtle pt-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary tracking-tight mb-8">Export Technical FAQs</h2>
          <div className="space-y-6">
            <div className="bg-card border border-border-subtle p-6 rounded-lg">
              <h3 className="text-xl font-bold text-text-primary mb-3">How can a custom B2B website help a brass exporter in Moradabad?</h3>
              <p className="text-text-body leading-relaxed">A specialized Next.js B2B website acts as your international digital showroom. It allows Moradabad exporters to showcase their metal handicrafts directly to foreign buyers, bypassing traditional middlemen and buying agencies. This direct-to-buyer model significantly increases profit margins and establishes your brand equity globally.</p>
            </div>
            <div className="bg-card border border-border-subtle p-6 rounded-lg">
              <h3 className="text-xl font-bold text-text-primary mb-3">Can you build digital catalogs for thousands of handicraft products?</h3>
              <p className="text-text-body leading-relaxed">Yes. We specialize in building highly searchable, instantly loading digital product catalogs. Even if you have thousands of unique brass, aluminum, and EPNS SKUs, our Headless CMS architecture ensures international buyers can filter by finish, material, or category without experiencing any server lag, a common issue with standard WordPress setups.</p>
            </div>
            <div className="bg-card border border-border-subtle p-6 rounded-lg">
              <h3 className="text-xl font-bold text-text-primary mb-3">Can we hide our new proprietary designs from local competitors?</h3>
              <p className="text-text-body leading-relaxed">Yes. A major concern for Moradabad exporters is design theft. We engineer secure, password-protected &apos;Private Buyer Portals.&apos; Your general catalog remains public for SEO purposes, but your newest, exclusive collections are hidden behind a strict login wall, accessible only to verified international clients that you manually approve.</p>
            </div>
            <div className="bg-card border border-border-subtle p-6 rounded-lg">
              <h3 className="text-xl font-bold text-text-primary mb-3">How do you build trust with buyers who haven&apos;t visited our factory?</h3>
              <p className="text-text-body leading-relaxed">The biggest hurdle in export is trust. We design dedicated &quot;Factory Infrastructure&quot; pages that act as virtual audits. We extensively document your Quality Control (QC) procedures, packaging standards, and compliance certifications (like Sedex or ISO). This transparency bypasses the skepticism associated with overseas sourcing.</p>
            </div>
          </div>
        </section>

      </div>

      <section className="container mx-auto px-6 md:px-12 max-w-6xl mb-24">
        <InternalLinks category="service" currentSlug="website-development-for-brass-industry" />
        
        <div className="mt-16 text-center bg-card border border-border-subtle rounded-[24px] p-12 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">Take Your Factory Global</h2>
          <p className="text-xl text-text-body mb-8 max-w-2xl mx-auto">
            Stop relying on trade fairs and middlemen. Partner with Warsi WebWorks to engineer a premium B2B digital catalog that brings international buyers directly to your Moradabad factory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#quote" className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-8 py-4 rounded-[8px] transition-all duration-300">
              Request an Exporter Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
