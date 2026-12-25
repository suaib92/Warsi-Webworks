import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { baseServices, cities, cityData } from "@/data/services";

interface ServiceLocationsMatrixProps {
  baseServiceSlug: string;
  baseServiceTitle: string;
  currentCitySlug: string;
}

export default function ServiceLocationsMatrix({
  baseServiceSlug,
  baseServiceTitle,
  currentCitySlug,
}: ServiceLocationsMatrixProps) {
  const servedAreas = cities.filter((city) => city !== currentCitySlug);
  const upAreas = servedAreas.filter((city) => cityData[city]?.state === "Uttar Pradesh");
  const ukAreas = servedAreas.filter((city) => cityData[city]?.state === "Uttarakhand");
  const otherServices = Object.entries(baseServices)
    .filter(([slug]) => slug !== baseServiceSlug)
    .slice(0, 4);

  return (
    <div className="bg-surface border border-border-section rounded-[12px] p-8 mb-16">
      <div className="flex items-center gap-3 mb-4">
        <MapPin className="w-6 h-6 text-accent" />
        <h2 className="text-2xl font-bold text-text-primary">
          Areas We Serve for {baseServiceTitle}
        </h2>
      </div>
      <p className="text-text-body leading-relaxed mb-6">
        Based in Moradabad, we deliver {baseServiceTitle.toLowerCase()} for businesses across Western Uttar Pradesh and Uttarakhand—plus remote engagements across India and abroad.
      </p>

      <div className="grid gap-6 md:grid-cols-2 mb-6">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-text-muted mb-3">
            Uttar Pradesh
          </h3>
          <div className="flex flex-wrap gap-2">
            {upAreas.map((city) => (
              <span
                key={city}
                className="rounded-[6px] border border-border-subtle bg-card px-3 py-1 text-sm text-text-body"
              >
                {cityData[city]?.name || city}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-text-muted mb-3">
            Uttarakhand
          </h3>
          <div className="flex flex-wrap gap-2">
            {ukAreas.map((city) => (
              <span
                key={city}
                className="rounded-[6px] border border-border-subtle bg-card px-3 py-1 text-sm text-text-body"
              >
                {cityData[city]?.name || city}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
        <Link
          href="/locations"
          className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-accent-hover transition-colors"
        >
          View all areas we serve
          <ArrowRight className="w-4 h-4" />
        </Link>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {otherServices.map(([slug, service]) => (
            <Link
              key={slug}
              href={`/services/${slug}-moradabad`}
              className="text-sm font-semibold text-text-body hover:text-accent transition-colors"
            >
              {service.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
