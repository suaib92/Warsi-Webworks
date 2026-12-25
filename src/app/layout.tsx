import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import JsonLd from "@/components/seo/JsonLd";
import { SITE } from "@/data/site";
import Script from "next/script";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Website Development Company in Moradabad | Warsi WebWorks",
  description: "Websites, ecommerce, React, Next.js, mobile apps and SEO from Warsi WebWorks in Moradabad, serving Uttar Pradesh and Uttarakhand.",
  keywords: ["Website Development Company Moradabad", "Web Designer Moradabad", "Mobile App Development Moradabad", "SEO Services Moradabad", "Ecommerce Development Moradabad", "MERN Stack Development", "React Development"],
  manifest: "/manifest.json",
  openGraph: {
    title: "Website Development Company in Moradabad | Warsi WebWorks",
    description: "Websites, ecommerce, React, Next.js, mobile apps and SEO from Warsi WebWorks in Moradabad, serving Uttar Pradesh and Uttarakhand.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Warsi WebWorks - Website Development Company in Moradabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Company in Moradabad | Warsi WebWorks",
    description: "Websites, ecommerce, React, Next.js, mobile apps and SEO from Warsi WebWorks in Moradabad, serving Uttar Pradesh and Uttarakhand.",
    images: [`${SITE.url}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Note: Global JSON-LD is injected via the <JsonLd /> component.
// No additional inline schema is needed here as the component handles it.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-base text-text-body overflow-x-hidden selection:bg-accent/30">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-white focus:px-6 focus:py-3 focus:rounded-[8px] focus:font-bold">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <Header />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScrollProvider>
        <JsonLd />

        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-601WQMTRGQ"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-601WQMTRGQ');
          `}
        </Script>
      </body>
    </html>
  );
}
