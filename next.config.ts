import type { NextConfig } from "next";

import nextBundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = nextBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'unsafe-none',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' https://images.unsplash.com https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com data: blob:",
              "font-src 'self' https://fonts.gstatic.com data:",
              "connect-src 'self' https://getform.io https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.google.com data:",
              "frame-src https://www.google.com https://maps.google.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
    ];
  },
  async redirects() {
    const allCities = [
      'moradabad',
      'rampur',
      'sambhal',
      'amroha',
      'bijnor',
      'kashipur',
      'rudrapur',
      'bareilly',
      'haldwani',
      'gajraula',
      'chandausi',
      'bilari',
      'thakurdwara',
      'joya',
      'hasanpur',
    ];
    const nonMoradabadCities = allCities.filter((city) => city !== 'moradabad');
    const services = [
      'website-development',
      'ecommerce-development',
      'react-development',
      'nextjs-development',
      'mobile-app-development',
      'seo-services',
      'shopify-development',
      'wordpress-development',
    ];

    const serviceRedirects = services.flatMap((service) =>
      nonMoradabadCities.map((city) => ({
        source: `/services/${service}-${city}`,
        destination: `/services/${service}-moradabad`,
        permanent: true,
      }))
    );

    const locationRedirects = allCities.map((city) => ({
      source: `/locations/${city}`,
      destination: '/locations',
      permanent: true,
    }));

    const blogRedirects = [
      {
        source: '/blog/website-cost-in-india-2026',
        destination: '/blog/website-development-cost-india-2026',
        permanent: true,
      },
      {
        source: '/blog/web-development-pricing-guide-2026',
        destination: '/blog/website-development-cost-india-2026',
        permanent: true,
      },
    ];

    return [...serviceRedirects, ...locationRedirects, ...blogRedirects];
  },
};

export default withBundleAnalyzer(nextConfig);
