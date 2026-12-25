import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { AlertTriangle, CheckSquare, ExternalLink, FileText, MessageCircle, QrCode } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { PHARMACY_RULE } from "@/data/pharmacyRule";
import { SITE } from "@/data/site";

// Self-hosted variable woff2 avoids Turbopack's next/font/google multi-weight query bug on Vercel.
const notoDevanagari = localFont({
  src: "./noto-sans-devanagari.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["Inter", "system-ui", "sans-serif"],
});

const PAGE_URL = `${SITE.url}/up-fsda-medical-store-website-hindi`;
const PAGE_TITLE = "यूपी एफएसडीए मेडिकल स्टोर वेबसाइट नियम | Warsi WebWorks";
const PAGE_DESC =
  "प्रेस रिपोर्टों के अनुसार यूपी में मेडिकल स्टोर और अस्पताल फार्मेसी वेबसाइट, क्यूआर कोड, जरूरी जानकारी व अमरोहा कार्रवाई की सरल हिंदी गाइड।";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      en: "/blog/up-fsda-pharmacy-website-rule-2026",
      hi: "/up-fsda-medical-store-website-hindi",
      "x-default": "/blog/up-fsda-pharmacy-website-rule-2026",
    },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: SITE.name,
    locale: "hi_IN",
    type: "article",
    publishedTime: `${PHARMACY_RULE.lastCheckedIso}T00:00:00.000Z`,
    modifiedTime: `${PHARMACY_RULE.lastCheckedIso}T00:00:00.000Z`,
    authors: [SITE.founderName],
    images: [
      {
        url: `${SITE.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "यूपी एफएसडीए मेडिकल स्टोर और अस्पताल फार्मेसी वेबसाइट नियम",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: [`${SITE.url}/og-image.png`],
  },
};

const categoryLabelHi: Record<"retail" | "hospital" | "both", string> = {
  retail: "मेडिकल स्टोर",
  hospital: "अस्पताल फार्मेसी",
  both: "दोनों के लिए",
};

const requirementLabelsHi = [
  {
    item: "ड्रग लाइसेंस नंबर, लाइसेंस धारक का नाम और दुकान/परिसर का पता",
    medicalStore: "हाँ",
    hospitalPharmacy: "हाँ",
  },
  {
    item: "रजिस्टर्ड फार्मासिस्ट का नाम, रजिस्ट्रेशन नंबर और फोटो",
    medicalStore: "हाँ",
    hospitalPharmacy: "हाँ",
  },
  {
    item: "उपलब्ध दवाओं की स्टॉक लिस्ट (साप्ताहिक अपडेट)",
    medicalStore: "हाँ",
    hospitalPharmacy: "हाँ",
  },
  {
    item: "काउंटर पर वेबसाइट लिंक और स्कैन करने लायक क्यूआर कोड (QR Code)",
    medicalStore: "हाँ",
    hospitalPharmacy: "हाँ",
  },
  {
    item: "कंपनी (Manufacturer), ब्रांड, जेनेरिक नाम, खरीद मूल्य (PTR) और मरीज का बिक्री मूल्य (PTC)",
    medicalStore: "रिपोर्टों में मतभेद — ज्यादातर 'नहीं', TeamLease ने 'हाँ' लिखा",
    hospitalPharmacy: "हाँ",
  },
];

const checklistLabelsHi: Record<string, string> = {
  "signed-order": "जिले के ड्रग इंस्पेक्टर से हस्ताक्षरित आदेश की कॉपी मांगकर स्थानीय नियम और प्रारूप पक्का कर लें",
  "domain-ssl": "अपने नियंत्रण वाले भरोसेमंद डोमेन पर HTTPS के साथ सार्वजनिक वेबसाइट लाइव रखें",
  "licence-details": "सही ड्रग लाइसेंस नंबर, लाइसेंस धारक का नाम और दुकान/परिसर का पता साफ-साफ लिखें",
  "pharmacist-profile": "रजिस्टर्ड फार्मासिस्ट का नाम, रजिस्ट्रेशन नंबर और ताजा फोटो लगाएं",
  "weekly-stock": "हर हफ्ते स्टॉक लिस्ट अपडेट करने और 'आखिरी अपडेट' तारीख दिखाने की प्रक्रिया तय करें",
  "qr-poster": "अपनी लाइव वेबसाइट खोलने वाला साफ QR कोड पोस्टर प्रिंट करके काउंटर पर लगाएं",
  "retail-ptr-ptc-check": "ड्रग इंस्पेक्टर से पुष्टि करें कि आपके रिटेल मेडिकल स्टोर पर PTR और PTC कॉलम लागू होते हैं या नहीं",
  "hospital-price-list": "अस्पताल फार्मेसी के लिए कंपनी, ब्रांड, जेनेरिक नाम, खरीद मूल्य (PTR) और मरीज मूल्य (PTC) प्रकाशित करें",
};

const enforcementSummariesHi = [
  "लखनऊ सहित 64 जिलों में 381 अस्पताल फार्मेसियों की जांच की रिपोर्ट आई; जहां दवाओं के खरीद-बिक्री मूल्य नहीं दिखाए गए थे, उन्हें 7 दिन में जवाब/प्रदर्शन का नोटिस दिया गया और लाइसेंस निलंबन या निरस्तीकरण की चेतावनी दी गई।",
  "अमरोहा जिले में 34 निजी अस्पतालों को अपनी फार्मेसी पर क्यूआर कोड (QR Code) न लगाने के कारण नोटिस जारी किए जाने की रिपोर्ट प्रकाशित हुई।",
  "अमरोहा में मेडिकल स्टोर और अस्पताल से जुड़ी फार्मेसियों की जांच में 52 जगहों पर क्यूआर कोड नहीं मिले; 7 ने लगा लिया और 45 मेडिकल स्टोर संचालकों पर आगे की कार्रवाई/चेतावनी की रिपोर्ट आई।",
];

const faqs = [
  {
    q: "क्या इस नियम से दवाओं के दाम सरकार तय कर रही है या ऑनलाइन बिक्री जरूरी है?",
    a: "प्रेस रिपोर्टों के अनुसार यह केवल जानकारी और पारदर्शिता (disclosure) का नियम है। इससे दवाओं के दाम तय नहीं होते और न ही ऑनलाइन दवा बेचने की अनिवार्यता है। दवाओं के दाम पर पहले से लागू DPCO/NPPA के नियम वैसे ही जारी रहते हैं।",
  },
  {
    q: "क्या हर साधारण मेडिकल स्टोर को भी PTR और PTC वेबसाइट पर दिखाना होगा?",
    a: "इस बात पर प्रेस रिपोर्टों में एकमत नहीं है। ज्यादातर रिपोर्टों ने PTR/PTC की शर्त केवल अस्पताल फार्मेसियों के लिए बताई है, जबकि TeamLease RegTech की 12 अक्टूबर 2026 की रिपोर्ट में रिटेल मेडिकल स्टोर के लिए भी इसका जिक्र है। इसलिए पक्की जानकारी अपने जिले के ड्रग इंस्पेक्टर से ही लें।",
  },
  {
    q: "क्या इस आदेश का सही सर्कुलर नंबर पक्का हो चुका है?",
    a: "अभी नहीं। कई प्रेस और वेंडर रिपोर्टों में FSDA/OC/2026-27/3208 लिखा गया है, जबकि एक वेंडर ने Order No. 838 का जिक्र किया है। जब तक आप अपने जिले के ड्रग इंस्पेक्टर से हस्ताक्षरित आदेश की कॉपी नहीं देख लेते, तब तक किसी भी नंबर को अंतिम न मानें।",
  },
  {
    q: "क्या मेडिकल स्टोर और अस्पताल फार्मेसी एक ही लाइसेंस या स्टॉक लिस्ट इस्तेमाल कर सकते हैं?",
    a: "इसके बारे में हमें कोई आधिकारिक स्रोत नहीं मिला है, इसलिए हम इस पर कोई सलाह या दावा नहीं करते। ड्रग लाइसेंस किसी खास परिसर के लिए जारी होता है, इसलिए अपने जिले के ड्रग इंस्पेक्टर से लिखित में पुष्टि जरूर करें।",
  },
];

export default function UpFsdaHindiGuidePage() {
  const whatsappHref = `${SITE.whatsappUrl}?text=${encodeURIComponent(
    "नमस्ते, मुझे UP FSDA फार्मेसी / अस्पताल वेबसाइट के बारे में जानकारी चाहिए।"
  )}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${PAGE_URL}#article`,
      "headline": PAGE_TITLE,
      "description": PAGE_DESC,
      "inLanguage": "hi",
      "image": `${SITE.url}/og-image.png`,
      "datePublished": PHARMACY_RULE.lastCheckedIso,
      "dateModified": PHARMACY_RULE.lastCheckedIso,
      "author": { "@id": SITE.founderId },
      "publisher": { "@id": SITE.orgId },
      "isPartOf": { "@id": SITE.websiteId },
      "mainEntityOfPage": PAGE_URL,
      "url": PAGE_URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a,
        },
      })),
    },
  ];

  return (
    <main className="pt-32 pb-20 bg-base min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <Breadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: "UP FSDA Hindi Guide", url: "/up-fsda-medical-store-website-hindi" },
          ]}
        />

        <article lang="hi" className={notoDevanagari.className}>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="text-xs font-semibold tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full">
              हिंदी गाइड • आखिरी जांच: {PHARMACY_RULE.lastChecked}
            </span>
            <Link
              href="/blog/up-fsda-pharmacy-website-rule-2026"
              hrefLang="en"
              className="text-sm font-semibold text-accent hover:text-accent-hover underline underline-offset-4"
            >
              Read in English &rarr;
            </Link>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-text-primary tracking-tight mb-6 leading-snug">
            यूपी एफएसडीए मेडिकल स्टोर और अस्पताल फार्मेसी वेबसाइट नियम
          </h1>

          {/* 40-60 word direct answer */}
          <p className="text-lg md:text-xl text-text-body leading-relaxed mb-8">
            प्रेस रिपोर्टों के अनुसार, उत्तर प्रदेश खाद्य सुरक्षा एवं औषधि प्रशासन (UP FSDA) ने{" "}
            {PHARMACY_RULE.reportedOrderDate} को राज्य के मेडिकल स्टोर और अस्पताल फार्मेसियों से{" "}
            {PHARMACY_RULE.reportedEffectiveDate} से अपनी सार्वजनिक वेबसाइट चलाने और काउंटर पर क्यूआर कोड
            (QR Code) लगाने को कहा है। वेबसाइट पर लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक की जानकारी देनी
            होती है, जबकि अस्पताल फार्मेसियों के लिए PTR/PTC मूल्य भी बताए गए हैं।
          </p>

          {/* Disclaimer */}
          <div className="bg-surface border border-border-subtle border-l-4 border-l-accent rounded-r-[12px] p-5 mb-12 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-text-body leading-relaxed">
              <p className="font-semibold text-text-primary mb-1">जरूरी सूचना (प्रेस रिपोर्टों के आधार पर)</p>
              <p>
                {SITE.name} एक निजी सॉफ्टवेयर कंपनी है और यूपी एफएसडीए से इसका कोई सरकारी संबंध नहीं है। यह
                जानकारी केवल मार्गदर्शन के लिए है, कानूनी सलाह नहीं। किसी भी कदम से पहले अपने जिले के ड्रग
                इंस्पेक्टर (Drug Inspector) से मूल हस्ताक्षरित आदेश लेकर पुष्टि जरूर करें।
              </p>
            </div>
          </div>

          {/* Quick Action Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
            <Link
              href="/tools/pharmacy-qr-poster"
              className="flex items-start gap-3 bg-card border border-border-subtle hover:border-accent/40 rounded-[12px] p-5 transition-colors"
            >
              <QrCode className="w-5 h-5 text-accent shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-bold text-text-primary mb-1">मुफ्त A4 क्यूआर कोड पोस्टर बनाएं</p>
                <p className="text-sm text-text-muted">काउंटर के लिए प्रिंटेबल QR पोस्टर और चेकलिस्ट — सब ब्राउज़र में।</p>
              </div>
            </Link>
            <Link
              href="/blog/ptr-ptc-mrp-hospital-medicine-price"
              className="flex items-start gap-3 bg-card border border-border-subtle hover:border-accent/40 rounded-[12px] p-5 transition-colors"
            >
              <FileText className="w-5 h-5 text-accent shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-bold text-text-primary mb-1">PTR, PTC और MRP को आसान भाषा में समझें</p>
                <p className="text-sm text-text-muted">उदाहरण तालिका के साथ अस्पताल दवा मूल्य सूची का प्रारूप।</p>
              </div>
            </Link>
          </div>

          {/* Requirements Table */}
          <section className="mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              वेबसाइट पर क्या जानकारी दिखानी होती है?
            </h2>
            <p className="text-text-body mb-6 leading-relaxed">
              नीचे दी गई सूची प्रेस रिपोर्टों के आधार पर तैयार की गई है। मुरादाबाद, अमरोहा, रामपुर और संभल के
              सभी मेडिकल स्टोर व अस्पताल संचालकों को सलाह है कि अंतिम सूची अपने ड्रग इंस्पेक्टर से मिलाकर तय करें।
            </p>
            <div className="overflow-x-auto bg-card border border-border-subtle rounded-[12px]">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface">
                    <th className="p-4 text-sm font-bold text-text-primary">जानकारी / शर्त</th>
                    <th className="p-4 text-sm font-bold text-text-primary">मेडिकल स्टोर (रिटेल)</th>
                    <th className="p-4 text-sm font-bold text-text-primary">अस्पताल फार्मेसी</th>
                  </tr>
                </thead>
                <tbody>
                  {PHARMACY_RULE.requirements.map((row, idx) => {
                    const hi = requirementLabelsHi[idx];
                    return (
                      <tr key={row.item} className="border-b border-border-subtle last:border-b-0 align-top">
                        <td className="p-4 text-sm text-text-body leading-relaxed">
                          <span className="font-medium text-text-primary">{hi ? hi.item : row.item}</span>
                        </td>
                        <td className="p-4 text-sm text-text-body leading-relaxed">
                          {hi ? hi.medicalStore : row.medicalStore}
                        </td>
                        <td className="p-4 text-sm text-text-body leading-relaxed">
                          {hi ? hi.hospitalPharmacy : row.hospitalPharmacy}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Checklist */}
          <section className="mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              शुरू करने से पहले छोटी चेकलिस्ट
            </h2>
            <p className="text-text-body mb-6 leading-relaxed">
              किसी भी वेबसाइट वाले को काम देने से पहले इन जरूरी चीजों की तैयारी कर लें:
            </p>
            <ul className="space-y-3">
              {PHARMACY_RULE.checklist.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 bg-card border border-border-subtle rounded-[10px] p-4"
                >
                  <CheckSquare className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm md:text-base text-text-body leading-relaxed">
                      {checklistLabelsHi[item.id] ?? item.label}
                    </p>
                    <span className="inline-block mt-1 text-xs font-medium text-text-muted">
                      लागू: {categoryLabelHi[item.category]}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Enforcement Reports */}
          <section className="mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
              अमरोहा और उत्तर प्रदेश से हाल की जांच रिपोर्टें
            </h2>
            <p className="text-text-body mb-6 leading-relaxed">
              प्रेस रिपोर्टों के मुताबिक मुरादाबाद के पास के जिलों में भी जांच और नोटिस शुरू हो चुके हैं:
            </p>
            <div className="space-y-4">
              {PHARMACY_RULE.enforcementReports.map((report, idx) => (
                <div
                  key={report.sourceUrl}
                  className="bg-card border border-border-subtle rounded-[12px] p-5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted mb-2">
                    <span className="font-semibold text-accent">{report.date}</span>
                    <span aria-hidden="true">•</span>
                    <span>{report.area}</span>
                  </div>
                  <p className="text-sm md:text-base text-text-body leading-relaxed mb-3">
                    {enforcementSummariesHi[idx] ?? report.summary}
                  </p>
                  <a
                    href={report.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                  >
                    स्रोत पढ़ें: {report.sourceName}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* What is unclear */}
          <section className="mb-14 bg-surface border border-border-subtle rounded-[12px] p-6 md:p-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4">क्या अभी स्पष्ट नहीं है?</h2>
            <ul className="space-y-4 text-sm md:text-base text-text-body leading-relaxed list-disc pl-5">
              <li>
                <strong className="text-text-primary">सर्कुलर नंबर को लेकर अंतर:</strong> प्रेस और वेंडर
                रिपोर्टों में आमतौर पर <span className="font-medium">FSDA/OC/2026-27/3208</span> लिखा गया है,
                जबकि एक वेंडर ने <span className="font-medium">Order No. 838</span> का जिक्र किया है। बिना
                ड्रग इंस्पेक्टर से असली आदेश देखे किसी भी नंबर को पक्का न मानें।
              </li>
              <li>
                <strong className="text-text-primary">रिटेल मेडिकल स्टोर के लिए PTR/PTC:</strong> ज्यादातर
                रिपोर्टों में खरीद मूल्य (PTR) और बिक्री मूल्य (PTC) केवल अस्पताल फार्मेसियों के लिए बताए गए हैं,
                पर TeamLease RegTech की रिपोर्ट ने इसे रिटेल स्टोर पर भी लागू बताया है।
              </li>
              <li>
                <strong className="text-text-primary">UPCDA की आपत्ति:</strong> Pharmabiz (13 अक्टूबर 2026) के
                अनुसार उत्तर प्रदेश केमिस्ट्स एंड ड्रगिस्ट्स एसोसिएशन (UPCDA) ने छोटे व ग्रामीण केमिस्टों के खर्च
                और व्यावहारिक दिक्कतों पर चिंता जताई है। आगे नियम में बदलाव संभव है, इसलिए समय-समय पर जानकारी
                ताजा करते रहें।
              </li>
              <li>
                <strong className="text-text-primary">टेलीमेडिसिन अलग विषय है:</strong> ऑनलाइन डॉक्टर परामर्श
                (telemedicine) इस कथित आदेश का हिस्सा नहीं है; उसके लिए भारत सरकार के 2020 के राष्ट्रीय
                टेलीमेडिसिन दिशानिर्देश अलग से लागू होते हैं।
              </li>
              <li>
                <strong className="text-text-primary">लाइसेंस या स्टॉक साझा करने पर कोई दावा नहीं:</strong>{" "}
                ड्रग लाइसेंस किसी विशेष परिसर (premises) के लिए मिलता है। मेडिकल स्टोर और अस्पताल फार्मेसी के
                लाइसेंस या स्टॉक साझा करने पर हमें कोई विश्वसनीय स्रोत नहीं मिला है — हम इस बारे में कोई दावा या
                सलाह नहीं देते।
              </li>
            </ul>
          </section>

          {/* FAQs */}
          <section className="mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-6">
              अक्सर पूछे जाने वाले सवाल (FAQ)
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-card border border-border-subtle rounded-[12px] p-6">
                  <h3 className="text-lg font-bold text-text-primary mb-2">{faq.q}</h3>
                  <p className="text-sm md:text-base text-text-body leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sources */}
          <section className="mb-14 border-t border-border-subtle pt-10">
            <h2 className="text-xl font-bold text-text-primary mb-4">प्रेस रिपोर्टों के स्रोत</h2>
            <p className="text-xs text-text-muted mb-4">आखिरी जांच: {PHARMACY_RULE.lastChecked}</p>
            <ul className="space-y-3 text-sm text-text-body">
              {PHARMACY_RULE.sources.map((src) => (
                <li key={src.url} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent hover:text-accent-hover inline-flex items-center gap-1"
                  >
                    {src.name} ({src.date})
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <span className="text-text-muted">— {src.note}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Managed Website Packages */}
          <section className="mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
              हमारी मैनेज्ड वेबसाइट सेवाएं
            </h2>
            <p className="text-sm md:text-base text-text-body leading-relaxed mb-6">
              साप्ताहिक Excel/CSV स्टॉक अपडेट हमारी टीम खुद हाथ से फॉर्मेट करके वेबसाइट पर डालती है — बस
              अपनी फाइल WhatsApp या ईमेल पर भेज दें। कोई सेल्फ-सर्विस अपलोड पोर्टल अभी उपलब्ध नहीं है।
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/hospital-pharmacy-website"
                className="bg-card border border-border-subtle hover:border-accent/40 rounded-[12px] p-5 transition-colors"
              >
                <p className="text-xs font-semibold text-accent mb-1">
                  शुरुआत: {SITE.pricing.hospitalPharmacy.from} से
                </p>
                <p className="text-lg font-bold text-text-primary mb-1">अस्पताल फार्मेसी वेबसाइट (PTR/PTC)</p>
                <p className="text-sm text-text-muted">
                  कंपनी, ब्रांड, जेनेरिक, PTR/PTC सूची, QR पोस्टर और वैकल्पिक साप्ताहिक अपडेट सेवा।
                </p>
              </Link>
              <Link
                href="/website-development-for-pharmacies"
                className="bg-card border border-border-subtle hover:border-accent/40 rounded-[12px] p-5 transition-colors"
              >
                <p className="text-xs font-semibold text-accent mb-1">
                  शुरुआत: {SITE.pricing.pharmacy.from} से
                </p>
                <p className="text-lg font-bold text-text-primary mb-1">मेडिकल स्टोर वेबसाइट</p>
                <p className="text-sm text-text-muted">
                  लाइसेंस विवरण, फार्मासिस्ट प्रोफाइल, स्टॉक लिस्ट, QR पोस्टर और सीधी मानवीय सहायता।
                </p>
              </Link>
            </div>
          </section>

          {/* CTA */}
          <section className="bg-card border border-border-subtle rounded-[16px] p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3">
              मुरादाबाद, अमरोहा, रामपुर या संभल में वेबसाइट बनवानी है?
            </h2>
            <p className="text-text-body leading-relaxed mb-6 max-w-2xl mx-auto">
              अपने मेडिकल स्टोर या अस्पताल फार्मेसी के लिए साफ, मोबाइल-फ्रेंडली वेबसाइट और प्रिंटेबल QR कोड के
              बारे में सीधे बात करें। हम {SITE.address.display} ({SITE.address.note}) से {SITE.hours.display}{" "}
              के बीच काम करते हैं।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold px-7 py-3.5 rounded-[8px] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp पर पूछें
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-surface border border-border-subtle hover:border-accent text-text-primary font-bold px-7 py-3.5 rounded-[8px] transition-colors"
              >
                संपर्क फॉर्म खोलें
              </Link>
            </div>
            <p className="mt-6 text-xs text-text-muted">
              अन्य गाइड:{" "}
              <Link href="/blog/up-fsda-pharmacy-website-rule-2026" className="text-accent hover:underline">
                English Rule Guide
              </Link>{" "}
              •{" "}
              <Link href="/blog/ptr-ptc-mrp-hospital-medicine-price" className="text-accent hover:underline">
                PTR/PTC/MRP Explained
              </Link>{" "}
              •{" "}
              <Link href="/tools/pharmacy-qr-poster" className="text-accent hover:underline">
                Free QR Poster Tool
              </Link>
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
