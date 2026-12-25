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
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=3600',
    },
  });
}
