"use client";

import { useState } from "react";
import { Phone, MapPin, Mail, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SITE } from "@/data/site";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().optional(),
  subject: z.string(),
  budget: z.string(),
  message: z.string().min(10, "Please provide more details about your project"),
  website: z.string().optional(),
});

function trackEvent(eventName: string, params: Record<string, string>) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", eventName, params);
}

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      subject: "Startup / SaaS",
      budget: "₹30,000 – ₹60,000",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    if (data.website) return;

    setIsSubmitting(true);
    setIsError(false);
    
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key !== "website" && value) formData.append(key, value);
      });
      
      const response = await fetch("https://getform.io/f/d579fca6-d64a-410b-a822-2499be89c786", {
        method: "POST",
        body: formData,
        headers: {
          "Accept": "application/json",
        },
      });
      
      if (response.ok) {
        setIsSuccess(true);
        trackEvent("generate_lead", { form_name: "home_contact_form" });
      } else {
        setIsError(true);
      }
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-surface py-32 border-t border-border-section relative overflow-hidden" id="contact">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Contact Details */}
          <div className="flex flex-col justify-center">
            <p               className="text-text-muted font-semibold tracking-[0.08em] uppercase text-[11px] mb-4"
            >
              Start A Project
            </p>
            <h2               className="text-5xl md:text-7xl font-bold text-text-primary tracking-tighter mb-12"
            >
              Let&apos;s engineer <br /> your next unfair advantage.
            </h2>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-card border border-border-subtle rounded-[12px] flex items-center justify-center group-hover:bg-card-hover group-hover:border-accent-light transition-all">
                  <Phone className="w-6 h-6 text-accent-light" />
                </div>
                <div>
                  <p className="text-text-muted text-[11px] uppercase tracking-[0.08em] mb-1 font-semibold">WhatsApp / Phone</p>
                  <a
                    href={SITE.phoneHref}
                    onClick={() => trackEvent("phone_click", { link_location: "home_contact_section" })}
                    className="text-2xl font-bold text-text-primary group-hover:text-accent-light transition-colors"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-card border border-border-subtle rounded-[12px] flex items-center justify-center group-hover:bg-card-hover group-hover:border-accent-light transition-all">
                  <Mail className="w-6 h-6 text-accent-light" />
                </div>
                <div>
                  <p className="text-text-muted text-[11px] uppercase tracking-[0.08em] mb-1 font-semibold">Email</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-xl font-bold text-text-primary group-hover:text-accent-light transition-colors break-all"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-card border border-border-subtle rounded-[12px] flex items-center justify-center group-hover:bg-card-hover group-hover:border-accent-light transition-all">
                  <MapPin className="w-6 h-6 text-accent-light" />
                </div>
                <div>
                  <p className="text-text-muted text-[11px] uppercase tracking-[0.08em] mb-1 font-semibold">Location</p>
                  <p className="text-xl font-bold text-text-primary">
                    {SITE.address.display}
                  </p>
                  <p className="text-sm text-text-muted mt-1">{SITE.address.note}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-card border border-border-subtle rounded-[12px] flex items-center justify-center group-hover:bg-card-hover group-hover:border-accent-light transition-all">
                  <Clock className="w-6 h-6 text-accent-light" />
                </div>
                <div>
                  <p className="text-text-muted text-[11px] uppercase tracking-[0.08em] mb-1 font-semibold">Hours</p>
                  <p className="text-xl font-bold text-text-primary">
                    {SITE.hours.display}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Premium Form */}
          <div             className="bg-card border border-border-subtle rounded-[12px] p-8 md:p-12 relative"
            suppressHydrationWarning
          >
            {isSuccess ? (
              <div className="absolute inset-0 bg-card rounded-[12px] flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-accent" />
                </div>
                <h3 className="text-3xl font-bold text-text-primary mb-4">Request Received</h3>
                <p className="text-text-body text-lg max-w-sm">
                  Thank you for reaching out. Our engineering team will review your requirements and contact you shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
                suppressHydrationWarning
              >
                {isError && (
                  <div role="alert" className="bg-red-500/10 border border-red-500/20 text-red-700 px-4 py-3 rounded-[8px] flex items-start gap-3 mb-2">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-sm">
                      <p>Something went wrong sending your request. Please try again or reach us directly.</p>
                      <a
                        href={`${SITE.whatsappUrl}?text=Hi,%20I%20tried%20sending%20a%20project%20enquiry%20from%20your%20homepage.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent("whatsapp_click", { link_location: "home_contact_error" })}
                        className="inline-block mt-1 font-bold underline hover:opacity-80"
                      >
                        Chat with us on WhatsApp
                      </a>
                    </div>
                  </div>
                )}

                <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
                  <label htmlFor="home-contact-website">Website</label>
                  <input
                    {...register("website")}
                    id="home-contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6" suppressHydrationWarning>
                  <div className="flex flex-col gap-2" suppressHydrationWarning>
                    <label htmlFor="home-contact-name" className="text-[13px] font-medium text-text-muted">Full Name *</label>
                    <input id="home-contact-name" autoComplete="name" {...register("name")} className={`bg-base border ${errors.name ? 'border-red-600' : 'border-border-subtle'} rounded-[8px] px-4 py-3 text-text-primary focus:outline-none focus:border-accent-light transition-colors`} placeholder="John Doe" />
                    {errors.name && <span className="text-red-700 text-xs mt-1">{errors.name.message}</span>}
                  </div>
                  <div className="flex flex-col gap-2" suppressHydrationWarning>
                    <label htmlFor="home-contact-email" className="text-[13px] font-medium text-text-muted">Email Address *</label>
                    <input id="home-contact-email" type="email" autoComplete="email" {...register("email")} className={`bg-base border ${errors.email ? 'border-red-600' : 'border-border-subtle'} rounded-[8px] px-4 py-3 text-text-primary focus:outline-none focus:border-accent-light transition-colors`} placeholder="john@company.com" />
                    {errors.email && <span className="text-red-700 text-xs mt-1">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-2" suppressHydrationWarning>
                  <label htmlFor="home-contact-phone" className="text-[13px] font-medium text-text-muted">Phone Number (optional)</label>
                  <input id="home-contact-phone" {...register("phoneNumber")} type="tel" inputMode="tel" autoComplete="tel" className="bg-base border border-border-subtle rounded-[8px] px-4 py-3 text-text-primary focus:outline-none focus:border-accent-light transition-colors" placeholder="Your phone number" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6" suppressHydrationWarning>
                  <div className="flex flex-col gap-2" suppressHydrationWarning>
                    <label htmlFor="subject" className="text-[13px] font-medium text-text-muted">Business Type</label>
                    <select id="subject" {...register("subject")} className="bg-base border border-border-subtle rounded-[8px] px-4 py-3 text-text-primary focus:outline-none focus:border-accent-light transition-colors appearance-none">
                      <option value="Startup / SaaS">Startup / SaaS</option>
                      <option value="Ecommerce">Ecommerce</option>
                      <option value="Local Business">Local Business</option>
                      <option value="Enterprise">Enterprise</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2" suppressHydrationWarning>
                    <label htmlFor="budget" className="text-[13px] font-medium text-text-muted">Project Budget</label>
                    <select id="budget" {...register("budget")} className="bg-base border border-border-subtle rounded-[8px] px-4 py-3 text-text-primary focus:outline-none focus:border-accent-light transition-colors appearance-none">
                      <option value="Under ₹30,000">Under ₹30,000</option>
                      <option value="₹30,000 – ₹60,000">₹30,000 – ₹60,000</option>
                      <option value="₹60,000 – ₹1,50,000">₹60,000 – ₹1,50,000</option>
                      <option value="₹1,50,000 – ₹5,00,000">₹1,50,000 – ₹5,00,000</option>
                      <option value="₹5,00,000+">₹5,00,000+</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2" suppressHydrationWarning>
                  <label htmlFor="home-contact-message" className="text-[13px] font-medium text-text-muted">Primary Goals & Timeline *</label>
                  <textarea id="home-contact-message" {...register("message")} rows={4} className={`bg-base border ${errors.message ? 'border-red-600' : 'border-border-subtle'} rounded-[8px] px-4 py-3 text-text-primary focus:outline-none focus:border-accent-light transition-colors resize-none`} placeholder="Tell us what you're building and when you need it live..." />
                  {errors.message && <span className="text-red-700 text-xs mt-1">{errors.message.message}</span>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="mt-4 bg-accent hover:bg-accent-hover text-white font-bold text-[15px] py-4 rounded-[8px] flex items-center justify-center gap-2 transition-all duration-300 group border-none disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

