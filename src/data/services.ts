import { SITE } from "./site";

export const cityData: Record<string, { name: string, region: string, state: string, population: string, industry: string }> = {
  "moradabad": { name: "Moradabad", region: "Western UP", state: "Uttar Pradesh", population: "900,000+", industry: "brass export and large-scale manufacturing" },
  "rampur": { name: "Rampur", region: "Rohilkhand", state: "Uttar Pradesh", population: "300,000+", industry: "textile manufacturing and agriculture" },
  "sambhal": { name: "Sambhal", region: "Western UP", state: "Uttar Pradesh", population: "220,000+", industry: "handicrafts and specialized local enterprise" },
  "amroha": { name: "Amroha", region: "Western UP", state: "Uttar Pradesh", population: "200,000+", industry: "woodwork, manufacturing, and agriculture" },
  "bijnor": { name: "Bijnor", region: "Western UP", state: "Uttar Pradesh", population: "100,000+", industry: "sugar processing and heavy agriculture" },
  "kashipur": { name: "Kashipur", region: "Uttarakhand foothills", state: "Uttarakhand", population: "120,000+", industry: "paper, chemical, and industrial manufacturing" },
  "rudrapur": { name: "Rudrapur", region: "Uttarakhand SIDCUL", state: "Uttarakhand", population: "150,000+", industry: "automotive and corporate industrial manufacturing" },
  "bareilly": { name: "Bareilly", region: "Rohilkhand", state: "Uttar Pradesh", population: "900,000+", industry: "furniture, commercial trade, and retail" },
  "haldwani": { name: "Haldwani", region: "Kumaon gateway, Uttarakhand", state: "Uttarakhand", population: "250,000+", industry: "commercial logistics and regional trading" },
  "gajraula": { name: "Gajraula", region: "NH24 corridor", state: "Uttar Pradesh", population: "50,000+", industry: "chemical and heavy industrial manufacturing" },
  "chandausi": { name: "Chandausi", region: "Western UP", state: "Uttar Pradesh", population: "110,000+", industry: "agricultural export and wholesale trading" },
  "bilari": { name: "Bilari", region: "Moradabad district", state: "Uttar Pradesh", population: "40,000+", industry: "agricultural implements and local retail" },
  "thakurdwara": { name: "Thakurdwara", region: "Moradabad district", state: "Uttar Pradesh", population: "45,000+", industry: "agriculture and localized retail" },
  "joya": { name: "Joya", region: "Amroha district", state: "Uttar Pradesh", population: "20,000+", industry: "local business and corridor trade" },
  "hasanpur": { name: "Hasanpur", region: "Amroha district", state: "Uttar Pradesh", population: "60,000+", industry: "retail distribution and agriculture" }
};

export const cities = Object.keys(cityData);

export function getSpintax(seed: string, options: string[]) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % options.length;
  return options[index];
}

export const descriptions = {
  "website-development": [
    "Work with website developers serving {city}. We build fast, SEO-ready custom websites for industrial and commercial businesses.",
    "Need custom website development in {city}? We build maintainable, conversion-focused websites tailored to your B2B or B2C goals.",
    "A technical web agency serving {city}, delivering React and Next.js websites built for speed, accessibility, and search visibility."
  ],
  "ecommerce-development": [
    "From B2B wholesale portals to D2C storefronts, we build ecommerce platforms in {city} designed to integrate cleanly with your operations.",
    "Launch your online storefront with ecommerce developers serving {city}, using headless Shopify or custom React architectures.",
    "Build a mobile-first ecommerce store in {city} structured for growing product catalogs and clear checkout flows."
  ],
  "react-development": [
    "Looking for React developers serving {city}? We build interactive user interfaces with structured state management and TypeScript.",
    "Move your web application forward with React engineering in {city}, focused on maintainable single-page apps and dashboards.",
    "We provide React development services in {city}, creating responsive, component-based frontends designed for steady performance."
  ],
  "nextjs-development": [
    "Our Next.js developers serving {city} build fast, SEO-friendly web applications engineered around Core Web Vitals best practices.",
    "Build modern web platforms with Next.js engineering in {city}, using SSR and SSG rendering for fast initial page loads.",
    "Reach customers in {city} with a custom Next.js application featuring clean technical SEO and global CDN deployment."
  ],
  "mobile-app-development": [
    "We build React Native applications serving {city} for both iOS and Android, with offline-friendly data handling where needed.",
    "Turn your software requirements into a cross-platform mobile app in {city} built for usability and long-term maintenance.",
    "Expand onto mobile with React Native developers serving {city}, shipping iOS and Android apps from one shared codebase."
  ],
  "seo-services": [
    "Improve search visibility with technical SEO services in {city}, covering technical audits, structured data, and content architecture.",
    "Grow organic reach in {city} with practical local SEO, Core Web Vitals improvements, and clean JSON-LD schema markup.",
    "Our technical SEO services in {city} focus on crawlability, indexation, and search-intent content for B2B and local queries."
  ],
  "shopify-development": [
    "Build or extend your online store with Shopify developers serving {city}, including custom themes and tailored integrations.",
    "Looking for headless Shopify development in {city}? We build fast storefront experiences paired with Shopify's checkout.",
    "Migrate to Shopify or launch from scratch with developers serving {city}, covering catalog setup, theme work, and integrations."
  ],
  "wordpress-development": [
    "Upgrade your site with custom WordPress development in {city}, using lightweight code instead of bloated pre-built themes.",
    "Need WooCommerce developers serving {city}? We build maintainable online stores where you retain full control of your data.",
    "Combine the familiar WordPress editor with a fast React or Next.js frontend through headless WordPress development in {city}."
  ]
};

interface ServiceDetail {
  title: string;
  h1: string;
  tagline: string;
  priceRange: string;
  deliverables: string[];
  process: { step: string; detail: string }[];
  specificFaqs: { q: string; a: string }[];
  features: string[];
  benefits: string[];
  extendedOverview: string;
  methodology: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  industryApplications: string;
}

export const baseServices: Record<string, ServiceDetail> = {
  "website-development": {
    title: "Website Development",
    h1: "Enterprise-Grade Website Development in",
    tagline: "Custom web platforms built for performance, usability, and lead generation.",
    priceRange: SITE.pricing.business.range,
    deliverables: [
      "Responsive multi-page Next.js business website (Home, About, Services, Contact, and legal pages)",
      "Mobile-first UI design with accessible labels, clean typography, and clear CTAs",
      "Inquiry form with spam protection, WhatsApp direct link, and GA4 conversion event hooks",
      "On-page technical SEO setup: metadata, canonical URLs, sitemap entry, and JSON-LD schema",
      "Vercel deployment, domain setup, SSL configuration, and full source-code handover",
    ],
    process: [
      { step: "1. Discovery & Page Outline", detail: "Confirm your Moradabad business goals, buyer questions, service list, and required inquiry channels." },
      { step: "2. Wireframes & Visual Direction", detail: "Draft page structure and mobile-first layouts so decision makers can review copy and CTAs before coding." },
      { step: "3. Next.js Build & Form Integration", detail: "Develop server-rendered pages in TypeScript and wire contact, WhatsApp, and phone enquiry tracking." },
      { step: "4. QA, Launch & Handover", detail: "Check mobile layout, metadata, schema, and live form delivery before launching with repository ownership." },
    ],
    specificFaqs: [
      { q: "How much does a custom business website cost in Moradabad?", a: `A custom business website typically starts in the ${SITE.pricing.business.range} range, depending on page count, copy readiness, and custom integrations.` },
      { q: "Are domain, hosting, and maintenance included?", a: `Domain (${SITE.pricing.domainYearly}) and hosting (${SITE.pricing.hostingYearly}) are billed transparently in your name. Optional monthly maintenance is ${SITE.pricing.maintenanceMonthly}.` },
      { q: "Can we meet in Moradabad to plan the project?", a: `Yes. ${SITE.address.display} — ${SITE.address.note} during ${SITE.hours.display}, or we can coordinate over call and WhatsApp.` },
    ],
    features: [
      "Next.js & React-powered SPAs and Server-Side Rendered (SSR) architectures",
      "SEO-friendly structure designed around Core Web Vitals best practices",
      "Fast load times utilizing global Edge Network deployment",
      "Responsive UI/UX across mobile and desktop devices",
      "Custom Headless CMS integration (Sanity, Strapi) for seamless content management",
      "Automated CI/CD deployment pipelines utilizing Vercel or AWS infrastructure",
    ],
    benefits: [
      "Stronger technical search readiness through Core Web Vitals optimization",
      "Improved user experience and lower friction via faster page loads",
      "A scalable React architecture that simplifies future feature updates",
      "Reduced attack surface compared with heavily plugin-dependent monolithic setups",
    ],
    extendedOverview: `For businesses aiming for serious growth, a website is no longer a passive digital brochure—it is your most critical salesperson, operating 24/7/365. Many companies fall into the trap of purchasing inexpensive, generic templates built on outdated platforms like WordPress. While these seem cost-effective initially, they often suffer from plugin bloat, security maintenance overhead, and slow load times. When a prospective B2B client or consumer visits a slow, clunky website, it creates doubt about your business operations.

We take a custom engineering approach using modern web technologies—Next.js, React, Node.js, and TypeScript—suited for fast, maintainable business platforms.

By decoupling the frontend interface from the backend database (Headless Architecture), we can build faster loading experiences than plugin-heavy templates. Google uses Core Web Vitals (loading speed, interactivity, and visual stability) as part of its page experience signals, making performance an important part of technical SEO and user retention.

Furthermore, we focus on conversion architecture. We map out clear user journeys around what a procurement officer or retail customer needs to see to build trust, and structure the UI/UX to guide them toward the primary Call to Action (CTA)—whether that is submitting an RFQ, booking a consultation, or making a direct purchase.`,
    methodology: [
      { 
        title: "Phase 1: Deep Discovery & Technical Scoping", 
        desc: "We refuse to guess. We begin with a forensic analysis of your current digital footprint, your direct competitors, and your target audience's search intent. We conduct stakeholder interviews to understand your operational bottlenecks and define a strict technical scope that aligns perfectly with your revenue objectives." 
      },
      { 
        title: "Phase 2: UX/UI Prototyping & Conversion Architecture", 
        desc: "Before writing a single line of code, we design high-fidelity, interactive prototypes in Figma. This allows us to rigorously test user flows, map out logical information hierarchies for complex catalogs, and establish a premium visual identity that commands immediate authority in your sector." 
      },
      { 
        title: "Phase 3: React & Next.js Engineering", 
        desc: "Our senior developers translate the approved designs into a pixel-perfect, component-based React architecture. We implement strict TypeScript interfaces for code reliability, utilize Next.js for server-side rendering, and engineer custom API endpoints to connect your site with existing CRMs or ERP systems." 
      },
      { 
        title: "Phase 4: Core Web Vitals & SEO Optimization", 
        desc: "We optimize key assets—serving next-gen formats (WebP/AVIF), implementing code splitting, and adding accurate JSON-LD schema markup so search engines can reliably crawl and understand your content." 
      },
      { 
        title: "Phase 5: Rigorous QA & Edge Network Deployment", 
        desc: "We subject the platform to extreme load testing and cross-device QA. Once verified, we deploy the application to a global Edge Network (like Vercel), ensuring that your website loads instantaneously whether your client is browsing from New York, London, or locally." 
      }
    ],
    faqs: [
      { 
        q: "Why do you strongly advise against using WordPress for our corporate website?", 
        a: "WordPress was originally built as a simple blogging platform, not an enterprise software architecture. To make it function as a modern corporate site, it requires dozens of third-party plugins. This creates a bloated codebase that slows load times severely—damaging your SEO—and introduces constant security vulnerabilities. We use Next.js and React because they provide a highly secure, infinitely scalable, and lightning-fast foundation that acts as true proprietary software for your business, rather than a patched-together template." 
      },
      { 
        q: "How does site speed actually impact our lead generation and revenue?", 
        a: "Amazon famously calculated that a page load slowdown of just one second could cost them $1.6 billion in sales each year. In the B2B sector, procurement officers are evaluating multiple suppliers simultaneously. If your website takes 4 seconds to load and your competitor's takes 1 second, the user will abandon your site (bouncing) before seeing your products. Furthermore, Google penalizes slow websites. Speed is directly correlated with higher search rankings, lower bounce rates, and significantly higher conversion rates." 
      },
      { 
        q: "Will our internal team be able to update content without needing a developer?", 
        a: "Absolutely. While we build the frontend using complex React code, we integrate it with a 'Headless CMS' (Content Management System) like Sanity.io or Strapi. This provides your marketing or administrative team with an incredibly intuitive, secure dashboard where they can edit text, upload new products, and publish blogs seamlessly. When they hit 'publish', the site automatically rebuilds the static pages in the background without them ever touching a line of code." 
      },
      { 
        q: "Can you integrate the new website with our existing CRM, ERP, or inventory systems?", 
        a: "Yes. Because we engineer custom web applications rather than relying on closed-ecosystem templates, we can write custom API middleware to connect your website to virtually any modern software. Whether you need leads to flow directly into Salesforce, or you need product availability synced in real-time with your SAP ERP system, our engineering team can build the necessary secure data bridges." 
      },
      { 
        q: "How long does a typical custom web development project take from kickoff to launch?", 
        a: "A meticulously engineered, custom Next.js web application typically requires 6 to 10 weeks of dedicated development time. This timeframe ensures we do not cut corners on the UX design phase, allows for rigorous API integration testing, and provides ample time for comprehensive Core Web Vitals optimization before the public launch." 
      }
    ],
    industryApplications: "Our web architectures support businesses across multiple sectors. For manufacturing and export operations, we build B2B portals designed to manage large SKU catalogs cleanly. For the real estate sector, we build structured property listing platforms oriented around local SEO. For healthcare providers, we develop accessible, appointment-focused patient websites."
  },
  "ecommerce-development": {
    title: "Ecommerce Development",
    h1: "High-Performance Ecommerce Development in",
    tagline: "Scalable digital storefronts engineered to maximize Average Order Value and conversion rates.",
    priceRange: SITE.pricing.ecommerce.range,
    deliverables: [
      "Custom storefront built with Next.js or headless Shopify for desktop and mobile shoppers",
      "Structured product catalog with category filters, variants, specs, and SKU search",
      "Checkout and payment integration (Razorpay, Stripe, or UPI-ready gateways) plus shipping rules",
      "B2B quote/RFQ inquiry flow for wholesale manufacturers and brass exporters alongside D2C checkout",
      "GST-friendly order details, basic analytics events, and product/page metadata setup",
    ],
    process: [
      { step: "1. Catalog & Order Flow Mapping", detail: "Define SKU structure, pricing rules (retail vs wholesale MOQ), shipping zones, and payment gateway needs." },
      { step: "2. Storefront UX & Product Pages", detail: "Design category filters, spec tables, inquiry/RFQ forms, and mobile checkout to reduce friction." },
      { step: "3. Build, Payments & Testing", detail: "Implement storefront, cart, checkout webhooks, and test real payment sandboxes and email/WhatsApp alerts." },
      { step: "4. Launch & Operations Handover", detail: "Configure live keys, redirects if migrating, analytics tracking, and admin guide for managing products." },
    ],
    specificFaqs: [
      { q: "What is the typical budget for an ecommerce website in Moradabad?", a: `Custom ecommerce storefronts typically fall in the ${SITE.pricing.ecommerce.range} range. Complex B2B portals with custom ERP bridges fall under ${SITE.pricing.custom.range}.` },
      { q: "Can Moradabad exporters run a wholesale catalog without online prices?", a: "Yes. We build RFQ-first catalogs where international buyers browse collections, specs, and finish options and submit container or sample inquiries directly." },
      { q: "Which Indian payment gateways do you support?", a: "We integrate Razorpay and Stripe (supporting cards, UPI, and net banking) using hosted checkout flows so raw card data never touches your server." },
    ],
    features: [
      "Headless Shopify Plus & highly customized React/Next.js storefront architectures",
      "Complex B2B wholesale portal development featuring custom tiered pricing matrices",
      "Frictionless, mobile-optimized checkout flows designed to minimize cart abandonment",
      "Seamless real-time integration with ERPs (SAP, Oracle) and CRM software",
      "Advanced faceted search and programmatic SEO product catalog structures",
      "Global multi-currency, multi-language, and localized tax/duty calculation support",
    ],
    benefits: [
      "Drastically reduced cart abandonment rates via sub-second page transitions",
      "Increased Average Order Value (AOV) through intelligent, data-driven upsell algorithms",
      "Complete elimination of backend inventory desyncs via robust API middleware",
      "Future-proof scalability capable of handling massive Black Friday traffic spikes effortlessly",
    ],
    extendedOverview: `The threshold for success in digital commerce has never been higher. Consumers and B2B buyers have been conditioned by tech giants like Amazon to expect instantaneous page loads, hyper-intuitive product filtering, and absolutely frictionless checkout experiences. If your ecommerce platform stutters, forces unnecessary clicks, or displays inaccurate inventory, the modern buyer will abandon their cart without hesitation. Traditional monolithic ecommerce platforms often buckle under the weight of large catalogs, complex pricing rules, and high concurrent user traffic.

We solve this by engineering advanced Headless Ecommerce architectures. By entirely decoupling the frontend user interface (built with lightning-fast Next.js and React) from the backend commerce engine (such as Shopify Plus, BigCommerce, or a custom Node.js backend), we achieve performance metrics that are physically impossible on legacy systems. Your massive 50,000 SKU catalog can load in milliseconds, providing an "app-like" experience directly in the web browser. 

For B2B manufacturers and distributors, the complexities multiply. B2B commerce requires custom pricing tiers based on user login, complex Request for Quote (RFQ) workflows, strict Minimum Order Quantities (MOQs), and Net-30 payment terms. We engineer specialized B2B wholesale portals that handle these exact requirements. We build secure, gated ecosystems where your distributors can log in, view their negotiated pricing, and place bulk orders via quick-order grids—all while data syncs bi-directionally with your factory's ERP system in real-time.

Furthermore, an ecommerce site is only as valuable as the traffic it converts. We integrate advanced programmatic SEO strategies directly into the architecture of the store. By dynamically generating highly optimized category silos, dynamically filtering URLs, and injecting detailed Product Schema markup, we ensure that your exact products rank at the top of Google when high-intent buyers search for specific SKU numbers or highly technical product specifications.`,
    methodology: [
      { 
        title: "Phase 1: Commerce Architecture & Data Flow Mapping", 
        desc: "We begin by mapping the complex flow of your business data. We analyze how product information, inventory levels, pricing tiers, and customer data will securely move between your new Next.js frontend, your ecommerce backend (e.g., Shopify), and your internal ERP or warehouse management systems." 
      },
      { 
        title: "Phase 2: Conversion-Centric UI/UX Design", 
        desc: "Our design team creates high-fidelity prototypes focused relentlessly on removing purchasing friction. We design advanced faceted search interfaces, highly optimized mobile product pages, and streamlined checkout flows that build trust and push users toward conversion." 
      },
      { 
        title: "Phase 3: Headless Frontend Engineering", 
        desc: "We build the user-facing storefront using React and Next.js. This static-generation approach ensures that high-resolution product imagery and complex category pages load instantaneously, significantly reducing bounce rates and maximizing SEO crawlability." 
      },
      { 
        title: "Phase 4: Backend & API Middleware Integration", 
        desc: "Our backend engineers write the custom middleware required to handle complex business logic. This includes integrating PCI-compliant payment gateways, setting up automated shipping rate calculators, and ensuring your inventory syncs in real-time to prevent costly overselling." 
      },
      { 
        title: "Phase 5: Extreme Load Testing & Deployment", 
        desc: "Before launching, we run simulated traffic and load tests (such as peak sale scenarios) to identify bottlenecks and improve stability before deploying to a global Edge Network." 
      }
    ],
    faqs: [
      { 
        q: "What does 'Headless Ecommerce' actually mean, and why do I need it?", 
        a: "In traditional ecommerce (like standard Shopify or Magento), the 'head' (the frontend design the user sees) is tightly glued to the 'body' (the backend database and checkout logic). This makes the site rigid and slow as you add more products and plugins. 'Headless' severs this connection. We build a fast, custom frontend using Next.js and connect it to Shopify's backend via APIs, pairing custom frontend flexibility with Shopify's hosted checkout and inventory management." 
      },
      { 
        q: "Can you build a platform that handles both retail (B2C) and wholesale (B2B) simultaneously?", 
        a: "Yes. We frequently engineer unified architectures that serve both markets intelligently. Regular consumers see standard retail pricing. However, when an approved wholesale distributor logs in, the Next.js frontend dynamically re-renders the catalog to display their specific negotiated pricing tiers, bulk-order grids, and extended payment term options (like Net-30 invoicing)." 
      },
      { 
        q: "How do you handle very large catalogs with tens of thousands of SKUs?", 
        a: "Large catalogs destroy the performance of standard monolithic websites. We utilize advanced search services like Algolia or Typesense integrated into our Next.js architecture. This allows users to filter through 50,000+ SKUs by multiple complex facets (size, material, voltage, etc.) in milliseconds, without the page ever needing to reload." 
      },
      { 
        q: "Our factory uses SAP/Oracle/Custom ERP. Can the website talk to it?", 
        a: "Absolutely. A core part of our enterprise ecommerce service is building secure API middleware. We engineer automated data pipelines that pull live inventory from your ERP to display on the website, and push completed online orders directly back into your ERP for fulfillment, entirely eliminating manual data entry." 
      },
      { 
        q: "Is the platform secure enough to process credit cards directly?", 
        a: "We never store sensitive credit card data on your servers. We integrate directly with highly secure, PCI-DSS Level 1 compliant payment gateways (such as Stripe, Braintree, or Razorpay) using tokenization. This ensures maximum security for your customers and removes the immense liability of handling raw payment data from your business." 
      }
    ],
    industryApplications: "Our ecommerce engineering powers diverse industries. For automotive parts distributors, we build complex Year/Make/Model filtering systems capable of querying millions of data points instantly. For high-end fashion and D2C luxury brands, we create visually stunning, image-heavy headless storefronts that never compromise on speed. For heavy industrial manufacturers, we engineer secure B2B portals featuring robust Request for Quote (RFQ) pipelines and complex freight shipping calculators."
  },
  "react-development": {
    title: "React Development",
    h1: "Enterprise React Development & Engineering in",
    tagline: "Building highly complex, data-intensive web applications that scale effortlessly.",
    priceRange: SITE.pricing.custom.range,
    deliverables: [
      "Component-based React & TypeScript application frontend with clean folder architecture",
      "Role-aware dashboards, tables, filtering, and forms for internal ops or customer portals",
      "API integration layer (REST or GraphQL) with caching, loading, and error states",
      "Reusable UI component kit aligned to your design tokens and accessibility basics",
      "Git repository handover with local setup instructions and deployment configuration",
    ],
    process: [
      { step: "1. Functional Spec & Data Contracts", detail: "Document user roles, screens, edge states, and backend API payloads before frontend engineering begins." },
      { step: "2. Component System & Navigation", detail: "Set up TypeScript types, layout shell, routing, and reusable form/table primitives." },
      { step: "3. Feature Implementation & APIs", detail: "Build core workflows, client/server validation, state management, and error handling." },
      { step: "4. Review, Testing & Deployment", detail: "Verify responsive views, keyboard access, and build output before staging and production release." },
    ],
    specificFaqs: [
      { q: "When should a Moradabad business choose React over a standard website?", a: "Choose React when the product sits behind login—such as order trackers, dealer portals, inventory dashboards, or SaaS apps—rather than public SEO pages." },
      { q: "How much does custom React application development cost?", a: `Custom web apps and portals typically range from ${SITE.pricing.custom.range}, scoped by screens, roles, and backend integrations.` },
      { q: "Can you upgrade or clean up an existing React codebase?", a: "Yes. We review existing repos for slow re-renders, outdated dependencies, broken builds, and missing TypeScript safety before making targeted refactors." },
    ],
    features: [
      "Engineering of complex Single-Page Applications (SPAs) and Progressive Web Apps (PWAs)",
      "Advanced state management utilizing Redux Toolkit, Zustand, and React Query",
      "Rigorous performance optimization (useMemo, code-splitting, virtualized lists)",
      "Development of custom, reusable UI component libraries tailored to your brand",
      "Real-time bidirectional data visualization using WebSockets and GraphQL",
      "Comprehensive automated testing coverage using Jest, React Testing Library, and Cypress",
    ],
    benefits: [
      "App-like, instantaneous user experiences that drastically improve user retention",
      "Highly maintainable and modular codebases that accelerate future feature development",
      "The ability to handle immense, rapidly updating data streams without browser lag",
      "Seamless integration capabilities with any modern RESTful or GraphQL backend architecture",
    ],
    extendedOverview: `React has fundamentally changed the paradigm of software engineering on the web. Originally developed by Meta (Facebook) to handle the immense complexity of their newsfeed, it has become the gold standard for building highly interactive, scalable user interfaces. However, writing React code is easy; architecting an enterprise-grade React application that performs flawlessly under heavy data loads is incredibly difficult. Without senior-level engineering, React applications quickly devolve into tangled webs of unnecessary re-renders, bloated bundle sizes, and unmanageable state management.

Our digital engineering studio specializes in the deep, technical execution of React. We do not just build websites; we engineer complex web-based software. Whether you are a startup building a disruptive SaaS platform, a financial institution requiring a real-time trading dashboard, or a logistics company needing to track thousands of assets simultaneously, our React engineers deliver the highly performant architecture you require.

We approach React development with a strict software engineering mindset. We enforce rigorous TypeScript typing to catch errors at compile-time rather than run-time. We implement advanced data-fetching strategies using tools like React Query to handle complex server-state caching and background synchronization. For applications dealing with massive datasets, we implement virtualization and sophisticated memoization techniques to ensure that the browser's main thread is never blocked, maintaining a fluid 60 frames-per-second (FPS) interaction rate at all times. 

Furthermore, we believe in building long-term assets. We develop custom, atomic Design Systems and component libraries for our clients. This means your application isn't just a collection of pages, but a robust ecosystem of highly reusable, thoroughly tested UI components that ensure visual consistency and allow your team to rapidly iterate and deploy new features in the future.`,
    methodology: [
      { 
        title: "Phase 1: Systems Architecture & Tech Stack Selection", 
        desc: "We analyze your application's specific requirements to define the optimal stack. We determine the routing strategy, select the appropriate state management paradigm (e.g., Redux for complex global state vs. Zustand for lightweight state), and architect the API interaction layer." 
      },
      { 
        title: "Phase 2: Atomic Design System Construction", 
        desc: "We build a bespoke, highly reusable component library from the ground up using TailwindCSS or Styled Components. We establish strict Storybook documentation, ensuring every button, modal, and input field is perfectly standardized and easily reusable across the entire application." 
      },
      { 
        title: "Phase 3: Core Component Engineering", 
        desc: "Our React engineers build the core application logic using functional components, custom Hooks for logic abstraction, and TypeScript interfaces to catch type issues early and keep the codebase maintainable." 
      },
      { 
        title: "Phase 4: API Integration & State Management", 
        desc: "We integrate your backend services (REST or GraphQL) using advanced caching libraries like React Query. This ensures data is fetched efficiently, stale data is revalidated in the background, and optimistic UI updates make the application feel instantaneously responsive." 
      },
      { 
        title: "Phase 5: Profiling & Automated Testing", 
        desc: "We meticulously profile the application using React DevTools to identify and eliminate unnecessary render cycles. Simultaneously, we write extensive unit tests with Jest and end-to-end integration tests with Cypress, ensuring the application is robust and safe for continuous deployment." 
      }
    ],
    faqs: [
      { 
        q: "Why is React considered superior to traditional web development methods like jQuery?", 
        a: "Traditional methods require manual manipulation of the browser's Document Object Model (DOM), which is slow, highly prone to bugs, and difficult to maintain as an application grows. React introduces a 'Virtual DOM'. It calculates the absolute minimum number of changes needed to update the UI and applies them in one rapid batch. Furthermore, React's component-based architecture allows engineers to build complex UIs from small, isolated, and highly testable pieces of code." 
      },
      { 
        q: "How do you ensure a large React application doesn't become slow over time?", 
        a: "Performance degradation in React is almost always caused by 'prop-drilling' and unnecessary re-renders. We prevent this by architecting intelligent state management systems, aggressively utilizing memoization techniques (React.memo, useMemo), and implementing code-splitting. Code-splitting ensures that a user only downloads the specific JavaScript required for the page they are currently viewing, rather than the entire massive application." 
      },
      { 
        q: "Can you migrate our legacy monolithic application to a modern React frontend?", 
        a: "Yes. This is a common enterprise requirement. We employ a 'strangler fig' migration strategy. We can gradually replace specific views or features of your legacy application with new React components, eventually decoupling the frontend entirely from your legacy backend without requiring massive, risky downtime." 
      },
      { 
        q: "Is React suitable for regulated environments like banking or healthcare?", 
        a: "React is a UI library; overall security and compliance depend on how the full system, backend, hosting, and processes are built. We apply standard web security practices—such as Content Security Policies (CSP), HttpOnly session cookies, and data sanitization against Cross-Site Scripting (XSS)—to support applications with stricter security requirements." 
      },
      { 
        q: "Do you use Redux for all React projects?", 
        a: "No. While Redux is incredibly powerful for massive, enterprise-scale state management, it introduces significant boilerplate code. For many modern applications, we prefer using React Query to manage server state (data from APIs) and lighter libraries like Zustand or native React Context to manage UI state, resulting in a cleaner, faster, and more maintainable codebase." 
      }
    ],
    industryApplications: "Our React engineering supports data-rich web apps across verticals, including financial dashboards using real-time WebSocket updates, patient and clinic management interfaces, and SaaS product frontends focused on clarity and maintainability."
  },
  "nextjs-development": {
    title: "Next.js Development",
    h1: "Advanced Next.js Development & Architecture in",
    tagline: "Server-rendered and statically generated Next.js applications built for speed and technical SEO.",
    priceRange: SITE.pricing.business.range,
    deliverables: [
      "App Router architecture with Server Components, static generation, and clean URL structure",
      "Dynamic metadata API setup (canonical URLs, Open Graph, robots.txt, and sitemap.ts)",
      "Image/font optimization via next/image and next/font to reduce layout shift",
      "Server-rendered JSON-LD structured data matching visible page content",
      "Production build verification and deployment configuration for Vercel or Node hosting",
    ],
    process: [
      { step: "1. Rendering & Route Plan", detail: "Assign SSR, static generation, or dynamic routes to each page type based on freshness and SEO needs." },
      { step: "2. Layout, Metadata & Content Model", detail: "Structure shared layout, typography, structured data, and headless CMS or typed data files." },
      { step: "3. App Router Engineering", detail: "Build pages, route handlers, forms, and security headers (CSP) with strict TypeScript checking." },
      { step: "4. Core Web Vitals & SEO Check", detail: "Run build checks, inspect served HTML, validate sitemap/redirects, and verify mobile loading." },
    ],
    specificFaqs: [
      { q: "How is Next.js pricing structured?", a: `Marketing and business sites start at ${SITE.pricing.business.range}. Ecommerce builds are ${SITE.pricing.ecommerce.range}, and custom SaaS/portals are ${SITE.pricing.custom.range}.` },
      { q: "Can Next.js migrate an older WordPress or React SPA without losing URLs?", a: "Yes. We map existing live URLs to permanent 301/308 redirects so visitors and search engines land cleanly on the matching new pages." },
      { q: "Do you set up Google Analytics and Search Console readiness?", a: "Yes. We wire deferred GA4 loading, XML sitemap output, robots rules, and clean canonical tags ready for Search Console verification." },
    ],
    features: [
      "Advanced utilization of the modern App Router and React Server Components (RSC)",
      "Hybrid rendering strategies: SSR (Server-Side Rendering) and SSG (Static Site Generation)",
      "Incremental Static Regeneration (ISR) for real-time updates on static pages",
      "Native, deeply integrated optimization for Images, Fonts, and Third-Party Scripts",
      "Secure Edge API route development and Edge Middleware integration",
      "Enterprise-grade deployment architectures utilizing Vercel and AWS",
    ],
    benefits: [
      "Strong SEO capabilities due to server-rendered HTML being immediately readable by search crawlers",
      "Architecture designed around Core Web Vitals optimization and fast page delivery",
      "High scalability for static and incrementally regenerated content with lower backend load",
      "Improved security by keeping API keys and database queries on the server side",
    ],
    extendedOverview: `Modern websites often need both interactive user experiences and strong organic search visibility. Standard client-rendered React applications send a minimal HTML shell first and rely on JavaScript to render content. Next.js addresses this trade-off with Server-Side Rendering (SSR) and Static Site Generation (SSG), delivering structured HTML directly from the server so crawlers and visitors receive readable content right away.

Through Incremental Static Regeneration (ISR), large product or content catalogs can be served as cached static pages while updating in the background without rebuilding the entire site. Deploying to a global CDN or Edge Network places cached content closer to visitors across regions.

We use the Next.js App Router and React Server Components to keep data-fetching logic on the server and reduce the JavaScript shipped to the browser—supporting faster loads, cleaner technical SEO, and easier ongoing maintenance.`,
    methodology: [
      { 
        title: "Phase 1: Rendering & Routing Strategy", 
        desc: "We review each page type to choose the right rendering mode—dynamic client views for authenticated dashboards, and SSG or ISR for marketing pages and product catalogs where crawlability and speed matter most." 
      },
      { 
        title: "Phase 2: App Router & Server Component Architecture", 
        desc: "We construct the application topology utilizing the modern Next.js App Router. We heavily leverage React Server Components (RSC) to execute complex data fetching securely on the server, drastically shrinking the client-side JavaScript bundle and improving Time to Interactive (TTI)." 
      },
      { 
        title: "Phase 3: Headless Data Integration", 
        desc: "We build secure data pipelines connecting the Next.js frontend to headless CMS platforms (Sanity, Contentful) and backend databases. We implement sophisticated caching strategies to serve stale data instantly while revalidating fresh data seamlessly in the background." 
      },
      { 
        title: "Phase 4: Deep Core Web Vitals Optimization", 
        desc: "We aggressively optimize the Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS) metrics. We utilize the native `next/image` component to automatically resize, compress, and serve WebP/AVIF images dynamically based on the specific device requesting them." 
      },
      { 
        title: "Phase 5: Edge Deployment & Middleware", 
        desc: "We configure the final deployment pipeline on Vercel. We write custom Edge Middleware to handle localized routing, instant A/B testing, and authentication checks at the CDN level, ensuring responses are delivered with zero cold-boot latency." 
      }
    ],
    faqs: [
      { 
        q: "Why is Next.js well-suited for SEO?", 
        a: "Search engines index HTML directly, whereas client-only JavaScript apps require extra rendering steps. Next.js pre-renders HTML on the server so metadata, headings, and page content are immediately present in the initial response, making indexing more reliable." 
      },
      { 
        q: "What is the difference between Static Site Generation (SSG) and Server-Side Rendering (SSR)?", 
        a: "SSG generates the HTML pages once during the 'build' process, and then serves those incredibly fast static files to every user from a global CDN. It's perfect for blogs and marketing pages. SSR, however, generates the HTML dynamically on the server every single time a user requests a page. It's slightly slower than SSG but is essential for highly dynamic data that changes constantly, like a live stock ticker or a personalized dashboard." 
      },
      { 
        q: "Can Next.js handle a website with hundreds of thousands of pages?", 
        a: "Next.js was built precisely for this scale. By utilizing Incremental Static Regeneration (ISR), we can statically generate a massive website over time. If a user visits a product page that hasn't been generated yet, Next.js will dynamically render it on the fly, cache it, and then serve the ultra-fast static version to all subsequent visitors. It is an infinitely scalable architecture." 
      },
      { 
        q: "Is Next.js secure?", 
        a: "Next.js is exceptionally secure by design. Because so much of the rendering and data-fetching occurs on the server via React Server Components, your database queries, API keys, and business logic are never exposed to the client's browser. Furthermore, statically generated pages cannot be 'hacked' in the traditional sense, as there is no active database connected to the frontend." 
      },
      { 
        q: "Why do you recommend deploying Next.js on Vercel?", 
        a: "Vercel is the company that actually created and maintains Next.js. While Next.js can be deployed on AWS or custom servers, deploying it on Vercel's specialized infrastructure unlocks its full potential. It provides zero-configuration deployment to a global Edge Network, meaning your site's code runs on servers physically closest to your users, resulting in unparalleled speed." 
      }
    ],
    industryApplications: "Next.js fits content-heavy sites, B2B manufacturer catalogs with structured product pages, and headless ecommerce storefronts that need server-rendered HTML alongside interactive UI components."
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    h1: "Premium React Native Mobile App Development in",
    tagline: "Cross-platform React Native mobile applications for iOS and Android.",
    priceRange: SITE.pricing.custom.range,
    deliverables: [
      "Single React Native + TypeScript codebase targeting both Android and iOS",
      "Core user flows, authentication, API syncing, and push notification integration",
      "Offline-friendly local storage and graceful retry states for weak mobile networks",
      "Responsive screen layouts tested across common Android and iPhone viewport sizes",
      "Store listing checklist, signed release build guidance, and repository handover",
    ],
    process: [
      { step: "1. Scope & MVP Definition", detail: "Narrow the first release to core workflows so you ship a useful app before adding secondary features." },
      { step: "2. Mobile UI & Navigation Flow", detail: "Map tab/stack navigation, forms, and empty/error states suited for one-handed phone usage." },
      { step: "3. React Native Build & APIs", detail: "Implement screens, auth, device permissions, and backend API integration with typed models." },
      { step: "4. Device QA & Store Submission Support", detail: "Test builds on target devices and assist with Google Play and Apple App Store release steps." },
    ],
    specificFaqs: [
      { q: "How much does a cross-platform mobile app cost?", a: `MVP and custom React Native applications typically fall in the ${SITE.pricing.custom.range} range, depending on backend complexity, auth, and store integrations.` },
      { q: "Do we need a mobile app or a mobile-friendly website first?", a: "Most Moradabad service businesses benefit from a fast mobile-first website first. Choose a native app when customers return weekly or need push alerts and offline access." },
      { q: "Can the app connect to our existing website backend?", a: "Yes. If your website or ERP exposes REST or GraphQL APIs, the mobile app can share the same data and user accounts." },
    ],
    features: [
      "Enterprise-grade React Native architecture for seamless cross-platform (iOS & Android) performance",
      "Deep integration with native device APIs (Geolocation, Biometrics, Camera, Bluetooth)",
      "Highly resilient Offline-First architectures utilizing WatermelonDB or SQLite synchronization",
      "Sophisticated Push Notification infrastructure via Firebase Cloud Messaging (FCM) or OneSignal",
      "Fluid, 60fps gesture-driven UI animations utilizing Reanimated and Gesture Handler",
      "Comprehensive App Store & Google Play compliance, provisioning, and deployment management",
    ],
    benefits: [
      "A unified, single codebase dramatically reduces both initial development time and long-term maintenance costs",
      "Identical feature parity and simultaneous release cycles across both Apple and Android ecosystems",
      "True native-level performance that avoids the clunky, slow experience of older 'hybrid' web-view apps",
      "Rapid iteration capabilities via Over-The-Air (OTA) updates, bypassing lengthy App Store review processes for minor fixes",
    ],
    extendedOverview: `In the modern digital economy, a mobile application is rarely just an extension of a brand; it is often the core product, the primary revenue driver, or a critical operational tool. However, the traditional approach to mobile development—hiring two entirely separate engineering teams to write native Swift for iOS and native Kotlin for Android—is incredibly inefficient. It increases development cost, makes keeping UI consistent between platforms harder, and complicates coordinating simultaneous feature releases.

We bypass this inefficiency entirely by engineering premium applications using React Native. Developed by Meta, React Native is a revolutionary framework that allows our engineers to write a single, highly robust JavaScript/TypeScript codebase that intelligently compiles down to true native UI components for both iOS and Android. This is not a slow, 'web-view' hybrid app wrapper; this is a truly native application that utilizes the device's GPU to deliver fluid, 60 frames-per-second performance and complex gesture interactions. 

Our mobile engineering philosophy focuses heavily on the realities of mobile usage: intermittent network connectivity, battery consumption, and intuitive user experience. We specialize in building 'Offline-First' architectures. By implementing sophisticated local databases that sync silently with your backend servers the moment a stable connection is restored, we ensure your application remains fully functional in subways, remote field locations, or congested networks.

From consumer-facing retail applications handling millions of transactions to highly secure internal corporate tools processing sensitive enterprise data, we build mobile software that is resilient, scalable, and a joy to use. We don't just hand over the code; we manage the entire lifecycle, navigating the complex, often frustrating compliance and deployment processes of both the Apple App Store and Google Play Store on your behalf.`,
    methodology: [
      { 
        title: "Phase 1: Mobile Product Strategy & Technical Feasibility", 
        desc: "We analyze your core business objectives to determine if an app is truly necessary. If validated, we map out the technical constraints, select the backend architecture (e.g., Firebase, custom Node.js), and architect the exact data schemas required to support a fast, offline-capable mobile experience." 
      },
      { 
        title: "Phase 2: Platform-Agnostic UI/UX Design", 
        desc: "Mobile design requires distinct methodologies from web design. We craft interfaces in Figma that feel intuitive and 'native' to both iOS users (following Apple Human Interface Guidelines) and Android users (following Material Design), focusing heavily on thumb-reachability and gesture-based navigation." 
      },
      { 
        title: "Phase 3: React Native Engineering & Native Bridging", 
        desc: "Our engineers build the application using React Native and strict TypeScript. For highly specific device features (like complex Bluetooth Low Energy integration or advanced image processing), we write custom native modules in Swift or Java/Kotlin to bridge seamlessly into the React architecture." 
      },
      { 
        title: "Phase 4: Backend API & Synchronization Integration", 
        desc: "We connect the mobile application to your backend services securely. We implement sophisticated state management and caching strategies to ensure data loads instantly upon opening the app, while background sync processes keep information updated without draining the user's battery." 
      },
      { 
        title: "Phase 5: Extensive Device Matrix QA & App Store Launch", 
        desc: "Mobile fragmentation is a major challenge. We rigorously test the application across dozens of physical devices—varying screen sizes, operating system versions, and network speeds. Finally, we handle the strict compliance audits, provisioning profiles, and final submissions to the App Store and Google Play." 
      }
    ],
    faqs: [
      { 
        q: "What is the difference between React Native and other cross-platform tools like Flutter?", 
        a: "Both are excellent frameworks, but React Native leverages the massive JavaScript ecosystem and is built on React. This allows us to share business logic between your web application and your mobile application seamlessly. Furthermore, React Native uses actual native UI components (a button in React Native becomes a true `UIButton` on iOS), whereas Flutter draws its own UI using a graphics engine. This makes React Native apps feel more genuinely integrated with the host operating system." 
      },
      { 
        q: "If it's a single codebase, will the app feel identical on an iPhone and a Samsung device?", 
        a: "Yes and no. The core business logic and data handling are identical, which saves immense development time. However, we specifically program the UI to respect the distinct design languages of each platform. For example, a date picker will look like the standard Apple scrolling wheel on an iPhone, but will render as the standard Google calendar pop-up on an Android, ensuring users always feel comfortable." 
      },
      { 
        q: "Can React Native handle complex, hardware-intensive features?", 
        a: "Absolutely. While the main logic is written in TypeScript, React Native is designed to interface directly with native code. If an app requires highly intensive processing—like real-time video filtering or complex AR capabilities—we write that specific module in native Swift or Kotlin and connect it to the React Native app. It provides zero limitations on hardware access." 
      },
      { 
        q: "What is an 'Offline-First' architecture?", 
        a: "Many apps become useless gray screens without Wi-Fi. An Offline-First app saves data to a robust local database on the phone itself. The user can open the app, view data, and even make changes or submit forms while completely offline. The moment the phone detects an internet connection, the app silently synchronizes all those changes with the main server in the background." 
      },
      { 
        q: "Can you fix or take over an existing mobile app built by another agency?", 
        a: "Yes. We frequently conduct code-rescue missions. We begin with a comprehensive technical audit of the existing codebase to evaluate technical debt, security vulnerabilities, and performance bottlenecks, and then present a structured plan to refactor or rebuild the application." 
      }
    ],
    industryApplications: "Our mobile engineering team delivers mission-critical applications across various verticals. For Logistics and Supply Chain, we build offline-capable fleet tracking and inventory scanning apps used in remote warehouses. For the FinTech and Banking sectors, we engineer highly secure, encrypted mobile wallets with biometric authentication. For On-Demand and Gig-Economy startups, we develop complex multi-sided platforms featuring real-time GPS routing, background location tracking, and instantaneous push notifications."
  },
  "seo-services": {
    title: "Technical SEO Services",
    h1: "Enterprise SEO & AI Search Optimization in",
    tagline: "Technical SEO, structured data, and content architecture for organic search visibility.",
    priceRange: SITE.pricing.maintenanceMonthly,
    deliverables: [
      "Technical audit covering crawlability, status codes, redirects, canonicals, and sitemap hygiene",
      "Core Web Vitals review and prioritized developer fixes for loading, INP, and layout shifts",
      "Accurate JSON-LD schema cleanup matching visible content (Organization, Service, Breadcrumb, FAQ)",
      "Metadata review (titles, descriptions, headings) and duplicate/cannibalization mapping",
      "Local SEO setup guidance for Google Business Profile consistency across NAP and service areas",
    ],
    process: [
      { step: "1. Crawl & Indexing Audit", detail: "Inspect live URLs, Search Console data (when provided), sitemap, robots rules, and redirect chains." },
      { step: "2. Priority Fix Roadmap", detail: "Separate critical lead/index blockers from lower-impact polish items with clear verification steps." },
      { step: "3. Code & Content Implementation", detail: "Fix templates, titles, schema, internal links, and thin/overlapping pages directly in the codebase." },
      { step: "4. Monthly Review & Reporting", detail: "Track Search Console impressions, indexing status, and enquiry events across agreed target queries." },
    ],
    specificFaqs: [
      { q: "How much do ongoing technical SEO services cost?", a: `Ongoing technical SEO and maintenance retainers typically fall in the ${SITE.pricing.maintenanceMonthly} range, scoped by site size and monthly change volume.` },
      { q: "Can you promise #1 Google rankings in Moradabad?", a: "No honest agency can guarantee specific Google positions. We fix the technical, content, and local consistency issues within your control and track Search Console progress." },
      { q: "Do you help optimize our Google Business Profile alongside the website?", a: "Yes. We align your site name, phone, service area, hours, and landing pages with your Google Business Profile and guide a steady review request workflow." },
    ],
    features: [
      "Technical SEO audits (Crawlability, Indexation, Log File Review)",
      "Core Web Vitals optimization for faster loading and responsiveness",
      "Structured data implementation via accurate JSON-LD Schema markup",
      "Content architecture tailored to relevant long-tail and B2B queries",
      "Entity-based topic organization and internal linking structure",
      "Clear Q&A formatting and factual copy accessible to search engines and AI assistants",
    ],
    benefits: [
      "Compounding organic visibility that reduces reliance solely on paid ads",
      "Better alignment with high-intent B2B and local search queries",
      "Clearer, structured content that both users and search systems can parse",
      "Resilience through adherence to helpful, factual content practices",
    ],
    extendedOverview: `Search Engine Optimization (SEO) has evolved beyond keyword repetition and low-quality backlinks. Modern search engines and AI-assisted answer tools rely on crawlable HTML, clear semantic structure, accurate business entities, and genuinely useful content that matches user intent.

At Warsi WebWorks, we approach SEO with an engineering mindset focused on three foundations: clean technical infrastructure, accurate structured data, and useful topical organization. We audit crawlability, canonical tags, internal links, and Core Web Vitals, then apply JSON-LD schema markup that accurately reflects the visible content on each page. Finally, we organize service and guide pages so prospective buyers can find clear answers to their real questions.`,
    methodology: [
      { 
        title: "Phase 1: Forensic Technical Audit & Crawl Analysis", 
        desc: "We deploy enterprise crawling software to analyze your site exactly as Google does. We identify and eradicate deep technical bottlenecks—from render-blocking JavaScript and orphan pages to complex pagination errors and wasted crawl budgets—ensuring the foundation is flawless." 
      },
      { 
        title: "Phase 2: Entity Mapping & Semantic Keyword Strategy", 
        desc: "We move beyond basic keyword volume. We analyze the specific entities and semantic variations relevant to your industry. We map out a comprehensive 'Topical Map', identifying every possible question and technical specification your target B2B buyer might search for." 
      },
      { 
        title: "Phase 3: Core Web Vitals & Schema Engineering", 
        desc: "Our developers directly manipulate the codebase to optimize LCP, CLS, and INP metrics. Simultaneously, we write custom JSON-LD scripts to inject rich structured data (Product, Organization, Article, FAQ schemas), feeding explicit data directly into Google's Knowledge Graph." 
      },
      { 
        title: "Phase 4: Content Siloing & Programmatic Scaling", 
        desc: "We structure the site into clear topic groups and internal links that help users and crawlers discover important pages, and for large catalogs we build structured product templates covering relevant SKU and specification variations." 
      },
      { 
        title: "Phase 5: Digital PR & AI Search (AEO) Alignment", 
        desc: "We acquire high-authority backlinks from relevant industrial publications to build trust signals. Simultaneously, we structure your content using strict Q&A formats and definitive statements designed specifically to be cited by Large Language Models (LLMs) and AI Overviews." 
      }
    ],
    faqs: [
      { 
        q: "Why is traditional keyword research no longer effective for B2B SEO?", 
        a: "Traditional keyword research focuses on high search volume. In B2B and industrial sectors, a keyword might only have 30 searches a month, but those searches are from procurement officers ready to place multi-million dollar orders. Furthermore, Google now understands 'entities' (concepts) rather than just strings of text. We focus on establishing your site as the authoritative entity for a specific topic, which naturally ranks you for thousands of related long-tail keywords simultaneously." 
      },
      { 
        q: "What does EEAT mean and why is it critical?", 
        a: "EEAT stands for Experience, Expertise, Authoritativeness, and Trustworthiness. It is a core component of Google's Quality Rater Guidelines. Google's algorithms are designed to highly penalize AI-generated spam and reward content that demonstrates real-world expertise. We optimize for EEAT by restructuring 'About' pages, linking to verified author profiles, citing technical sources, and publishing deep, highly technical case studies that prove your business's legitimacy." 
      },
      { 
        q: "What is Answer Engine Optimization (AEO) and how does it relate to ChatGPT?", 
        a: "AEO is the next evolution of SEO. Users are increasingly turning to AI models like ChatGPT or Perplexity for answers instead of Google search. AI models construct their answers by summarizing highly authoritative, clearly structured data from the web. We optimize for AEO by using clear heading structures, definitive factual statements, and aggressive Schema markup to ensure these AI models use your website as their primary source of truth." 
      },
      { 
        q: "How does a Technical SEO audit differ from what a standard marketing agency does?", 
        a: "Standard marketing agencies usually run your URL through a basic automated tool and fix meta titles. A true Technical SEO audit involves analyzing server log files to see exactly how often Googlebot visits your site, debugging how your JavaScript frameworks render in the browser, analyzing your server's Time To First Byte (TTFB), and writing custom structured data scripts. It requires actual software engineering expertise, not just marketing knowledge." 
      },
      { 
        q: "We manufacture thousands of distinct parts. How do we do SEO for all of them?", 
        a: "Writing individual content for 10,000 distinct SKUs is impossible. We utilize a strategy called Programmatic SEO. We structure your database and Next.js frontend to automatically generate unique, perfectly optimized landing pages for every possible variation of your product (e.g., automatically generating a page for '316L Stainless Steel Flange' and 'Carbon Steel Flange'). This captures massive amounts of hyper-specific, high-converting long-tail traffic." 
      }
    ],
    industryApplications: "Our technical SEO work supports manufacturers and exporters targeting technical procurement queries, healthcare and financial sites that need strong trust and accuracy signals, and larger ecommerce catalogs managing crawlability and canonicalization."
  },
  "shopify-development": {
    title: "Shopify Development",
    h1: "Expert Shopify & Shopify Plus Development in",
    tagline: "Custom Shopify storefronts built for fast loading and flexible integrations.",
    priceRange: SITE.pricing.ecommerce.range,
    deliverables: [
      "Custom Shopify Liquid theme or headless Next.js storefront connected via Storefront API",
      "Collection, filter, variant, and product template setup tuned for mobile browsing",
      "Payment, tax/GST, shipping rate, and order notification configuration",
      "Catalog migration and 301 redirect mapping from WooCommerce or legacy stores",
      "Speed review focusing on app bloat reduction, image sizing, and clean markup",
    ],
    process: [
      { step: "1. Store Audit & App Pruning", detail: "Review whether standard Liquid or headless Shopify fits your catalog size, team workflow, and budget." },
      { step: "2. Theme & Product UX", detail: "Design brand-aligned homepage, collection filters, product pages, and cart drawer layouts." },
      { step: "3. Build, Migration & Payments", detail: "Develop theme/storefront, migrate SKUs safely, wire Razorpay/Stripe, and map old URL redirects." },
      { step: "4. QA & Go-Live Checklist", detail: "Verify checkout, taxes, shipping rules, email templates, and analytics events before opening traffic." },
    ],
    specificFaqs: [
      { q: "What does custom Shopify development cost?", a: `Custom Shopify storefronts typically fall in the ${SITE.pricing.ecommerce.range} range, excluding Shopify's own monthly plan fees.` },
      { q: "Should we pick standard Shopify Liquid or headless Next.js?", a: "Most D2C brands do well with a lightweight custom Liquid theme. Choose headless Next.js only when you need custom front-end flows or unified content/commerce architecture." },
      { q: "Will our existing Google rankings drop during a store migration?", a: "We map every indexed product and collection URL with permanent redirects to minimize disruption during launch." },
    ],
    features: [
      "Headless Shopify architecture using Next.js and React",
      "Custom Liquid theme development abandoning bloated templates",
      "Seamless migration from WooCommerce, Magento, or BigCommerce",
      "Complex ERP, CRM, and bespoke inventory management API integrations",
      "Custom private Shopify App development for unique business logic",
      "Rigorous Core Web Vitals optimization specifically for Shopify"
    ],
    benefits: [
      "Drastically increased conversion rates due to sub-second load times",
      "Infinite scalability capable of handling massive Black Friday traffic spikes",
      "Limitless customization beyond the constraints of standard Shopify themes",
      "Flawless checkout experiences that eliminate cart abandonment friction"
    ],
    extendedOverview: "Shopify has revolutionized e-commerce, but relying on an out-of-the-box theme is no longer sufficient to compete in a crowded digital marketplace. Off-the-shelf themes are often bloated with unnecessary code that destroys load speeds and limits your ability to implement custom business logic. For brands processing thousands of orders or dealing with complex inventory synchronizations, a custom-engineered Shopify solution is mandatory.\n\nWe specialize in advanced Shopify and Shopify Plus development. Whether you need a fully custom Liquid theme or a cutting-edge Headless Shopify architecture using Next.js, we build platforms that are uncompromisingly fast and tailored precisely to your operational needs. We handle the heavy technical lifting: migrating massive product catalogs without losing SEO traffic, integrating legacy ERP systems, and building custom private apps to extend Shopify's native functionality.",
    methodology: [
      {
        title: "Phase 1: Discovery & Architecture",
        desc: "We map out your complex product catalogs, required third-party integrations, and migration requirements to define a robust, scalable Shopify architecture."
      },
      {
        title: "Phase 2: Custom UI/UX Design",
        desc: "We design high-fidelity, conversion-optimized storefronts that reflect your brand's unique identity, moving far beyond the limitations of generic themes."
      },
      {
        title: "Phase 3: Development & Integration",
        desc: "Our engineers build the frontend utilizing advanced Liquid or Next.js, while securely connecting your store to essential ERP, CRM, and fulfillment APIs."
      },
      {
        title: "Phase 4: Optimization & QA",
        desc: "We run speed optimization and load testing across target devices and network conditions before launch."
      },
      {
        title: "Phase 5: Seamless Launch",
        desc: "We coordinate the deployment process carefully, mapping redirects and checks to minimize downtime and disruption to existing search URLs during migrations."
      }
    ],
    faqs: [
      {
        q: "Should we use standard Shopify or Headless Shopify?",
        a: "Standard Shopify with a custom Liquid theme is excellent for most mid-market brands. However, if you require sub-second load times, highly complex interactive elements, or want to unify multiple content platforms under one roof, a Headless Shopify architecture using Next.js is the superior enterprise choice."
      },
      {
        q: "Can you migrate our existing WooCommerce store to Shopify?",
        a: "Absolutely. We specialize in complex migrations. We securely transfer all customer data, order history, and product catalogs while implementing strict 301 redirect mapping to ensure you do not lose your hard-earned SEO traffic."
      }
    ],
    industryApplications: "From high-fashion D2C brands requiring visually stunning headless storefronts to specialized B2B distributors needing custom tiered-pricing apps built on Shopify Plus, our engineering provides the technical foundation for massive e-commerce scale."
  },
  "wordpress-development": {
    title: "WordPress Development",
    h1: "High-Performance WordPress Development in",
    tagline: "Custom-coded WordPress architectures focused on clean code, speed, and security.",
    priceRange: SITE.pricing.business.range,
    deliverables: [
      "Lightweight custom WordPress theme without heavy page-builder plugin stacks",
      "Custom post types and ACF/block editor setup so your team can edit pages safely",
      "Plugin audit, security hardening, backups guidance, and caching configuration",
      "SEO metadata, XML sitemap compatibility, and clean semantic HTML templates",
      "Optional WooCommerce setup or migration plan to Next.js if outgrowing WordPress",
    ],
    process: [
      { step: "1. Fit Check & Content Model", detail: "Confirm whether custom WordPress or Next.js is the better long-term fit for your editing workflow." },
      { step: "2. Lightweight Theme Design", detail: "Design clean templates targeting fast mobile loads and straightforward admin editing." },
      { step: "3. Custom Theme & Hardening", detail: "Build modular PHP/block templates, minimize plugins, and apply caching and security defaults." },
      { step: "4. Training & Handover", detail: "Walk your team through editing content, updating safely, and monitoring uptime/backups." },
    ],
    specificFaqs: [
      { q: "How much does a custom WordPress website cost?", a: `Custom-coded WordPress business websites typically fall in the ${SITE.pricing.business.range} range. WooCommerce stores are scoped within ${SITE.pricing.ecommerce.range}.` },
      { q: "Why do you also recommend Next.js if you offer WordPress?", a: "WordPress is a practical fit when a marketing team wants familiar self-hosted editing. Next.js is better when performance, security surface, or custom software logic are top priorities." },
      { q: "Can you speed up our slow existing WordPress site?", a: "Yes. We audit heavy themes, redundant plugins, unoptimized images, and hosting bottlenecks before recommending cleanup or a rebuild." },
    ],
    features: [
      "Custom WordPress theme development from scratch",
      "Headless WordPress implementation utilizing Next.js/React",
      "Advanced WooCommerce scalability engineering",
      "Deep security hardening and vulnerability patching",
      "Rigorous Core Web Vitals and page speed optimization",
      "Custom plugin development for bespoke business requirements"
    ],
    benefits: [
      "Total ownership and control of your digital property without vendor lock-in",
      "Fast load times through optimized database queries and clean code",
      "Stronger security posture compared with heavily plugin-dependent sites",
      "Flexible SEO foundations for local and organic search",
    ],
    extendedOverview: "WordPress powers a large share of the web, though template-heavy builds loaded with plugins can become slow, fragile during updates, and harder to secure. When built with clean custom code, WordPress remains a capable and flexible Content Management System.\n\nWe do not rely on bloated pre-built themes. We engineer custom WordPress builds with modular code and minimal plugins, targeting strong Core Web Vitals performance. For teams that want even faster frontend delivery, we also offer Headless WordPress—pairing the familiar WordPress editor with a React or Next.js frontend.",
    methodology: [
      {
        title: "Phase 1: Technical Scoping",
        desc: "We analyze your requirements to determine the optimal database structure, necessary custom post types, and essential integrations."
      },
      {
        title: "Phase 2: Bespoke Design",
        desc: "Our design team crafts unique, conversion-focused user interfaces tailored precisely to your target audience."
      },
      {
        title: "Phase 3: Custom Theme Engineering",
        desc: "We translate the designs into a highly optimized, lightweight custom theme, avoiding the bloat of visual builders like Elementor."
      },
      {
        title: "Phase 4: Security & Speed Hardening",
        desc: "We configure caching layers, CDN delivery, and firewall settings to improve site speed and harden security."
      },
      {
        title: "Phase 5: Training & Deployment",
        desc: "We provide your team with comprehensive training on the intuitive custom backend before seamlessly deploying the site."
      }
    ],
    faqs: [
      {
        q: "Why shouldn't I just buy a $50 WordPress theme?",
        a: "Cheap themes are built to appeal to everyone, meaning they are packed with thousands of lines of code and features you will never use. This bloat destroys your site's load speed, damages your SEO, and creates massive security vulnerabilities. A custom-built site only contains the exact code your business needs."
      },
      {
        q: "Is WordPress secure enough for an enterprise business?",
        a: "Yes, when engineered properly. The vast majority of WordPress hacks occur through outdated plugins or poorly coded generic themes. Our custom architectures, combined with rigorous server-side security hardening, make WordPress suitable for highly secure enterprise environments."
      }
    ],
    industryApplications: "Our custom WordPress solutions serve high-traffic digital publishers requiring massive content scalability, service-based businesses needing highly optimized local SEO landing pages, and B2B enterprises that require complex, custom-built lead generation portals integrated directly with their CRM."
  }
};

export const moradabadServiceSlugs = Object.keys(baseServices).map(
  (service) => `${service}-moradabad`
);
