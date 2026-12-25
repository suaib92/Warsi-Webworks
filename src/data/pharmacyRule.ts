export interface PharmacyRequirement {
  item: string;
  medicalStore: string;
  hospitalPharmacy: string;
  note?: string;
}

export interface PharmacyChecklistItem {
  id: string;
  label: string;
  category: "retail" | "hospital" | "both";
}

export interface PharmacyEnforcementReport {
  date: string;
  area: string;
  summary: string;
  sourceUrl: string;
  sourceName: string;
}

export interface PharmacySource {
  name: string;
  date: string;
  url: string;
  note: string;
}

export const PHARMACY_RULE: {
  lastChecked: string;
  lastCheckedIso: string;
  reportedOrderDate: string;
  reportedEffectiveDate: string;
  circularNote: string;
  disclaimer: string;
  requirements: PharmacyRequirement[];
  checklist: PharmacyChecklistItem[];
  enforcementReports: PharmacyEnforcementReport[];
  sources: PharmacySource[];
} = {
  lastChecked: "25 December 2026",
  lastCheckedIso: "2026-12-25",
  reportedOrderDate: "1 October 2026",
  reportedEffectiveDate: "1 November 2026",
  circularNote:
    "Press and vendor reports commonly cite FSDA/OC/2026-27/3208; one vendor cites Order No. 838. Treat both as unconfirmed until you obtain the signed order from your district Drug Inspector.",
  disclaimer:
    "Warsi WebWorks is a private software company, not affiliated with UP FSDA, and this content is informational only—not legal advice. Always confirm requirements with your district Drug Inspector.",
  requirements: [
    {
      item: "Licence number, licence holder, and premises address",
      medicalStore: "Yes",
      hospitalPharmacy: "Yes",
      note: "According to press reports; keep details identical to your issued drug licence.",
    },
    {
      item: "Pharmacist name, registration number, and photo",
      medicalStore: "Yes",
      hospitalPharmacy: "Yes",
      note: "Keep updated whenever the registered pharmacist changes.",
    },
    {
      item: "Stock list updated weekly",
      medicalStore: "Yes",
      hospitalPharmacy: "Yes",
      note: "Disclosure-only requirement in press reports; does not require online ordering or checkout.",
    },
    {
      item: "Website URL and QR code displayed at the counter",
      medicalStore: "Yes",
      hospitalPharmacy: "Yes",
      note: "QR code should open your live public pharmacy website directly.",
    },
    {
      item: "Manufacturer, brand, generic name, PTR, and PTC",
      medicalStore: "Disputed in reports — most say No, TeamLease says Yes",
      hospitalPharmacy: "Yes",
      note: "Confirm retail disclosure scope directly with your district Drug Inspector. Disclosure does not fix prices; DPCO/NPPA rules still apply.",
    },
  ],
  checklist: [
    {
      id: "signed-order",
      label: "Request a copy of the signed order from your district Drug Inspector and confirm exact local format",
      category: "both",
    },
    {
      id: "domain-ssl",
      label: "Keep a public website live under HTTPS on a reliable domain you control",
      category: "both",
    },
    {
      id: "licence-details",
      label: "Publish exact drug licence number, licence holder name, and premises address",
      category: "both",
    },
    {
      id: "pharmacist-profile",
      label: "Publish registered pharmacist name, registration number, and current photo",
      category: "both",
    },
    {
      id: "weekly-stock",
      label: "Set up a repeatable process to update the public stock list every week (and show last-updated date)",
      category: "both",
    },
    {
      id: "qr-poster",
      label: "Print and place a scannable counter QR code poster pointing to your live website URL",
      category: "both",
    },
    {
      id: "retail-ptr-ptc-check",
      label: "Confirm with your Drug Inspector whether PTR and PTC columns apply to your standalone retail store",
      category: "retail",
    },
    {
      id: "hospital-price-list",
      label: "Publish manufacturer, brand, generic name, purchase price (PTR), and patient price (PTC) for hospital pharmacy medicines",
      category: "hospital",
    },
  ],
  enforcementReports: [
    {
      date: "26 November 2026",
      area: "Uttar Pradesh (64 districts)",
      summary:
        "According to Amar Ujala, 381 hospital pharmacies were inspected across 64 districts; non-compliant hospital pharmacies were given 7 days to clarify or display medicine prices or face licence suspension or cancellation action.",
      sourceUrl:
        "https://www.amarujala.com/lucknow/up-license-to-be-cancelled-if-purchase-and-sale-prices-of-medicines-are-not-disclosed-within-seven-days-fsda-2026-11-26",
      sourceName: "Amar Ujala (Lucknow)",
    },
    {
      date: "2 December 2026",
      area: "Amroha",
      summary:
        "According to Amar Ujala, notices were issued to 34 private hospitals in Amroha for failing to display QR codes at their pharmacies.",
      sourceUrl:
        "https://www.amarujala.com/uttar-pradesh/amroha/notices-issued-to-34-private-hospitals-for-failing-to-display-qr-codes-at-their-pharmacies-jpnagar-news-c-284-1-jpn1023-179118-2026-12-02",
      sourceName: "Amar Ujala (Amroha)",
    },
    {
      date: "11 December 2026",
      area: "Amroha",
      summary:
        "According to Amar Ujala, during inspections across medical stores and hospital-attached pharmacies, 52 were initially found without QR codes; 7 complied and 45 medical store operators faced further warning or action.",
      sourceUrl:
        "https://www.amarujala.com/uttar-pradesh/amroha/action-will-be-taken-against-45-medical-store-operators-for-failing-to-display-qr-codes-at-hospital-pharmacies-jpnagar-news-c-284-1-jpn1023-179802-2026-12-11",
      sourceName: "Amar Ujala (Amroha)",
    },
  ],
  sources: [
    {
      name: "Pharmabiz",
      date: "13 October 2026",
      url: "https://www.pharmabiz.com/NewsDetails.aspx?aid=191210&sid=1",
      note: "Reported UPCDA (Uttar Pradesh Chemists and Druggists Association) concerns over compliance burden and costs for small and rural chemists.",
    },
    {
      name: "BW Healthcare World",
      date: "2026",
      url: "https://www.bwhealthcareworld.com/article/up-mandates-hospitals-to-disclose-medicine-purchase-and-selling-prices-636738",
      note: "Reported the UP directive for hospitals to disclose medicine purchase (PTR) and selling (PTC) prices.",
    },
    {
      name: "TeamLease RegTech",
      date: "12 October 2026",
      url: "https://teamleaseregtech.com/updates/article/60280/fsdaup-directs-every-retail-pharmacy-to-run-a-public-website/",
      note: "Regulatory summary reporting that retail pharmacies must run a public website and listing PTR/PTC disclosure (differs from most other reports for standalone retail stores).",
    },
    {
      name: "Amar Ujala (Lucknow)",
      date: "26 November 2026",
      url: "https://www.amarujala.com/lucknow/up-license-to-be-cancelled-if-purchase-and-sale-prices-of-medicines-are-not-disclosed-within-seven-days-fsda-2026-11-26",
      note: "Statewide inspection of 381 hospital pharmacies across 64 districts with a 7-day compliance window.",
    },
    {
      name: "Amar Ujala (Amroha)",
      date: "2 December 2026",
      url: "https://www.amarujala.com/uttar-pradesh/amroha/notices-issued-to-34-private-hospitals-for-failing-to-display-qr-codes-at-their-pharmacies-jpnagar-news-c-284-1-jpn1023-179118-2026-12-02",
      note: "Local report on notices issued to 34 private hospitals in Amroha over missing pharmacy QR codes.",
    },
    {
      name: "Amar Ujala (Amroha)",
      date: "11 December 2026",
      url: "https://www.amarujala.com/uttar-pradesh/amroha/action-will-be-taken-against-45-medical-store-operators-for-failing-to-display-qr-codes-at-hospital-pharmacies-jpnagar-news-c-284-1-jpn1023-179802-2026-12-11",
      note: "Follow-up inspection report covering 52 medical stores/hospital-attached pharmacies found without QR codes (7 complied, 45 operators facing further warning or action).",
    },
  ],
};
