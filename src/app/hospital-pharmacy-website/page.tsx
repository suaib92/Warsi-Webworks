import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ExternalLink, FileSpreadsheet, MessageCircle, QrCode } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import InternalLinks from "@/components/seo/InternalLinks";
import SimpleContactForm from "@/components/forms/SimpleContactForm";
import { PHARMACY_RULE } from "@/data/pharmacyRule";
import { SITE } from "@/data/site";

const SLUG = "hospital-pharmacy-website";
const PAGE_URL = `${SITE.url}/${SLUG}`;
const PAGE_TITLE = "Hospital Pharmacy Website (PTR/PTC) | Warsi WebWorks";
const PAGE_DESC =
  "Managed hospital pharmacy website with drug licence, pharmacist, weekly stock, PTR/PTC list and counter QR poster. Setup from ₹7,999 in Moradabad.";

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
    q: "Can our hospital staff upload Excel or CSV files through a login dashboard?",
    a: "No. This package does not include a self-service upload or login portal. Weekly Excel/CSV stock and PTR/PTC updates are handled by our team — send your spreadsheet or Marg export on WhatsApp or email and we format and publish it by hand.",
  },
  {
    q: "Does this website guarantee regulatory clearance?",
    a: "No. Warsi WebWorks is a private software company, not affiliated with UP FSDA. We build websites structured around what press reports describe, and you should always confirm exact local requirements with your district Drug Inspector.",
  },
  {
    q: "What columns should we send for the hospital medicine price list?",
    a: "According to press reports, hospital pharmacies disclose manufacturer, brand name, generic name, purchase price (PTR), and patient selling price (PTC), along with a weekly stock list and last-updated date. Confirm the final column format with your Drug Inspector.",
  },
  {
    q: "Is a custom domain included in the ₹7,999 setup fee?",
    a: `No. Your custom domain is billed separately at actuals (typically ${SITE.pricing.domainYearly}) in your own name, and GST applies as applicable.`,
  },
  {
    q: "How long does launch take once we send documents?",
    a: `Typical delivery is ${SITE.pricing.hospitalPharmacy.delivery} after we receive your licence details, registered pharmacist photo, and initial medicine spreadsheet.`,
  },
  {
    q: "Is telemedicine included in this hospital pharmacy package?",
    a: "No. Online doctor consultation (telemedicine) is a separate service governed by the 2020 MoHFW Telemedicine Practice Guidelines, not the reported UP FSDA pharmacy website directive.",
  },
];

export default function HospitalPharmacyWebsitePage() {
  const hp = SITE.pricing.hospitalPharmacy;
  const whatsappHref = `${SITE.whatsappUrl}?text=${encodeURIComponent(
    "Hi, I need a managed hospital pharmacy website (PTR/PTC, stock list & counter QR)."
  )}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: hp.label,
      serviceType: "Hospital Pharmacy Website Development",
      provider: { "@id": SITE.orgId },
      areaServed: [
        { "@type": "City", name: "Moradabad" },
        { "@type": "AdministrativeArea", name: "Uttar Pradesh" },
      ],
      description: PAGE_DESC,
      offers: {
        "@type": "Offer",
        price: String(hp.setup),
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
            { name: "Hospital Pharmacy Website", url: `/${SLUG}` },
          ]}
        />

        {/* Hero + 40-60 word direct answer */}
        <header className="max-w-4xl mb-12 mt-6">
          <p className="text-text-muted font-semibold tracking-[0.08em] uppercase text-[11px] mb-4">
            Managed Pharmacy Setup • Last checked: {PHARMACY_RULE.lastChecked}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary tracking-tighter mb-6 leading-tight">
            Hospital Pharmacy Website with PTR/PTC Disclosure
          </h1>
          <p className="text-lg md:text-xl text-text-body leading-relaxed mb-8">
            We build and maintain public hospital pharmacy websites displaying your drug licence, registered pharmacist profile, weekly medicine stock, manufacturer, brand, generic name, PTR and PTC tables, plus a printable counter QR poster. Setup starts at {hp.from} in {hp.delivery}. Weekly Excel/CSV stock updates are handled by our team — no DIY dashboard required.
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
            According to press reports, hospitals and retail medical stores face the following public website disclosure items. Always confirm the exact scope and format with your district Drug Inspector.
          </p>
          <div className="overflow-x-auto bg-card border border-border-subtle rounded-[12px]">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border-subtle bg-surface">
                  <th className="p-4 text-sm font-bold text-text-primary">Disclosure item</th>
                  <th className="p-4 text-sm font-bold text-text-primary">Hospital pharmacy</th>
                  <th className="p-4 text-sm font-bold text-text-primary">Retail medical store</th>
                </tr>
              </thead>
              <tbody>
                {PHARMACY_RULE.requirements.map((row) => (
                  <tr key={row.item} className="border-b border-border-subtle last:border-b-0 align-top">
                    <td className="p-4 text-sm text-text-body leading-relaxed">
                      <span className="font-medium text-text-primary block">{row.item}</span>
                      {row.note && <span className="text-xs text-text-muted mt-1 block">{row.note}</span>}
                    </td>
                    <td className="p-4 text-sm font-medium text-text-primary">{row.hospitalPharmacy}</td>
                    <td className="p-4 text-sm text-text-body">{row.medicalStore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. What is included */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-4">
            What Is Included (Done-for-You Setup)
          </h2>
          <p className="text-text-body mb-6 leading-relaxed">
            Unlike self-managed SaaS templates where hospital staff must learn an admin panel and format spreadsheets alone, this package is set up and maintained manually by our team.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {[
              { title: "Drug licence & premises page", desc: "Clean public display of your licence number, licence holder, and hospital pharmacy address." },
              { title: "Pharmacist profile", desc: "Dedicated block for registered pharmacist name, UPSPC registration number, and photo." },
              { title: "PTR / PTC & stock table", desc: "Initial manual import of your Excel/CSV or Marg export with manufacturer, brand, generic, PTR, PTC, and last-updated date." },
              { title: "Mobile-first layout", desc: "Fast, readable pages on phones so patients and inspectors scanning at the counter can check prices cleanly." },
              { title: "Printable counter QR standee", desc: "Print-ready A4 QR code poster pointing straight to your live HTTPS pharmacy URL." },
              { title: "Optional weekly updates", desc: "Managed updates handled manually by our team whenever you send a fresh spreadsheet." },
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
              <strong className="text-text-primary">Manual update workflow:</strong> Weekly Excel/CSV stock updates are handled by our team — send your spreadsheet or Marg export on WhatsApp/email and we format and publish it by hand. We do not offer a self-service upload or login portal in this package.
            </p>
          </div>
        </section>

        {/* 4. Transparent INR Pricing */}
        <section id="pricing" className="mb-16">
          <h2 className="text-3xl font-bold text-text-primary tracking-tight mb-4">
            Transparent INR Pricing
          </h2>
          <p className="text-text-body mb-8 leading-relaxed">
            Clear pricing with no hidden setup charges. Delivery takes {hp.delivery} after documents and your initial spreadsheet are received.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-card border border-border-subtle rounded-[12px] p-6">
              <h3 className="text-lg font-bold text-text-primary mb-2">Year 1 Setup</h3>
              <p className="text-3xl font-bold text-accent mb-3">{hp.setupDisplay}</p>
              <p className="text-sm text-text-body leading-relaxed">
                Complete done-for-you website, licence &amp; pharmacist details, initial manual PTR/PTC spreadsheet import, and counter QR poster.
              </p>
            </div>
            <div className="bg-card border border-accent/40 rounded-[12px] p-6">
              <h3 className="text-lg font-bold text-text-primary mb-2">Year 1 All-In Bundle</h3>
              <p className="text-3xl font-bold text-accent mb-3">{hp.yearOneBundle}</p>
              <p className="text-sm text-text-body leading-relaxed">
                Includes Year 1 setup plus 12 months of managed weekly PTR/PTC &amp; stock updates handled by our team via WhatsApp/email.
              </p>
            </div>
            <div className="bg-card border border-border-subtle rounded-[12px] p-6">
              <h3 className="text-lg font-bold text-text-primary mb-2">Renewal &amp; Updates</h3>
              <p className="text-xl font-bold text-text-primary mb-1">{hp.renewalDisplay} <span className="text-sm font-normal text-text-muted">renewal</span></p>
              <p className="text-xl font-bold text-text-primary mb-3">{hp.weeklyUpdateAddon} <span className="text-sm font-normal text-text-muted">weekly updates</span></p>
              <p className="text-sm text-text-body leading-relaxed">
                Add weekly updates only if you need our team to publish revised spreadsheets every week.
              </p>
            </div>
          </div>
          <p className="text-sm text-text-muted leading-relaxed">
            Custom domain billed separately at actuals ({SITE.pricing.domainYearly}) in your own name. GST applies as applicable. Market context: budget self-managed SaaS templates in UP run roughly ₹999–₹3,999/year (DIY), while custom agency builds often quote ₹15,000–₹40,000+.
          </p>
        </section>

        {/* 5. Steps + 6. Documents needed */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card border border-border-subtle rounded-[12px] p-6 md:p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-6">How It Works</h2>
            <ol className="space-y-4 text-sm text-text-body leading-relaxed">
              {[
                { step: "1", title: "Send docs & sheet", desc: "Share your licence, pharmacist details, and current Excel/CSV or Marg export on WhatsApp or email." },
                { step: "2", title: "Confirm layout & domain", desc: "Review the preview, verify spelling of licence details, and connect your domain." },
                { step: "3", title: "Launch & print counter QR", desc: "We publish the site under HTTPS and send your printable A4 counter QR poster." },
                { step: "4", title: "Optional weekly updates", desc: "Send revised stock and PTR/PTC sheets on WhatsApp/email and our team updates them by hand." },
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
                "Licence holder name and exact premises address",
                "Registered pharmacist name, UPSPC registration number, and photo",
                "Current medicine stock Excel/CSV or Marg export",
                "PTR, MRP, and PTC columns (plus manufacturer, brand, and generic name)",
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-muted mt-5">
              For standalone retail medical stores, see our{" "}
              <Link href="/website-development-for-pharmacies" className="text-accent hover:underline font-medium">
                retail medical store website package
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
            Based in {SITE.address.display} ({SITE.address.note}), we support hospital pharmacies across Moradabad, Amroha, Rampur, and Sambhal with human setup over WhatsApp, phone, and email during {SITE.hours.display}. Recent press reports highlight inspections already taking place nearby:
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
                Start Your Hospital Pharmacy Website
              </h2>
              <p className="text-text-body leading-relaxed mb-6">
                Share your hospital name, city, and approximate medicine row count. Our team will reply with exact timeline details and help format your first sheet.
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
            <SimpleContactForm source="hospital-pharmacy-website" />
          </div>
        </section>

        {/* 10. Cross-links & Sources */}
        <section className="mb-12 bg-card border border-border-subtle rounded-[12px] p-6">
          <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-accent" aria-hidden="true" />
            Related Pharmacy Guides &amp; Tools
          </h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium">
            <Link href="/website-development-for-pharmacies" className="text-accent hover:underline">
              Medical Store Website Package ({SITE.pricing.pharmacy.from})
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
