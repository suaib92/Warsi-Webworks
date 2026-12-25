import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import InternalLinks from '@/components/seo/InternalLinks';
import ToolLayout from '@/components/tools/ToolLayout';
import PharmacyQrPoster from '@/components/tools/PharmacyQrPoster';
import RelatedTools from '@/components/tools/RelatedTools';
import { SITE } from '@/data/site';
import { PHARMACY_RULE } from '@/data/pharmacyRule';

const PAGE_TITLE = 'Pharmacy QR Code Poster Generator | Warsi WebWorks';
const PAGE_DESCRIPTION =
  'Create and print a free A4 pharmacy counter QR code poster with licence, pharmacist and stock link details, plus a UP FSDA readiness checklist.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE.url}/tools/pharmacy-qr-poster`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE.url}/tools/pharmacy-qr-poster`,
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function PharmacyQrPosterPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Pharmacy QR Code Poster Generator',
    operatingSystem: 'Any',
    applicationCategory: 'BusinessApplication',
    provider: { '@id': SITE.orgId },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    description: PAGE_DESCRIPTION,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <style>{`
        @media print {
          @page { size: A4; margin: 12mm; }
          html, body {
            background: #fff !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          body *:not(:has(#pharmacy-qr-print-root)):not(#pharmacy-qr-print-root):not(#pharmacy-qr-print-root *) {
            display: none !important;
          }
          body *:has(#pharmacy-qr-print-root) {
            display: block !important;
            position: static !important;
            margin: 0 !important;
            padding: 0 !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            background: transparent !important;
            min-height: 0 !important;
            max-width: none !important;
            width: 100% !important;
            height: auto !important;
            overflow: visible !important;
            transform: none !important;
          }
          #pharmacy-qr-print-root {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            position: static !important;
            width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            box-shadow: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <ToolLayout
        title="Pharmacy QR Code Poster Generator"
        description="Generate a free printable A4 counter QR code standee with your drug licence, pharmacist details, and website link. Runs locally in your browser."
      >
        <PharmacyQrPoster />
      </ToolLayout>

      <div className="container mx-auto px-4 md:px-6 mb-8 print:hidden">
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Tools', url: '/tools' },
            { name: 'Pharmacy QR Poster', url: '/tools/pharmacy-qr-poster' },
          ]}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-5xl print:hidden">
        <RelatedTools relatedToolIds={['qr-code', 'invoice', 'website-cost']} />
      </div>

      <section className="bg-surface py-16 border-t border-border-section print:hidden">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl prose prose-neutral dark:prose-invert prose-headings:text-text-primary prose-a:text-accent">
          <h2>How to Use This Counter QR Poster</h2>
          <ol>
            <li>Replace the fictional demo store name, licence number, pharmacist details, and <code>https://example.com</code> URL with your actual details.</li>
            <li>Click <strong>Print A4 Poster</strong> (disable browser headers and footers in the print dialog for a clean counter sheet).</li>
            <li>Scan the printed sheet with at least two phones from normal counter distance before laminating or displaying it.</li>
          </ol>

          <h2>Related Guides (Press Reports)</h2>
          <p>
            According to published press reports (last checked: {PHARMACY_RULE.lastChecked}), retail medical stores and hospital pharmacies in Uttar Pradesh have been asked to display a website URL and QR code at the counter. Because rules and enforcement can change, always confirm exact requirements with your district Drug Inspector.
          </p>
          <ul>
            <li>
              <Link href="/blog/up-fsda-pharmacy-website-rule-2026">
                UP FSDA Pharmacy Website Rule (2026) — English Guide
              </Link>
            </li>
            <li>
              <Link href="/up-fsda-medical-store-website-hindi">
                मेडिकल स्टोर वेबसाइट नियम — Hindi Guide
              </Link>
            </li>
            <li>
              <Link href="/blog/ptr-ptc-mrp-hospital-medicine-price">
                PTR, PTC &amp; MRP Explained for Hospital Pharmacies
              </Link>
            </li>
          </ul>
          <p>
            Need help building the public website linked by your QR code? Explore our managed setup options for{' '}
            <Link href="/hospital-pharmacy-website">hospital pharmacies (PTR/PTC)</Link> and{' '}
            <Link href="/website-development-for-pharmacies">retail medical stores</Link>, or{' '}
            <Link href="/contact">contact Warsi WebWorks</Link> to discuss your requirements.
          </p>
          <p className="text-sm text-text-muted">{PHARMACY_RULE.disclaimer}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 pb-20 print:hidden">
        <InternalLinks category="tool" currentSlug="pharmacy-qr-poster" />
      </div>
    </>
  );
}
