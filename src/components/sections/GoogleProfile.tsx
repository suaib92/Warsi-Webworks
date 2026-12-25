
import Link from "next/link";
import { ArrowRight, Clock, ExternalLink, MapPin, MessageSquareText, SearchCheck } from "lucide-react";
import { SITE } from "@/data/site";

const profileStats = [
  {
    value: SITE.projectsCount,
    label: "projects delivered",
  },
  {
    value: SITE.experienceYears,
    label: "years experience",
  },
  {
    value: SITE.pricing.business.from,
    label: "starting budget",
  },
];

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function GoogleProfile() {
  return (
    <section className="relative overflow-hidden border-t border-border-section bg-base py-24 md:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,15,15,0.045)_1px,transparent_1px),linear-gradient(180deg,rgba(15,15,15,0.04)_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-surface/75 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p               className="mb-4 text-xs font-bold uppercase text-accent"
            >
              Local proof
            </p>
            <h2               className="max-w-4xl text-4xl font-black leading-[1.05] text-text-primary md:text-6xl"
            >
              Trusted by businesses that need Google to bring real leads.
            </h2>
          </div>

          <p             className="max-w-2xl text-base leading-[1.7] text-text-body md:justify-self-end md:text-lg"
          >
            Your website, Google Business Profile, and local SEO signals should
            work together. This is the trust layer clients check before they call.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div             className="overflow-hidden rounded-[8px] border border-border-subtle bg-card"
          >
            <div className="border-b border-border-subtle p-6 md:p-7">
              <div className="mb-8 flex items-start justify-between gap-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[8px] border border-border-subtle bg-base">
                    <GoogleLogo />
                  </span>
                  <div>
                    <h3 className="text-2xl font-black text-text-primary">{SITE.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-text-body">
                      Website development company in Moradabad
                    </p>
                  </div>
                </div>

                <Link
                  href={SITE.gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${SITE.name} on Google`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-border-subtle bg-base text-text-body transition-colors hover:border-accent hover:text-accent"
                >
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-[8px] border border-border-subtle bg-border-subtle">
                {profileStats.map((stat) => (
                  <div key={stat.label} className="bg-base p-4">
                    <p className="text-xl md:text-2xl font-black leading-none text-text-primary">{stat.value}</p>
                    <p className="mt-2 text-xs font-bold uppercase text-text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-text-body">
                  <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{SITE.hours.display}</span>
                </div>
                <Link
                  href={SITE.gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline"
                >
                  View Profile &amp; Leave a Review
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative h-[320px] bg-base">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112174.63323108232!2d78.68067446756823!3d28.84097326983111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390afb0f8a4c7b2d%3A0x8a8c5c5e5f5e5f5e!2sMoradabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "saturate(0.75) contrast(1.02)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Warsi WebWorks service area in Moradabad"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-card to-transparent p-5 pt-16">
                <div className="flex items-start gap-3 rounded-[8px] border border-border-subtle bg-card/95 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <p className="text-sm font-semibold leading-[1.6] text-text-body">
                    {SITE.address.display} — {SITE.address.note}. Serving businesses across Uttar Pradesh and Uttarakhand.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-px overflow-hidden rounded-[8px] border border-border-subtle bg-border-subtle md:grid-cols-2">
              <div className="bg-card p-6 md:p-7">
                <SearchCheck className="mb-8 h-6 w-6 text-accent" aria-hidden="true" />
                <p className="text-xs font-bold uppercase text-text-muted">Why it matters</p>
                <h3 className="mt-3 text-2xl font-black leading-tight text-text-primary">
                  Local credibility compounds with technical SEO.
                </h3>
              </div>
              <div className="bg-card p-6 md:p-7">
                <MessageSquareText className="mb-8 h-6 w-6 text-accent" aria-hidden="true" />
                <p className="text-base leading-[1.7] text-text-body">
                  A fast website gets attention. A clear Google Business Profile turns
                  that attention into calls, enquiries, and booked projects.
                </p>
                <Link
                  href="/#contact"
                  className="mt-7 inline-flex items-center text-sm font-bold text-text-primary transition-colors hover:text-accent"
                >
                  Start your local growth plan
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-[8px] border border-border-subtle bg-card p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase text-accent mb-2">Verified Google Profile</p>
                <h3 className="text-2xl font-black text-text-primary mb-3">
                  Read or leave reviews directly on Google.
                </h3>
                <p className="text-base leading-[1.7] text-text-body max-w-xl">
                  We link directly to our public Google Business Profile rather than displaying unverified quotes. Worked with us recently? Your honest feedback helps other Moradabad businesses evaluate our work.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  href={SITE.gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center rounded-[8px] bg-accent hover:bg-accent-hover px-6 text-sm font-bold text-white transition-colors"
                >
                  View Profile &amp; Leave a Review
                  <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/locations"
                  className="inline-flex h-12 items-center justify-center rounded-[8px] border border-border-subtle bg-base hover:border-accent hover:text-accent px-6 text-sm font-bold text-text-primary transition-colors"
                >
                  Areas we serve
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
