import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Warsi WebWorks",
  description: "The page you're looking for doesn't exist. Return to Warsi WebWorks homepage.",
  alternates: {
    canonical: "https://warsiwebworks.com/404",
  },
  openGraph: {
    title: "Page Not Found (404) | Warsi WebWorks",
    description: "The page you're looking for doesn't exist. Return to Warsi WebWorks homepage and explore our services.",
    url: "https://warsiwebworks.com/404",
    siteName: "Warsi WebWorks",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://warsiwebworks.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Page Not Found - Warsi WebWorks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Page Not Found (404) | Warsi WebWorks",
    description: "The page you're looking for doesn't exist. Return to Warsi WebWorks homepage and explore our services.",
    images: ["https://warsiwebworks.com/og-image.png"],
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base">
      <div className="text-center px-6">
        <h1 className="text-8xl md:text-9xl font-black text-text-primary tracking-tighter">404</h1>
        <p className="text-xl md:text-2xl text-text-body mt-4 mb-8 max-w-md mx-auto">
          Page not found. The digital realm you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-8 py-4 rounded-[8px] transition-all duration-300"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
