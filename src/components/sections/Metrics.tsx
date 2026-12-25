 


import { SITE } from "@/data/site";

const metrics = [
  { label: "Years Experience", value: SITE.experienceYears },
  { label: "Projects Delivered", value: SITE.projectsCount },
  { label: "Business Hours", value: "Mon–Sat" },
  { label: "Starting Budget", value: "₹30k+" },
];

export default function Metrics() {
  return (
    <section className="py-24 bg-card/20 border-y border-border/30 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5 mix-blend-overlay" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Transparent engineering, clear INR pricing, and direct communication with the developer building your site.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <div className="text-4xl md:text-6xl font-bold text-primary mb-2">
                {metric.value}
              </div>
              <div className="text-sm md:text-lg font-medium text-muted-foreground uppercase tracking-wider">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

