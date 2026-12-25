"use client";

import Link from "next/link";
import Image from "next/image";
import { Globe, MessageCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE } from "@/data/site";

function trackEvent(eventName: string, params: Record<string, string>) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", eventName, params);
}

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border-section pt-16 pb-24 text-text-primary">
      <div className="w-full px-4 md:px-6" suppressHydrationWarning>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12" suppressHydrationWarning>
          {/* Brand */}
          <div suppressHydrationWarning>
            <Link href="/" className="flex items-center mb-6 group">
              <div className="relative w-[200px] h-[48px] md:w-[320px] md:h-[76px]">
                <Image src="/images/logo.webp" alt="Warsi WebWorks Logo" fill className="object-contain object-left" />
              </div>
            </Link>
            <p className="text-text-body mb-6">
              Web development studio in Moradabad building fast websites, ecommerce stores, and web apps for growing businesses.
            </p>
            <div className="flex items-center gap-4" suppressHydrationWarning>
              <Link href={SITE.url} aria-label="Visit Warsi WebWorks Official Website" className="w-10 h-10 rounded-full bg-card border border-border-subtle flex items-center justify-center text-text-body hover:text-accent-light hover:border-accent-light transition-colors">
                <Globe size={18} aria-hidden="true" />
              </Link>
              <Link href={SITE.gbpUrl} target="_blank" rel="noopener noreferrer" aria-label="View our Google Business Profile" className="w-10 h-10 rounded-full bg-card border border-border-subtle flex items-center justify-center text-text-body hover:text-accent-light hover:border-accent-light transition-colors">
                <svg className="w-[16px] h-[16px]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                </svg>
              </Link>
              <Link
                href={SITE.whatsappUrl}
                onClick={() => trackEvent("whatsapp_click", { link_location: "footer" })}
                aria-label="Chat with Warsi WebWorks on WhatsApp"
                className="w-10 h-10 rounded-full bg-card border border-border-subtle flex items-center justify-center text-text-body hover:text-accent-light hover:border-accent-light transition-colors"
              >
                <MessageCircle size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-text-primary">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/website-development-moradabad" className="text-text-body hover:text-accent-light transition-colors">Website Development</Link>
              </li>
              <li>
                <Link href="/services/ecommerce-development-moradabad" className="text-text-body hover:text-accent-light transition-colors">Ecommerce Solutions</Link>
              </li>
              <li>
                <Link href="/services/react-development-moradabad" className="text-text-body hover:text-accent-light transition-colors">React Development</Link>
              </li>
              <li>
                <Link href="/services/nextjs-development-moradabad" className="text-text-body hover:text-accent-light transition-colors">Next.js Development</Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development-moradabad" className="text-text-body hover:text-accent-light transition-colors">Mobile App Development</Link>
              </li>
              <li>
                <Link href="/services/seo-services-moradabad" className="text-text-body hover:text-accent-light transition-colors">SEO Services</Link>
              </li>
              <li>
                <Link href="/hospital-pharmacy-website" className="text-text-body hover:text-accent-light transition-colors">Hospital Pharmacy Website</Link>
              </li>
              <li>
                <Link href="/website-development-for-pharmacies" className="text-text-body hover:text-accent-light transition-colors">Pharmacy Website</Link>
              </li>
              <li>
                <Link href="/website-development-for-telemedicine" className="text-text-body hover:text-accent-light transition-colors">Telemedicine Website</Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-text-primary">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/portfolio" className="text-text-body hover:text-accent-light transition-colors">Portfolio</Link>
              </li>
              <li>
                <Link href="/#process" className="text-text-body hover:text-accent-light transition-colors">Our Process</Link>
              </li>
              <li>
                <Link href="/about" className="text-text-body hover:text-accent-light transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/blog" className="text-text-body hover:text-accent-light transition-colors">Blog</Link>
              </li>
              <li>
                <Link href="/blog/up-fsda-pharmacy-website-rule-2026" className="text-text-body hover:text-accent-light transition-colors">UP FSDA Pharmacy Guide</Link>
              </li>
              <li>
                <Link href="/contact" className="text-text-body hover:text-accent-light transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Free Tools */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-text-primary">Free Tools</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/tools" className="text-text-body hover:text-accent-light transition-colors">All Tools Hub</Link>
              </li>
              <li>
                <Link href="/tools/website-cost-calculator" className="text-text-body hover:text-accent-light transition-colors">Website Cost Calculator</Link>
              </li>
              <li>
                <Link href="/tools/business-name-generator" className="text-text-body hover:text-accent-light transition-colors">Business Name Generator</Link>
              </li>
              <li>
                <Link href="/tools/qr-code-generator" className="text-text-body hover:text-accent-light transition-colors">QR Code Generator</Link>
              </li>
              <li>
                <Link href="/tools/pharmacy-qr-poster" className="text-text-body hover:text-accent-light transition-colors">Pharmacy QR Poster</Link>
              </li>
              <li>
                <Link href="/tools/salary-calculator" className="text-text-body hover:text-accent-light transition-colors">Salary Calculator</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-text-primary">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-text-body">
                <MapPin className="w-5 h-5 text-accent-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SITE.address.display}
                  <span className="block text-xs text-text-muted mt-0.5">{SITE.address.note}</span>
                </span>
              </li>
              <li className="flex items-center gap-3 text-text-body">
                <Clock className="w-5 h-5 text-accent-light shrink-0" aria-hidden="true" />
                <span>{SITE.hours.display}</span>
              </li>
              <li className="flex items-center gap-3 text-text-body">
                <Phone className="w-5 h-5 text-accent-light shrink-0" aria-hidden="true" />
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackEvent("phone_click", { link_location: "footer" })}
                  className="hover:text-accent-light transition-colors"
                  aria-label={`Call ${SITE.name} at ${SITE.phoneDisplay}`}
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3 text-text-body">
                <Mail className="w-5 h-5 text-accent-light shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="hover:text-accent-light transition-colors" aria-label={`Email ${SITE.name} at ${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Local SEO Targets */}
        <div className="border-t border-border-section pt-8 mb-8" suppressHydrationWarning>
          <div className="text-xs text-text-body leading-relaxed max-w-4xl">
            <p className="font-bold text-sm text-text-primary mb-2">Website Development &amp; Digital Services in Uttar Pradesh &amp; Uttarakhand</p>
            <p>
              Work with a <strong>Website Developer</strong> and <strong>Web Design Company</strong> specializing in <strong>Ecommerce Website Development</strong>, <strong>React</strong>, <strong>Next.js</strong>, and <strong>Mobile App Development</strong>. Serving Moradabad, Rampur, Sambhal, Amroha, Bijnor, Bareilly, Gajraula, Chandausi, Bilari, Thakurdwara, Joya, Hasanpur (Uttar Pradesh) and Kashipur, Rudrapur, Haldwani (Uttarakhand).{" "}
              <Link href="/locations" className="font-bold underline hover:text-accent transition-colors">View all areas we serve</Link>.
            </p>
          </div>
        </div>

        {/* Industry SEO Targets */}
        <div className="border-t border-border-section pt-8 mb-8" suppressHydrationWarning>
          <div className="text-xs text-text-body leading-relaxed max-w-4xl">
            <p className="font-bold text-sm text-text-primary mb-2">Industries We Empower</p>
            <p>
              We engineer specialized B2B and B2C digital platforms for various sectors. Explore our industry-specific solutions for: <Link href="/website-development-for-manufacturers" className="font-bold hover:text-accent transition-colors">Manufacturers</Link>, <Link href="/website-development-for-doctors" className="font-bold hover:text-accent transition-colors">Doctors & Healthcare</Link>, <Link href="/website-development-for-schools" className="font-bold hover:text-accent transition-colors">Schools & Education</Link>, <Link href="/website-development-for-brass-industry" className="font-bold hover:text-accent transition-colors">Brass Export Industry</Link>, <Link href="/website-development-for-real-estate" className="font-bold hover:text-accent transition-colors">Real Estate & Construction</Link>, and <Link href="/website-development-for-startups" className="font-bold hover:text-accent transition-colors">Tech Startups</Link>. We also offer dedicated <Link href="/ecommerce-for-manufacturers" className="font-bold hover:text-accent transition-colors">Ecommerce integration</Link> and programmatic <Link href="/seo-services-for-manufacturers" className="font-bold hover:text-accent transition-colors">SEO scale</Link> for every sector.
            </p>
          </div>
        </div>

        <div className="border-t border-border-section pt-8 flex flex-col md:flex-row items-center justify-between gap-4" suppressHydrationWarning>
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-text-muted" suppressHydrationWarning>
            <Link href="/privacy-policy" className="hover:text-accent-light transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-accent-light transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
