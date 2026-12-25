"use client";

import { useState } from 'react';
import QRCode from 'react-qr-code';
import { Printer, RotateCcw, AlertCircle, ShieldAlert } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { PHARMACY_RULE } from '@/data/pharmacyRule';

const DEFAULT_NAME = 'Example Medical Store (Demo — replace)';
const DEFAULT_URL = 'https://example.com';

function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const CATEGORY_LABELS: Record<'retail' | 'hospital' | 'both', string> = {
  both: 'Retail & Hospital',
  retail: 'Medical Store',
  hospital: 'Hospital Pharmacy',
};

export default function PharmacyQrPoster() {
  const [storeName, setStoreName] = useState(DEFAULT_NAME);
  const [websiteUrl, setWebsiteUrl] = useState(DEFAULT_URL);
  const [licenceNo, setLicenceNo] = useState('UP-DEMO-20/21-0000');
  const [pharmacistName, setPharmacistName] = useState('Pharmacist Name (Demo)');
  const [pharmacistReg, setPharmacistReg] = useState('REG-DEMO-00000');
  const [address, setAddress] = useState('Shop No. 0, Demo Road, Moradabad, UP 244001');
  const [contactPhone, setContactPhone] = useState('');
  const [showBilingualHeading, setShowBilingualHeading] = useState(true);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const trimmedUrl = websiteUrl.trim();
  const urlValid = isValidHttpUrl(trimmedUrl);
  const isDemo = storeName.trim() === DEFAULT_NAME || trimmedUrl === DEFAULT_URL;

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = PHARMACY_RULE.checklist.filter((item) => checkedItems[item.id]).length;

  const handlePrint = () => {
    if (!urlValid) return;
    window.print();
  };

  return (
    <div className="space-y-12">
      {/* Main Builder: Editor first on mobile, Preview second */}
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 items-start">
        {/* Editor */}
        <div className="order-1 lg:order-1 w-full bg-surface border border-border-section rounded-xl p-6 space-y-5 print:hidden">
          <div>
            <h2 className="text-xl font-bold text-text-primary">Poster Details</h2>
            <p className="text-sm text-text-muted mt-1">
              Runs completely in your browser. Nothing is uploaded or stored.
            </p>
          </div>

          <div className="space-y-2">
            <label htmlFor="pqr-name" className="text-sm font-medium text-text-primary block">
              Pharmacy / Hospital Name
            </label>
            <Input
              id="pqr-name"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="Your Medical Store or Hospital Pharmacy Name"
              className="bg-base h-10"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="pqr-url" className="text-sm font-medium text-text-primary block">
              Website URL (http:// or https://)
            </label>
            <Input
              id="pqr-url"
              type="url"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://yourpharmacy.com"
              aria-invalid={!urlValid}
              aria-describedby={!urlValid ? 'pqr-url-error' : undefined}
              className="bg-base h-10"
            />
            {!urlValid && (
              <p id="pqr-url-error" role="alert" className="text-xs text-red-700 flex items-center gap-1.5 mt-1">
                <AlertCircle size={14} className="shrink-0" aria-hidden="true" />
                Enter a valid website address starting with https:// or http://.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="pqr-licence" className="text-sm font-medium text-text-primary block">
              Drug Licence Number
            </label>
            <Input
              id="pqr-licence"
              value={licenceNo}
              onChange={(e) => setLicenceNo(e.target.value)}
              placeholder="e.g. UP-XXX-20/21-XXXX"
              className="bg-base h-10"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="pqr-pharmacist-name" className="text-sm font-medium text-text-primary block">
                Registered Pharmacist Name
              </label>
              <Input
                id="pqr-pharmacist-name"
                value={pharmacistName}
                onChange={(e) => setPharmacistName(e.target.value)}
                placeholder="Full name"
                className="bg-base h-10"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="pqr-pharmacist-reg" className="text-sm font-medium text-text-primary block">
                Registration Number
              </label>
              <Input
                id="pqr-pharmacist-reg"
                value={pharmacistReg}
                onChange={(e) => setPharmacistReg(e.target.value)}
                placeholder="State council reg. no."
                className="bg-base h-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="pqr-address" className="text-sm font-medium text-text-primary block">
              Premises Address
            </label>
            <Textarea
              id="pqr-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Full licensed premises address"
              className="bg-base min-h-[76px]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="pqr-contact" className="text-sm font-medium text-text-primary block">
              Contact / Helpline Number <span className="text-text-muted font-normal">(optional)</span>
            </label>
            <Input
              id="pqr-contact"
              type="tel"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="+91 XXXXX XXXXX"
              className="bg-base h-10"
            />
          </div>

          <label htmlFor="pqr-bilingual" className="flex items-start gap-3 p-3 rounded-lg border border-border-section bg-base cursor-pointer">
            <input
              id="pqr-bilingual"
              type="checkbox"
              checked={showBilingualHeading}
              onChange={(e) => setShowBilingualHeading(e.target.checked)}
              className="mt-1 h-4 w-4 accent-accent shrink-0"
            />
            <span className="text-sm text-text-primary">
              Show Hindi + English counter heading
              <span className="block text-xs text-text-muted mt-0.5">
                स्कैन करके लाइसेंस व दवा स्टॉक देखें / Scan for Licence &amp; Medicine Stock
              </span>
            </span>
          </label>

          <Button
            type="button"
            onClick={handlePrint}
            disabled={!urlValid}
            className="w-full h-11 bg-accent hover:bg-accent-hover text-white font-bold"
          >
            <Printer size={18} className="mr-2" aria-hidden="true" />
            Print A4 Poster
          </Button>
        </div>

        {/* Printable A4 Standee / Poster Preview */}
        <div className="order-2 lg:order-2 w-full min-w-0 lg:sticky lg:top-24 space-y-3">
          <div className="flex items-center justify-between text-xs text-text-muted px-1 print:hidden">
            <span className="font-medium uppercase tracking-wider">A4 Poster Preview</span>
            <span>Print scale: 100% (no browser headers)</span>
          </div>

          <div
            id="pharmacy-qr-print-root"
            className="bg-white text-black border-2 border-black p-6 sm:p-10 shadow-sm flex flex-col items-center text-center space-y-5"
          >
            {isDemo && (
              <div className="w-full border border-dashed border-black/60 bg-neutral-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-black">
                Demo — replace with your real details
              </div>
            )}

            <div className="w-full border-b-2 border-black pb-4 space-y-2">
              {showBilingualHeading ? (
                <>
                  <p className="text-lg sm:text-xl font-bold leading-snug text-black">
                    स्कैन करके लाइसेंस व दवा स्टॉक देखें
                  </p>
                  <p className="text-sm sm:text-base font-bold uppercase tracking-wide text-black">
                    Scan for Licence &amp; Medicine Stock
                  </p>
                </>
              ) : (
                <p className="text-base sm:text-lg font-bold uppercase tracking-wide text-black">
                  Scan for Licence &amp; Medicine Stock
                </p>
              )}
            </div>

            <div className="space-y-1">
              <div className="font-heading text-2xl sm:text-3xl font-black text-black leading-tight break-words">
                {storeName.trim() || 'Pharmacy Name'}
              </div>
              {address.trim() && (
                <p className="text-sm text-neutral-800 whitespace-pre-wrap max-w-md mx-auto">
                  {address.trim()}
                </p>
              )}
            </div>

            {/* Quiet zone wrapper around high-contrast QR */}
            <div className="p-4 bg-white border border-black/20 inline-flex items-center justify-center">
              {urlValid ? (
                <QRCode
                  value={trimmedUrl}
                  size={220}
                  level="M"
                  fgColor="#000000"
                  bgColor="#ffffff"
                  style={{ height: 'auto', maxWidth: '100%', width: '220px' }}
                />
              ) : (
                <div className="w-[220px] h-[220px] flex items-center justify-center border border-dashed border-black/40 p-4 text-xs font-medium text-neutral-700">
                  Enter a valid https:// or http:// website URL to generate your QR code.
                </div>
              )}
            </div>

            <div className="w-full max-w-md">
              <p className="text-xs uppercase font-bold tracking-wider text-neutral-700 mb-1">
                Website Address
              </p>
              <p className="font-mono text-sm font-bold text-black break-all border border-black/20 px-3 py-2 bg-neutral-50">
                {urlValid ? trimmedUrl : '—'}
              </p>
            </div>

            <div className="w-full border-t-2 border-black pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-sm">
              <div className="border border-black/20 p-3">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Drug Licence No.
                </p>
                <p className="font-bold text-black break-words mt-0.5">
                  {licenceNo.trim() || '—'}
                </p>
              </div>
              <div className="border border-black/20 p-3">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Registered Pharmacist
                </p>
                <p className="font-bold text-black break-words mt-0.5">
                  {pharmacistName.trim() || '—'}
                </p>
                {pharmacistReg.trim() && (
                  <p className="text-xs text-neutral-800 break-words mt-0.5">
                    Reg. No.: {pharmacistReg.trim()}
                  </p>
                )}
              </div>
            </div>

            {contactPhone.trim() && (
              <p className="text-sm font-medium text-black">
                Contact / Helpline: <span className="font-bold">{contactPhone.trim()}</span>
              </p>
            )}

            <p className="text-[11px] text-neutral-700 border-t border-black/20 pt-3 w-full">
              Confirm display requirements with your district Drug Inspector. Template provided for convenience only — not affiliated with UP FSDA.
            </p>
          </div>
        </div>
      </div>

      {/* Browser-only Readiness Checklist */}
      <section className="bg-surface border border-border-section rounded-xl p-6 md:p-8 space-y-6 print:hidden" aria-labelledby="pqr-checklist-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-section pb-4">
          <div>
            <h2 id="pqr-checklist-heading" className="text-xl font-bold text-text-primary">
              Counter &amp; Website Readiness Checklist
            </h2>
            <p className="text-sm text-text-muted mt-1">
              Based on published press reports (last checked: {PHARMACY_RULE.lastChecked}). Confirm exact requirements with your district Drug Inspector.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm font-bold text-text-primary">
              {completedCount} / {PHARMACY_RULE.checklist.length} checked
            </span>
            {completedCount > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCheckedItems({})}
                className="bg-base"
              >
                <RotateCcw size={14} className="mr-1.5" aria-hidden="true" />
                Reset
              </Button>
            )}
          </div>
        </div>

        <ul className="space-y-3">
          {PHARMACY_RULE.checklist.map((item) => {
            const inputId = `pqr-check-${item.id}`;
            const isChecked = !!checkedItems[item.id];
            return (
              <li key={item.id}>
                <label
                  htmlFor={inputId}
                  className="flex items-start gap-3 p-3 rounded-lg border border-border-section bg-base cursor-pointer hover:border-accent/50 transition-colors"
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleCheck(item.id)}
                    className="mt-1 h-4 w-4 accent-accent shrink-0"
                  />
                  <span className={`text-sm flex-1 ${isChecked ? 'line-through text-text-muted' : 'text-text-primary'}`}>
                    {item.label}
                  </span>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-surface border border-border-subtle text-text-muted shrink-0">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>

        <div className="flex items-start gap-3 p-4 rounded-lg bg-base border border-border-subtle text-xs text-text-body">
          <ShieldAlert size={16} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p>{PHARMACY_RULE.disclaimer}</p>
            <p className="text-text-muted">
              Privacy note: This checklist and poster builder run locally in your browser — no details leave your device.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
