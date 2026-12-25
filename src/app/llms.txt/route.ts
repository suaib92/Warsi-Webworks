import { NextResponse } from 'next/server';
import { baseServices } from '@/data/services';
import { blogPosts } from '@/data/blog';
import { SITE } from '@/data/site';

export async function GET() {
  const content = `# ${SITE.name}

> ${SITE.name} is a web development and digital services agency based in ${SITE.address.display}.

## Organization
- **Name:** ${SITE.name}
- **Type:** Web Engineering & Digital Marketing Agency
- **Location:** ${SITE.address.display} (${SITE.address.note}; serving domestic and global clients)
- **Hours:** ${SITE.hours.display}
- **Founder:** ${SITE.founderName} — ${SITE.founderTitle} (${SITE.experienceYears} years experience)
- **Projects Delivered:** ${SITE.projectsCount}
- **Website:** ${SITE.url}
- **Contact:** ${SITE.phoneDisplay}, ${SITE.email}
- **Service Areas:** ${SITE.url}/locations

## Starting Pricing (${SITE.pricing.currency})
- **${SITE.pricing.business.label}:** ${SITE.pricing.business.range}
- **${SITE.pricing.ecommerce.label}:** ${SITE.pricing.ecommerce.range}
- **${SITE.pricing.custom.label}:** ${SITE.pricing.custom.range}
- **Domain:** ${SITE.pricing.domainYearly}
- **Hosting:** ${SITE.pricing.hostingYearly}
- **Maintenance:** ${SITE.pricing.maintenanceMonthly}

## Core Capabilities
We build websites, ecommerce storefronts, mobile applications, and technical SEO foundations using React, Next.js, TypeScript, Tailwind CSS, and headless commerce architectures.

### Services (Moradabad)
${Object.entries(baseServices).map(([slug, s]) => `- [${s.title}](${SITE.url}/services/${slug}-moradabad) (${s.priceRange}): ${s.tagline}`).join('\n')}

## Target Industries
We build websites and web applications for:
1. Manufacturers & Exporters (B2B Wholesale Portals, Headless Catalogs)
2. Healthcare (Clinics, Hospitals, patient and appointment websites)
3. Education (Schools, EdTech, Admission Portals)
4. Real Estate (Broker CRM Portals, Direct Lead Generation)
5. Startups & SaaS (MVP Engineering, MERN Stack, React Native)

## Recent Guides
${blogPosts.slice(0, 12).map(post => `- [${post.title}](${SITE.url}/blog/${post.slug}) - ${post.category}`).join('\n')}

## UP FSDA Pharmacy Website Guides & Free Tool
- [Hospital Pharmacy Website (PTR/PTC Managed Setup)](${SITE.url}/hospital-pharmacy-website) (${SITE.pricing.hospitalPharmacy.setupDisplay} setup, ${SITE.pricing.hospitalPharmacy.renewalDisplay} renewal, optional weekly Excel/CSV manual update add-on ${SITE.pricing.hospitalPharmacy.weeklyUpdateAddon}, year-one bundle ${SITE.pricing.hospitalPharmacy.yearOneBundle}, ${SITE.pricing.hospitalPharmacy.delivery}; domain billed at actuals; managed manually by our team—no self-service upload portal).
- [Medical Store Website (Managed Setup)](${SITE.url}/website-development-for-pharmacies) (${SITE.pricing.pharmacy.setupDisplay} setup, ${SITE.pricing.pharmacy.renewalDisplay} renewal, optional weekly Excel/CSV manual update add-on ${SITE.pricing.pharmacy.weeklyUpdateAddon}, ${SITE.pricing.pharmacy.delivery}; domain billed at actuals; managed manually by our team—no self-service upload portal).
- [Telemedicine Website Platform](${SITE.url}/website-development-for-telemedicine) (Single clinic ${SITE.pricing.telemedicine.singleClinic}, multi-doctor ${SITE.pricing.telemedicine.multiDoctor}; separate from the reported UP FSDA website rule, aligned with India's 2020 Telemedicine Practice Guidelines).
- [UP FSDA Pharmacy Website Rule Guide (English)](${SITE.url}/blog/up-fsda-pharmacy-website-rule-2026) — Summary of press reports, requirements table, enforcement updates, checklist, and unresolved questions (informational only; not legal advice).
- [UP FSDA मेडिकल स्टोर और अस्पताल फार्मेसी वेबसाइट नियम (Hindi)](${SITE.url}/up-fsda-medical-store-website-hindi) — Plain-Hindi overview for chemists and hospital pharmacy operators around Moradabad and Amroha.
- [Pharmacy QR Code Poster Generator (Free Browser Tool)](${SITE.url}/tools/pharmacy-qr-poster) — Printable A4 counter QR poster and readiness checklist that runs locally in the browser.
- [PTR, PTC & MRP Explained for Hospital Pharmacies](${SITE.url}/blog/ptr-ptc-mrp-hospital-medicine-price) — Definitions and a clearly labelled fictional sample table for medicine price disclosure.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=3600',
    },
  });
}
