
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { SITE } from "@/data/site";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-surface border-y border-border-section">
      <div className="container mx-auto px-6 md:px-12">
        <div className="rounded-[12px] border border-border-subtle bg-card p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase text-accent mb-2">Reviews</p>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary tracking-tight">
              Public reviews live on Google
            </h2>
            <p className="text-text-body text-sm md:text-base mt-2 max-w-2xl">
              We do not publish unverified quotes or incentivized reviews. Visit our Google Business Profile to read or share honest feedback.
            </p>
          </div>
          <Link
            href={SITE.gbpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-[8px] bg-accent hover:bg-accent-hover px-6 text-sm font-bold text-white transition-colors"
          >
            View on Google
            <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
