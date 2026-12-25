"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

function trackEvent(eventName: string, params: Record<string, string>) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", eventName, params);
}

export default function WhatsAppButton() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const visibleForms = new Set<Element>();

    const updateVisibility = () => {
      const isMobile = window.innerWidth < 768;
      const isMobileHero = isMobile && window.scrollY < 240;
      const isMobileInvoiceTool =
        isMobile && Boolean(pathname?.startsWith("/tools/invoice-generator"));
      setHidden(visibleForms.size > 0 || isMobileHero || isMobileInvoiceTool);
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  visibleForms.add(entry.target);
                } else {
                  visibleForms.delete(entry.target);
                }
              });
              updateVisibility();
            },
            { threshold: 0.05 }
          )
        : null;

    if (observer) {
      document.querySelectorAll("main form").forEach((form) => {
        observer.observe(form);
      });
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [pathname]);

  return (
    <a
      href={`${SITE.whatsappUrl}?text=Hi,%20I'd%20like%20to%20discuss%20a%20project.`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      onClick={() => trackEvent("whatsapp_click", { link_location: "floating_button" })}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 bg-accent hover:bg-accent-hover text-white rounded-full flex items-center justify-center shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 transition-all duration-300 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
        hidden ? "opacity-0 pointer-events-none translate-y-3" : "opacity-100"
      }`}
    >
      <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
    </a>
  );
}
