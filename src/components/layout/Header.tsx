"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const navLinks = [
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Tools", href: "/tools" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setMobileMenuOpen(false);
      return;
    }

    if (e.key === "Tab") {
      const overlay = overlayRef.current;
      if (!overlay) return;

      const focusable = overlay.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const main = document.querySelector<HTMLElement>("main");

    const overlay = overlayRef.current;
    if (overlay) {
      const focusable = overlay.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusable.length > 0) {
        focusable[0].focus();
      }
    }

    if (main) {
      main.inert = true;
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      if (main) {
        main.inert = false;
      }

      previouslyFocused?.focus?.();
    };
  }, [mobileMenuOpen, handleKeyDown]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full max-w-full z-50 transition-all duration-300 print:hidden ${
          isScrolled || mobileMenuOpen
            ? "bg-base/85 backdrop-blur-xl border-b border-border-section shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="w-full px-4 md:px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center z-50 group">
            <div className="relative w-[346px] h-[87px] sm:w-[432px] sm:h-[108px] md:w-[518px] md:h-[130px]">
              <Image
                src="/images/logo.webp"
                alt="Warsi WebWorks Logo"
                fill
                sizes="(min-width: 768px) 518px, (min-width: 640px) 432px, 346px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-text-body hover:text-accent-light transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white border-none shadow-none text-[14px] font-bold rounded-[8px] px-6 h-10 transition-all duration-300"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleRef}
            type="button"
            className="md:hidden z-50 w-12 h-12 flex items-center justify-center text-text-primary -mr-2"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <div
        id="mobile-navigation"
        ref={overlayRef}
        role={mobileMenuOpen ? "dialog" : undefined}
        aria-modal={mobileMenuOpen ? true : undefined}
        aria-label="Navigation menu"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 bg-base flex flex-col items-center justify-center gap-10 z-40 transition-[opacity,clip-path,visibility] duration-500 ease-in-out print:hidden ${
          mobileMenuOpen
            ? "visible opacity-100 pointer-events-auto [clip-path:circle(150%_at_100%_0)]"
            : "invisible opacity-0 pointer-events-none [clip-path:circle(0%_at_100%_0)]"
        }`}
      >
        {navLinks.map((link, i) => (
          <div
            key={link.name}
            className={`transition-[opacity,transform] duration-300 ease-out ${
              mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
            style={{ transitionDelay: mobileMenuOpen ? `${i * 50}ms` : "0ms" }}
          >
            <Link
              href={link.href}
              className="text-4xl sm:text-5xl font-black tracking-tighter text-text-primary hover:text-accent transition-colors py-2 block"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          </div>
        ))}
        <div
          className={`mt-4 w-full px-8 flex justify-center transition-[opacity,transform] duration-300 ease-out ${
            mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: mobileMenuOpen ? "300ms" : "0ms" }}
        >
          <Link
            href="/contact"
            className="w-full max-w-[300px] h-14 inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white border-none shadow-[0_0_20px_rgba(var(--accent),0.3)] text-[16px] font-bold rounded-[12px]"
            onClick={() => setMobileMenuOpen(false)}
          >
            Book Consultation
          </Link>
        </div>
      </div>
    </>
  );
}
