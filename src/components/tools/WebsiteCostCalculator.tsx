"use client";

import { useState, type FormEvent } from 'react';
import { Calculator, ArrowRight, CheckCircle2, AlertCircle, Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { exportToPDF } from '@/lib/export-utils';
import { SITE } from '@/data/site';

const FORM_ENDPOINT = "https://getform.io/f/d579fca6-d64a-410b-a822-2499be89c786";
const WEBSITE_TYPE_LABELS: Record<WebsiteType, string> = {
  landing: 'Landing Page',
  business: 'Business/Corporate',
  ecommerce: 'E-commerce Store',
  custom_app: 'Custom Web App',
};

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function trackEvent(eventName: string, params: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", eventName, params);
}

type WebsiteType = 'landing' | 'business' | 'ecommerce' | 'custom_app';

const TYPE_BASE_PRICES: Record<WebsiteType, number> = {
  landing: 15000,
  business: 30000,
  ecommerce: 80000,
  custom_app: 150000,
};

const TYPE_BASE_TIMELINES = {
  landing: '1-2 weeks',
  business: '2-4 weeks',
  ecommerce: '4-8 weeks',
  custom_app: '8-12+ weeks',
};

export default function WebsiteCostCalculator() {
  const [websiteType, setWebsiteType] = useState<WebsiteType>('business');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [pages, setPages] = useState<number>(5);
  const [auth, setAuth] = useState(false);
  const [adminPanel, setAdminPanel] = useState(false);
  const [payment, setPayment] = useState(false);
  const [seo, setSeo] = useState(false);
  const [maintenance, setMaintenance] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    setIsExporting(true);
    await exportToPDF('proposal-pdf', 'Website_Proposal.pdf');
    setIsExporting(false);
  };

  const calculateCost = () => {
    let total = TYPE_BASE_PRICES[websiteType];
    
    // Page cost (first 5 included in base)
    if (pages > 5) {
      total += (pages - 5) * 2000;
    }

    if (auth) total += 8000;
    if (adminPanel) total += 15000;
    if (payment) total += 10000;
    if (seo) total += 10000;
    if (maintenance) total += 5000; // per month theoretically, included for initial estimate

    return {
      min: Math.round(total * 0.9),
      max: Math.round(total * 1.2),
      timeline: TYPE_BASE_TIMELINES[websiteType]
    };
  };

  const estimate = calculateCost();

  const selectedFeatures = [
    auth ? 'User Login/Auth' : '',
    adminPanel ? 'Admin Dashboard' : '',
    payment ? 'Payment Integration' : '',
    seo ? 'Advanced SEO Package' : '',
    maintenance ? 'Monthly Maintenance' : '',
  ].filter(Boolean);

  const estimateText = `${inrFormatter.format(estimate.min)} – ${inrFormatter.format(estimate.max)}`;
  const featuresText = selectedFeatures.length > 0 ? selectedFeatures.join(', ') : 'None';
  const whatsappFallbackUrl = `${SITE.whatsappUrl}?text=${encodeURIComponent(
    `Hi, I'd like a custom quote for a ${WEBSITE_TYPE_LABELS[websiteType]} website (${pages} pages, features: ${featuresText}). Calculator estimate: ${estimateText} (${estimate.timeline}).`
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || isSubmitting) return;
    if (honeypot) return;

    setIsSubmitting(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('source', 'website-cost-calculator');
      formData.append('email', trimmedEmail);
      formData.append('websiteType', WEBSITE_TYPE_LABELS[websiteType]);
      formData.append('pages', String(pages));
      formData.append('features', featuresText);
      formData.append('currency', 'INR');
      formData.append('estimatedCost', estimateText);
      formData.append('estimatedTimeline', estimate.timeline);

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setSubmitted(true);
        trackEvent('generate_lead', {
          form_name: 'website_cost_calculator',
          currency: 'INR',
          estimate_min: estimate.min,
          estimate_max: estimate.max,
        });
      } else {
        setError("We couldn't send your request right now. Please try again or reach us on WhatsApp.");
      }
    } catch {
      setError("Network error while sending your request. Please try again or reach us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Inputs Column */}
      <div className="lg:col-span-2 space-y-8">
        
        {/* Website Type */}
        <div>
          <label className="block text-sm font-bold text-text-primary mb-3">What kind of website do you need?</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { id: 'landing', label: 'Landing Page' },
              { id: 'business', label: 'Business/Corporate' },
              { id: 'ecommerce', label: 'E-commerce Store' },
              { id: 'custom_app', label: 'Custom Web App' }
            ].map(type => (
              <button
                key={type.id}
                onClick={() => setWebsiteType(type.id as WebsiteType)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  websiteType === type.id 
                  ? 'border-accent bg-accent/5 ring-1 ring-accent text-accent' 
                  : 'border-border-section bg-surface hover:border-accent/50 text-text-primary'
                }`}
              >
                <div className="font-bold">{type.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Number of Pages */}
        <div>
          <label htmlFor="calc-pages" className="block text-sm font-bold text-text-primary mb-3">
            Number of Pages ({pages})
          </label>
          <input 
            id="calc-pages"
            type="range" 
            min="1" max="50" 
            value={pages}
            onChange={(e) => setPages(parseInt(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="flex justify-between text-xs text-text-muted mt-2">
            <span>1 page</span>
            <span>50+ pages</span>
          </div>
        </div>

        {/* Features */}
        <div>
          <label className="block text-sm font-bold text-text-primary mb-3">Additional Features</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { state: auth, setter: setAuth, label: 'User Login/Auth' },
              { state: adminPanel, setter: setAdminPanel, label: 'Admin Dashboard' },
              { state: payment, setter: setPayment, label: 'Payment Integration' },
              { state: seo, setter: setSeo, label: 'Advanced SEO Package' },
              { state: maintenance, setter: setMaintenance, label: 'Monthly Maintenance' },
            ].map((feat, idx) => (
              <label key={idx} className="flex items-center gap-3 p-4 rounded-xl border border-border-section bg-surface cursor-pointer hover:border-accent/50 transition-colors">
                <input 
                  type="checkbox" 
                  checked={feat.state}
                  onChange={(e) => feat.setter(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-accent focus:ring-accent"
                />
                <span className="font-medium text-text-primary">{feat.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Output Column */}
      <div>
        <div id="proposal-pdf" className="bg-surface sticky top-24 border border-border-section rounded-2xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
                <Calculator size={20} />
              </div>
              <h3 className="text-xl font-bold text-text-primary">Estimate</h3>
            </div>
            
            <Button variant="outline" size="sm" onClick={handleExportPDF} disabled={isExporting} className="border-accent text-accent hover:bg-accent/10">
              {isExporting ? <Loader2 size={14} className="mr-2 animate-spin" /> : <Download size={14} className="mr-2" />}
              {isExporting ? 'Exporting...' : 'PDF'}
            </Button>
          </div>
          
          <div className="mb-6">
            <p className="text-sm text-text-muted mb-1">Estimated Cost (INR)</p>
            <div className="text-2xl md:text-3xl font-black text-text-primary">
              {estimateText}
            </div>
            <p className="text-xs text-text-muted mt-2">
              Indicative range (excl. GST). Standard tiers: {SITE.pricing.business.range} business, {SITE.pricing.ecommerce.range} ecommerce, {SITE.pricing.custom.range} custom.
            </p>
          </div>

          <div className="mb-8">
            <p className="text-sm text-text-muted mb-1">Estimated Timeline</p>
            <div className="text-xl font-bold text-text-primary">
              {estimate.timeline}
            </div>
          </div>

          <div className="border-t border-border-section pt-6 mt-8">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="bg-accent/10 border border-accent/20 rounded-xl p-6 text-center">
                <h4 className="font-bold text-text-primary text-lg mb-2">Want a Binding Custom Quote?</h4>
                <p className="text-sm text-text-body mb-4">Enter your email and our lead architect will review these requirements and send you a formal proposal within 24 hours.</p>
                {error && (
                  <div role="alert" className="bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400 px-3 py-2.5 rounded-lg text-left text-xs mb-4 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p>{error}</p>
                      <a
                        href={whatsappFallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('whatsapp_click', { link_location: 'cost_calculator_error' })}
                        className="inline-block mt-1 font-bold underline hover:opacity-80"
                      >
                        Send estimate via WhatsApp
                      </a>
                    </div>
                  </div>
                )}
                <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                  <label htmlFor="calculator-website">Website</label>
                  <input
                    id="calculator-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                <label htmlFor="calculator-email" className="sr-only">Email address</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input 
                    id="calculator-email"
                    type="email" 
                    required
                    autoComplete="email"
                    placeholder="Enter your email address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white dark:bg-black border-border-strong"
                  />
                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-accent hover:bg-accent-hover text-white px-6 shrink-0"
                  >
                    {isSubmitting ? (
                      <>Sending... <Loader2 size={16} className="ml-2 animate-spin" /></>
                    ) : (
                      <>Send <ArrowRight size={16} className="ml-2" /></>
                    )}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6 text-center text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 size={32} className="mx-auto mb-2" />
                <h4 className="font-bold text-lg">Request Received!</h4>
                <p className="text-sm">We will email you the custom proposal at {email} shortly.</p>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
