import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blog';
import { moradabadServiceSlugs } from '@/data/services';
import { SITE } from '@/data/site';

// Stable ISO dates reflecting actual content commits; update only when content changes.
const SITE_LAST_MODIFIED = '2026-07-06';
const CONTENT_UPDATED_DATE = '2026-12-25';

const TOOLS = [
  "website-cost-calculator",
  "salary-calculator",
  "qr-code-generator",
  "invoice-generator",
  "business-name-generator",
  "json-formatter",
  "word-counter",
  "css-gradient-generator",
  "resume-builder",
  "cover-letter-generator",
  "pharmacy-qr-poster",
];

const INDUSTRY_ROUTES = [
  "website-development-for-manufacturers",
  "website-development-for-doctors",
  "website-development-for-schools",
  "website-development-for-brass-industry",
  "website-development-for-real-estate",
  "website-development-for-startups",
  "ecommerce-for-manufacturers",
  "seo-services-for-manufacturers",
  "hospital-pharmacy-website",
  "website-development-for-pharmacies",
  "website-development-for-telemedicine",
];

const PORTFOLIO_SLUGS = ["aura-commerce", "fintech-core", "nexus-health"];

function toIsoDate(dateStr: string): string {
  const parsed = new Date(`${dateStr} UTC`);
  return Number.isNaN(parsed.getTime())
    ? SITE_LAST_MODIFIED
    : parsed.toISOString().slice(0, 10);
}

function latestDate(dates: string[]): string {
  return dates.reduce((latest, current) => (current > latest ? current : latest), dates[0] ?? SITE_LAST_MODIFIED);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;

  const postsWithDates = blogPosts.map((post) => ({
    slug: post.slug,
    category: post.category.toLowerCase(),
    lastModified: toIsoDate(post.date),
  }));

  const categories = Array.from(new Set(postsWithDates.map((post) => post.category)));
  const latestBlogDate = latestDate(postsWithDates.map((post) => post.lastModified));

  return [
    { url: base, lastModified: CONTENT_UPDATED_DATE },
    { url: `${base}/about`, lastModified: CONTENT_UPDATED_DATE },
    { url: `${base}/contact`, lastModified: CONTENT_UPDATED_DATE },
    { url: `${base}/services`, lastModified: SITE_LAST_MODIFIED },
    { url: `${base}/locations`, lastModified: CONTENT_UPDATED_DATE },
    { url: `${base}/up-fsda-medical-store-website-hindi`, lastModified: CONTENT_UPDATED_DATE },
    { url: `${base}/tools`, lastModified: SITE_LAST_MODIFIED },
    ...TOOLS.map((tool) => ({
      url: `${base}/tools/${tool}`,
      lastModified: tool === "website-cost-calculator" || tool === "pharmacy-qr-poster" ? CONTENT_UPDATED_DATE : SITE_LAST_MODIFIED,
    })),
    ...moradabadServiceSlugs.map((slug) => ({
      url: `${base}/services/${slug}`,
      lastModified: CONTENT_UPDATED_DATE,
    })),
    { url: `${base}/portfolio`, lastModified: CONTENT_UPDATED_DATE },
    ...PORTFOLIO_SLUGS.map((slug) => ({
      url: `${base}/portfolio/${slug}`,
      lastModified: CONTENT_UPDATED_DATE,
    })),
    ...INDUSTRY_ROUTES.map((route) => ({
      url: `${base}/${route}`,
      lastModified: CONTENT_UPDATED_DATE,
    })),
    { url: `${base}/blog`, lastModified: latestBlogDate },
    ...categories.map((category) => ({
      url: `${base}/blog/category/${category}`,
      lastModified: latestDate(
        postsWithDates.filter((post) => post.category === category).map((post) => post.lastModified)
      ),
    })),
    ...postsWithDates.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.lastModified,
    })),
    { url: `${base}/privacy-policy`, lastModified: CONTENT_UPDATED_DATE },
    { url: `${base}/terms`, lastModified: SITE_LAST_MODIFIED },
  ];
}
