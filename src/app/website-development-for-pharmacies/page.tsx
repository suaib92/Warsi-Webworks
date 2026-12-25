import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ExternalLink, FileSpreadsheet, MessageCircle, QrCode } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import InternalLinks from "@/components/seo/InternalLinks";
import SimpleContactForm from "@/components/forms/SimpleContactForm";
import { PHARMACY_RULE } from "@/data/pharmacyRule";
import { SITE } from "@/data/site";

const SLUG = "website-development-for-pharmacies";
const PAGE_URL = `${SITE.url}/${SLUG}`;
const PAGE_TITLE = "Medical Store & Pharmacy Website | Warsi WebWorks";
const PAGE_DESC =
  "Managed medical store website with licence, pharmacist, weekly stock list and counter QR poster. Setup from ₹2,999 for Moradabad and nearby stores.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: ["/og-image.png"],
  },
};

const faqs = [
  {
    q: "Do we get an admin panel to upload Excel/CSV stock files ourselves?",
    a: "No. This package does not include a self-service upload or login portal. Weekly Excel/CSV stock updates are handled by our team — send your spreadsheet or Marg export on WhatsApp or email and we format and publish it by hand.",
  },
  {
    q: "Do standalone retail medical stores need PTR and PTC columns?",
    a: "Press reports disagree on this. Most reports state PTR/PTC applies to hospital pharmacies, while TeamLease RegTech lists it for retail pharmacies as well. Confirm whether PTR and PTC apply to your retail store directly with your district Drug Inspector.",
  },
  {
    q: "What is the difference between this ₹2,999 setup and ₹999–₹1,999/year templates?",
    a: "Lower-priced platforms in UP are usually self-managed DIY templates where you upload details and maintain spreadsheets yourself. Our package gives you done-for-you setup, human formatting of your initial stock sheet, a printable counter QR poster, and direct WhatsApp/phone support for Moradabad and nearby districts.",
  },
  {
    q: "Is the custom domain included in ₹2,999?",
    a: `No. Domain registration is billed separately at actuals (typically ${SITE.pricing.domainYearly}) in your name, and GST applies as applicable.`,
  },
  {
    q: "Does this package cover online medicine ordering or checkout?",
    a: "No. Press reports describe a public disclosure website (licence, pharmacist, weekly stock, and QR code), not an e-commerce checkout platform.",
  },
  {
    q: "Does having this website guarantee compliance?",
    a: "No. Warsi WebWorks is a private software company, not affiliated with UP FSDA. We structure your site around published press reports, and you should confirm final requirements with your district Drug Inspector.",
  },
];

export default function PharmacyWebsiteDevelopmentPage() {
  const rx = SITE.pricing.pharmacy;
  const whatsappHref = `${SITE.whatsappUrl}?text=${encodeURIComponent(
    "Hi, I need a managed medical store website (licence, pharmacist, stock list & counter QR)."
  )}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: rx.label,
      serviceType: "Medical Store Website Development",
      provider: { "@id": SITE.orgId },
      areaServed: [
        { "@type": "City", name: "Moradabad" },
        { "@type": "AdministrativeArea", name: "Uttar Pradesh" },
      ],
      description: PAGE_DESC,
      offers: {
        "@type": "Offer",
        price: String(rx.setup),
        priceCurrency: SITE.pricing.currency,
        url: PAGE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ];

  return (
    <main className="pt-32 pb-20 bg-base min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <Breadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: "Medical Store Website", url: `/${SLUG}` },
          ]}
        />

        {/* Hero + 40-60 word direct answer */}
        <header className="max-w-4xl mb-12 mt-6">
          <p className="text-text-muted font-semibold tracking-[0.08em] uppercase text-[11px] mb-4">
            Managed Retail Chemist Setup • Last checked: {PHARMACY_RULE.lastChecked}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary tracking-tighter mb-6 leading-tight">
            Medical Store &amp; Pharmacy Website Setup
          </h1>
          <p className="text-lg md:text-xl text-text-body leading-relaxed mb-8">
            We build and maintain clean public websites for retail medical stores showing your drug licence, registered pharmacist photo and registration number, weekly stock list, and a printable counter QR poster. Year 1 setup starts at {rx.from} in {rx.delivery}, with hands-on WhatsApp support and manual weekly updates by our team.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-7 py-3.5 rounded-[8px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp for Setup
            </a>
            <a
              href="#quote"
              className="inline-flex items-center justify-center bg-surface border border-border-subtle hover:border-accent text-text-primary font-bold px-7 py-3.5 rounded-[8px] transition-colors"
            >
              Send Enquiry Form
            </a>
          </div>
        </header>

        {/* Disclaimer */}
        <div className="bg-surface border border-border-subtle border-l-4 border-l-accent rounded-r-[12px] p-5 mb-16 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-text-body leading-relaxed">
            <p className="font-semibold text-text-primary mb-1">Important note (based on press reports)</p>
            <p>{PHARMACY_RULE.disclaimer}</p>
            <p className="mt-2 text-text-muted">{PHARMACY_RULE.circularNote}</p>
          </div>
        </div>

        {/* 2. Requirements Table */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-4">
            What Press Reports Say Must Be Displayed
          </h2>
          <p className="text-text-body mb-6 leading-relaxed">
            According to press reports, medical stores and hospital pharmacies have distinct disclosure expectations. Confirm the final checklist with your district Drug Inspector before launch.
          </p>
          <div className="overflow-x-auto bg-card border border-border-subtle rounded-[12px]">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border-subtle bg-surface">
                  <th className="p-4 text-sm font-bold text-text-primary">Disclosure item</th>
                  <th className="p-4 text-sm font-bold text-text-primary">Retail medical store</th>
                  <th className="p-4 text-sm font-bold text-text-primary">Hospital pharmacy</th>
                </tr>
              </thead>
              <tbody>
                {PHARMACY_RULE.requirements.map((row) => (
                  <tr key={row.item} className="border-b border-border-subtle last:border-b-0 align-top">
                    <td className="p-4 text-sm text-text-body leading-relaxed">
                      <span className="font-medium text-text-primary block">{row.item}</span>
                      {row.note && <span className="text-xs text-text-muted mt-1 block">{row.note}</span>}
                    </td>
                    <td className="p-4 text-sm font-medium text-text-primary">{row.medicalStore}</td>
                    <td className="p-4 text-sm text-text-body">{row.hospitalPharmacy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. What is included */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-4">
            What Is Included (Managed vs. DIY Templates)
          </h2>
          <p className="text-text-body mb-6 leading-relaxed">
            Instead of handing you an empty DIY template to figure out on your own, our team builds the page, formats your first spreadsheet, and gives you a print-ready QR poster for your counter.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {[
              { title: "Done-for-you setup", desc: "Complete public website showing your store name, contact info, licence number, holder name, and premises address." },
              { title: "Pharmacist profile", desc: "Clean display of registered pharmacist name, UPSPC registration number, and current photo." },
              { title: "Initial stock import", desc: "We manually format and publish your initial Excel/CSV or Marg export with a last-updated date." },
              { title: "Printable counter QR standee", desc: "A4 print-ready QR poster opening your live HTTPS medical store website directly." },
              { title: "Responsive mobile layout", desc: "Readable on basic smartphones over 4G without heavy downloads or popups." },
              { title: "Optional weekly updates", desc: "Skip learning dashboards — send updated stock sheets to our team whenever stock changes." },
            ].map((item) => (
              <div key={item.title} className="bg-card border border-border-subtle rounded-[12px] p-5">
                <CheckCircle2 className="w-5 h-5 text-accent mb-3" aria-hidden="true" />
                <h3 className="text-base font-bold text-text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-text-body leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-surface border border-border-subtle rounded-[12px] p-5 flex items-start gap-3">
            <FileSpreadsheet className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-text-body leading-relaxed">
              <strong className="text-text-primary">Manual update workflow:</strong> Weekly Excel/CSV stock updates are handled by our team — send your spreadsheet or Marg export on WhatsApp/email and we format and publish it by hand. No self-service upload or login portal is included.
            </p>
          </div>
        </section>

        {/* 4. Transparent INR Pricing */}
        <section id="pricing" className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-4">
            Transparent INR Pricing
          </h2>
          <p className="text-text-body mb-8 leading-relaxed">
            Built for standalone chemists and retail medical stores. Typical delivery is {rx.delivery} after we receive your documents and initial stock sheet.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-card border border-accent/40 rounded-[12px] p-6">
              <h3 className="text-lg font-bold text-text-primary mb-2">Year 1 Setup</h3>
              <p className="text-3xl font-bold text-accent mb-3">{rx.setupDisplay}</p>
              <p className="text-sm text-text-body leading-relaxed">
                Managed setup with licence &amp; pharmacist details, initial manual stock import, mobile layout, and printable counter QR poster.
              </p>
            </div>
            <div className="bg-card border border-border-subtle rounded-[12px] p-6">
              <h3 className="text-lg font-bold text-text-primary mb-2">Annual Renewal</h3>
              <p className="text-3xl font-bold text-accent mb-3">{rx.renewalDisplay}</p>
              <p className="text-sm text-text-body leading-relaxed">
                Keeps your medical store website hosted, online over HTTPS, and accessible to customers and inspectors.
              </p>
            </div>
            <div className="bg-card border border-border-subtle rounded-[12px] p-6">
              <h3 className="text-lg font-bold text-text-primary mb-2">Weekly Stock Updates</h3>
              <p className="text-3xl font-bold text-accent mb-3">{rx.weeklyUpdateAddon}</p>
              <p className="text-sm text-text-body leading-relaxed">
                Optional add-on: send your updated Excel/CSV or Marg export on WhatsApp/email and our team publishes it each week.
              </p>
            </div>
          </div>
          <p className="text-sm text-text-muted leading-relaxed">
            Custom domain billed separately at actuals ({SITE.pricing.domainYearly}) in your name. GST applies as applicable. Market context: budget self-managed platforms start around ₹999–₹1,999/year; this package is hands-on setup and human support for Moradabad &amp; nearby.
          </p>
        </section>

        {/* 5. Steps + 6. Documents needed */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card border border-border-subtle rounded-[12px] p-6 md:p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-6">How It Works</h2>
            <ol className="space-y-4 text-sm text-text-body leading-relaxed">
              {[
                { step: "1", title: "Send docs & sheet", desc: "Share your licence, pharmacist details, and stock Excel/CSV or Marg export on WhatsApp or email." },
                { step: "2", title: "Confirm layout & domain", desc: "Check store details, pharmacist spelling, and approve your domain name." },
                { step: "3", title: "Launch & print counter QR", desc: "Site goes live under HTTPS and you receive your printable A4 counter QR poster." },
                { step: "4", title: "Optional weekly updates", desc: "Send revised stock sheets via WhatsApp/email and we update your site by hand." },
              ].map((s) => (
                <li key={s.step} className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {s.step}
                  </span>
                  <div>
                    <strong className="text-text-primary block">{s.title}</strong>
                    <span>{s.desc}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-card border border-border-subtle rounded-[12px] p-6 md:p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Documents Needed</h2>
            <ul className="space-y-3 text-sm text-text-body leading-relaxed">
              {[
                "Form 20 / Form 21 Drug Licence copy (or licence number)",
                "Licence holder name and exact shop/premises address",
                "Registered pharmacist name, UPSPC registration number, and photo",
                "Current stock list Excel/CSV or Marg export",
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-muted mt-5">
              Running a hospital-attached pharmacy that requires PTR/PTC tables? See our{" "}
              <Link href="/hospital-pharmacy-website" className="text-accent hover:underline font-medium">
                hospital pharmacy website package ({SITE.pricing.hospitalPharmacy.from})
              </Link>
              .
            </p>
          </div>
        </section>

        {/* 7. Moradabad-area section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-4">
            Local Support for Moradabad, Amroha, Rampur &amp; Sambhal
          </h2>
          <p className="text-text-body leading-relaxed mb-6">
            Based in {SITE.address.display} ({SITE.address.note}), we help medical stores across Moradabad, Amroha, Rampur, and Sambhal over WhatsApp, phone, and email during {SITE.hours.display}. Recent press reports describe inspections already active in nearby districts:
          </p>
          <div className="space-y-4">
            {PHARMACY_RULE.enforcementReports.map((report) => (
              <div key={report.sourceUrl} className="bg-card border border-border-subtle rounded-[12px] p-5">
                <p className="text-xs text-text-muted mb-1.5">
                  <span className="font-semibold text-accent">{report.date}</span> • {report.area}
                </p>
                <p className="text-sm text-text-body leading-relaxed mb-2">{report.summary}</p>
                <a
                  href={report.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  Source: {report.sourceName}
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 8. FAQs */}
        <section className="mb-16 border-t border-border-subtle pt-12">
          <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-card border border-border-subtle rounded-[12px] p-6">
                <h3 className="text-lg font-bold text-text-primary mb-2">{faq.q}</h3>
                <p className="text-sm md:text-base text-text-body leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. WhatsApp + SimpleContactForm */}
        <section id="quote" className="mb-16 bg-surface/60 border border-border-subtle rounded-2xl p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-4">
                Start Your Medical Store Website
              </h2>
              <p className="text-text-body leading-relaxed mb-6">
                Send your medical store name, town, and whether you want optional weekly updates. We will reply with next steps and help format your first sheet.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-6 py-3 rounded-[8px] transition-colors mb-6"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Message on WhatsApp
              </a>
              <div className="space-y-2 text-sm text-text-body">
                <p><strong className="text-text-primary">Location:</strong> {SITE.address.display} ({SITE.address.note})</p>
                <p><strong className="text-text-primary">Hours:</strong> {SITE.hours.display}</p>
                <p>
                  <strong className="text-text-primary">Phone:</strong>{" "}
                  <a href={SITE.phoneHref} className="text-accent hover:underline font-medium">{SITE.phoneDisplay}</a>
                </p>
              </div>
            </div>
            <SimpleContactForm source="pharmacy-website" />
          </div>
        </section>

        {/* 10. Cross-links & Sources */}
        <section className="mb-12 bg-card border border-border-subtle rounded-[12px] p-6">
          <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-accent" aria-hidden="true" />
            Related Pharmacy Guides &amp; Tools
          </h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium">
            <Link href="/hospital-pharmacy-website" className="text-accent hover:underline">
              Hospital Pharmacy Website Package ({SITE.pricing.hospitalPharmacy.from})
            </Link>
            <Link href="/blog/up-fsda-pharmacy-website-rule-2026" className="text-accent hover:underline">
              UP FSDA Pharmacy Website Rule (English)
            </Link>
            <Link href="/up-fsda-medical-store-website-hindi" className="text-accent hover:underline">
              UP FSDA Hindi Guide
            </Link>
            <Link href="/tools/pharmacy-qr-poster" className="text-accent hover:underline">
              Free A4 Counter QR Poster Tool
            </Link>
            <Link href="/blog/ptr-ptc-mrp-hospital-medicine-price" className="text-accent hover:underline">
              PTR, PTC &amp; MRP Explained
            </Link>
            <Link href="/website-development-for-telemedicine" className="text-accent hover:underline">
              Telemedicine Platform Development
            </Link>
          </div>
        </section>

        <section className="border-t border-border-subtle pt-8 mb-8">
          <h2 className="text-lg font-bold text-text-primary mb-2">Press Report Sources</h2>
          <p className="text-xs text-text-muted mb-4">Last checked: {PHARMACY_RULE.lastChecked}</p>
          <ul className="space-y-2 text-sm text-text-body">
            {PHARMACY_RULE.sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent hover:text-accent-hover inline-flex items-center gap-1"
                >
                  {src.name} ({src.date})
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>{" "}
                <span className="text-text-muted">— {src.note}</span>
              </li>
            ))}
          </ul>
        </section>

        <InternalLinks category="industry" currentSlug={SLUG} />
      </div>
    </main>
  );
}
