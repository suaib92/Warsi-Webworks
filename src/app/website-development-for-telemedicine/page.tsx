import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ExternalLink, FileCheck2, MessageCircle } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import InternalLinks from "@/components/seo/InternalLinks";
import SimpleContactForm from "@/components/forms/SimpleContactForm";
import { SITE } from "@/data/site";

const PAGE_URL = `${SITE.url}/website-development-for-telemedicine`;
const PAGE_TITLE = "Telemedicine Website Development | Warsi WebWorks";
const PAGE_DESC =
  "Custom telemedicine websites for clinics and hospitals aligned with India's 2020 guidelines: RMP verification, video SDK, UPI receipts and INR pricing.";
const GUIDELINES_PDF_URL = "https://covid19dashboard.mohfw.gov.in/pdf/Telemedicine.pdf";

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
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE.url}/og-image.png`,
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
    images: [`${SITE.url}/og-image.png`],
  },
};

const guidelineRows = [
  {
    requirement: "RMP verification & credential display",
    detail:
      "Each consulting doctor must be a Registered Medical Practitioner (RMP) verified against NMC or State Medical Council records, with name, registration number, and qualifications displayed before consultation.",
  },
  {
    requirement: "Human-RMP-only diagnosis & prescribing",
    detail:
      "Under the 2020 guidelines, AI or ML tools alone are prohibited from counseling patients or prescribing medicines. Clinical decisions and prescriptions must come from a human RMP.",
  },
  {
    requirement: "Fee parity & signed invoice / receipt",
    detail:
      "Consultation fees should be displayed transparently ahead of booking, with an invoice or receipt issued carrying the RMP's details for each paid teleconsultation.",
  },
  {
    requirement: "Grievance redressal & platform accountability",
    detail:
      "Platforms should provide a clear complaint and escalation mechanism. Non-compliance with published rules can lead to regulatory complaints or blacklisting of the platform.",
  },
  {
    requirement: "Government platform registration fee",
    detail:
      "No government monetary registration fee for telemedicine platforms is specified in the 2020 Telemedicine Practice Guidelines.",
  },
];

const includedItems = [
  "Online appointment slot booking with doctor availability schedules",
  "UPI, card, and net-banking payment integration with automated receipt generation",
  "Video consultation SDK integration (Agora, 100ms, or WebRTC — usage billed directly by provider)",
  "Doctor onboarding and NMC / State Medical Council registration display workflow",
  "Explicit patient consent capture prior to starting a teleconsultation",
  "Structured digital prescription layout ready for RMP sign-off",
  "Clinic or hospital admin panel for bookings, staff roles, and consultation logs",
  "Role-based access controls and data-privacy architecture scoped for DPDP Act review",
];

const steps = [
  {
    title: "1. Scope & Guideline Review",
    desc: "We map your specialties, consultation workflow, consent steps, fee schedule, and receipt format against the 2020 guidelines before development begins.",
  },
  {
    title: "2. UX, RMP Flow & Privacy Design",
    desc: "We design patient booking screens, doctor credential cards, consent prompts, and prescription templates, highlighting data-handling decisions for your legal counsel.",
  },
  {
    title: "3. Development & SDK Integration",
    desc: "We build the frontend, backend APIs, admin panel, payment gateway, and video consultation SDK, then test mobile connections, receipts, and role permissions.",
  },
  {
    title: "4. Launch & Team Handover",
    desc: "We deploy to your cloud infrastructure, walk your doctors and front-desk team through daily operations, and hand over documentation for ongoing maintenance.",
  },
];

const documentsNeeded = [
  "Clinic or hospital registration details and official billing address",
  "Consulting doctors' NMC or State Medical Council registration numbers, qualifications, and photos",
  "Consultation fee schedule and refund / rescheduling policy",
  "Grievance redressal officer name, email, and response contact details",
  "Payment gateway KYC documents (merchant account remains directly in your entity's name)",
];

const faqs = [
  {
    q: "Is a telemedicine website part of the UP FSDA pharmacy website rule?",
    a: "No. They are completely separate. According to press reports, the UP FSDA pharmacy rule covers public websites, licence details, stock lists, QR codes, and hospital medicine prices (PTR/PTC). Telemedicine consultations are governed separately by India's 2020 Telemedicine Practice Guidelines.",
  },
  {
    q: "Can we add an AI chatbot that diagnoses patients or generates prescriptions?",
    a: "No. Under the 2020 Telemedicine Practice Guidelines, AI or ML tools alone are prohibited from counseling patients or prescribing medicines. Software may assist with scheduling, intake, and routing, while diagnosis and prescribing remain strictly with a verified human RMP.",
  },
  {
    q: "What recurring third-party costs apply after launch?",
    a: "Video consultation SDK minutes (such as Agora or 100ms), SMS/WhatsApp notification APIs, payment gateway transaction fees, domain renewal, and cloud hosting are billed directly by those third-party providers based on your usage.",
  },
  {
    q: "Does building this platform replace legal review?",
    a: "No. Warsi WebWorks is a private software studio, not a law firm. This summary reflects the published 25 March 2020 guidelines. You should have qualified legal counsel confirm current NMC/MoHFW updates, state clinical rules, and DPDP Act obligations before going live.",
  },
];

export default function TelemedicineWebsitePage() {
  const whatsappHref = `${SITE.whatsappUrl}?text=${encodeURIComponent(
    "Hello Warsi WebWorks, I would like to discuss a telemedicine website platform for our clinic/hospital."
  )}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      "name": "Telemedicine Website Development",
      "serviceType": "Telemedicine Platform Development",
      "provider": { "@id": SITE.orgId },
      "areaServed": {
        "@type": "Country",
        "name": "India",
      },
      "description": PAGE_DESC,
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "INR",
        "lowPrice": "150000",
        "highPrice": "600000",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a,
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
            { name: "Services", url: "/services" },
            { name: "Telemedicine Website Development", url: "/website-development-for-telemedicine" },
          ]}
        />

        {/* Hero & 40-60 word direct answer */}
        <p className="text-text-muted font-semibold tracking-[0.08em] uppercase text-[11px] mb-4">
          Healthcare Software
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-text-primary tracking-tighter mb-6 leading-tight">
          Telemedicine Website Development for Clinics &amp; Hospitals
        </h1>
        <p className="text-lg md:text-xl text-text-body leading-relaxed max-w-3xl mb-8">
          We build custom telemedicine websites for Indian clinics and hospitals using the published 2020
          Telemedicine Practice Guidelines (MoHFW / BoG-MCI) as a technical baseline—combining doctor
          verification displays, patient consent, video consultation SDKs, UPI receipts, and digital
          prescriptions. This service is separate from the reported UP FSDA pharmacy website rule.
        </p>

        <div className="flex flex-wrap gap-4 mb-10">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-7 py-3.5 rounded-[8px] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Discuss on WhatsApp
          </a>
          <a
            href="#quote"
            className="inline-flex items-center justify-center gap-2 bg-surface border border-border-subtle hover:border-accent text-text-primary font-bold px-7 py-3.5 rounded-[8px] transition-colors"
          >
            Request a Quote
          </a>
        </div>

        {/* Legal / Guideline Disclaimer */}
        <div className="bg-surface border border-border-subtle border-l-4 border-l-accent rounded-r-[12px] p-5 mb-14 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-text-body leading-relaxed">
            <p className="font-semibold text-text-primary mb-1">
              Based on the published 25 March 2020 Guidelines (Not Legal Advice)
            </p>
            <p>
              This summary references the{" "}
              <a
                href={GUIDELINES_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent hover:underline inline-flex items-center gap-1"
              >
                Telemedicine Practice Guidelines 2020 (MoHFW / BoG-MCI PDF)
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              . {SITE.name} is a private software studio and does not provide legal advice. Confirm current
              NMC/MoHFW updates and DPDP Act compliance requirements with qualified legal counsel. Note:
              telemedicine is separate from the reported{" "}
              <Link href="/blog/up-fsda-pharmacy-website-rule-2026" className="text-accent hover:underline">
                UP FSDA pharmacy website rule
              </Link>
              .
            </p>
          </div>
        </div>

        {/* 2020 Guidelines Checklist Table */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary tracking-tight mb-4">
            2020 Guidelines Checklist for Platforms
          </h2>
          <p className="text-text-body mb-6 leading-relaxed max-w-3xl">
            Key technical and operational items summarized from the 25 March 2020 guideline document so
            your team and legal counsel can review them before launch.
          </p>
          <div className="overflow-x-auto bg-card border border-border-subtle rounded-[12px]">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-border-subtle bg-surface">
                  <th className="p-4 text-sm font-bold text-text-primary w-1/3">Guideline Area</th>
                  <th className="p-4 text-sm font-bold text-text-primary">What It Covers (2020 PDF Summary)</th>
                </tr>
              </thead>
              <tbody>
                {guidelineRows.map((row) => (
                  <tr key={row.requirement} className="border-b border-border-subtle last:border-b-0 align-top">
                    <td className="p-4 text-sm font-semibold text-text-primary">{row.requirement}</td>
                    <td className="p-4 text-sm text-text-body leading-relaxed">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* What Is Included */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary tracking-tight mb-6">
            What Is Included
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {includedItems.map((item) => (
              <div key={item} className="flex items-start gap-3 bg-card border border-border-subtle rounded-[10px] p-4">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-text-body leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* INR Pricing */}
        <section id="pricing" className="mb-16 border-t border-border-subtle pt-14">
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary tracking-tight mb-4">
            Transparent INR Pricing
          </h2>
          <p className="text-text-body mb-8 max-w-3xl leading-relaxed">
            Every platform is scoped and quoted in Indian Rupees based on number of specialties, integrations,
            and privacy requirements.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-card border border-border-subtle rounded-[12px] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                Single Clinic / Independent Doctor
              </p>
              <p className="text-3xl font-bold text-text-primary mb-2">
                {SITE.pricing.telemedicine.singleClinic}
              </p>
              <p className="text-sm text-text-body leading-relaxed">
                Doctor profile &amp; registration display, booking slots, patient consent, video SDK
                integration, UPI/card payment receipts, digital prescription layout, and basic admin panel.
              </p>
            </div>
            <div className="bg-card border border-border-subtle rounded-[12px] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                Multi-Doctor Hospital / Chain
              </p>
              <p className="text-3xl font-bold text-text-primary mb-2">
                {SITE.pricing.telemedicine.multiDoctor}
              </p>
              <p className="text-sm text-text-body leading-relaxed">
                Multi-department scheduling, RMP onboarding &amp; role-based permissions, grievance workflow,
                reporting dashboards, and custom workflow integrations.
              </p>
            </div>
          </div>
          <p className="text-sm text-text-muted leading-relaxed">
            Market context: full multi-specialty marketplaces or ABDM/ABHA-integrated platforms in India often
            run ₹15L–₹35L+. Video/SMS APIs, payment gateway fees, domain ({SITE.pricing.domainYearly}), and
            cloud hosting are recurring third-party vendor costs billed directly to your account. DPDP
            data-privacy engineering is scoped upfront with your requirements. GST as applicable.
          </p>
        </section>

        {/* Steps */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary tracking-tight mb-6">
            How We Build It
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.map((s) => (
              <div key={s.title} className="bg-card border border-border-subtle rounded-[12px] p-6">
                <h3 className="text-lg font-bold text-text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-text-body leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Documents Needed */}
        <section className="mb-16 bg-surface border border-border-subtle rounded-[12px] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Documents Needed to Start</h2>
          <ul className="space-y-3">
            {documentsNeeded.map((doc) => (
              <li key={doc} className="flex items-start gap-3 text-sm text-text-body leading-relaxed">
                <FileCheck2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                {doc}
              </li>
            ))}
          </ul>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary tracking-tight mb-6">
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

        {/* Enquiry Form & Cross-links */}
        <section id="quote" className="mb-16 scroll-mt-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start bg-card border border-border-subtle rounded-[16px] p-6 md:p-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
                Request a Telemedicine Platform Quote
              </h2>
              <p className="text-text-body leading-relaxed mb-6">
                Share the number of doctors, specialties, and preferred video/payment setup. We respond
                during {SITE.hours.display} from {SITE.address.display} ({SITE.address.note}).
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-6 py-3 rounded-[8px] transition-colors mb-6"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Message on WhatsApp
              </a>
              <div className="text-sm text-text-muted space-y-2 border-t border-border-subtle pt-5">
                <p className="font-semibold text-text-primary">Related Healthcare Pages</p>
                <ul className="space-y-1.5">
                  <li>
                    <Link href="/website-development-for-doctors" className="text-accent hover:underline">
                      Website Development for Doctors &amp; Clinics
                    </Link>
                  </li>
                  <li>
                    <Link href="/hospital-pharmacy-website" className="text-accent hover:underline">
                      Hospital Pharmacy Website (PTR/PTC)
                    </Link>
                  </li>
                  <li>
                    <Link href="/website-development-for-pharmacies" className="text-accent hover:underline">
                      Medical Store Website (UP FSDA Rule)
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog/up-fsda-pharmacy-website-rule-2026" className="text-accent hover:underline">
                      UP FSDA Pharmacy Website Rule Guide
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <SimpleContactForm source="telemedicine-website" />
          </div>
        </section>

        <InternalLinks category="industry" currentSlug="website-development-for-telemedicine" />
      </div>
    </main>
  );
}
