export type PortfolioCategory =
  | "Digital Marketing"
  | "Web & E-commerce"
  | "AI & Automation"
  | "ERP & CRM"
  | "Mobile Apps";

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  industry: string;
  category: PortfolioCategory;
  year: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  results: Array<{ value: string; label: string }>;
  technologies: string[];
  testimonialQuote?: string;
}

export const PORTFOLIO_CATEGORIES: Array<"All" | PortfolioCategory> = [
  "All",
  "Digital Marketing",
  "Web & E-commerce",
  "AI & Automation",
  "ERP & CRM",
  "Mobile Apps",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "meridian-commerce",
    title: "Meridian Retail Omnichannel Storefront",
    client: "Meridian Home & Living",
    industry: "Retail & E-commerce",
    category: "Web & E-commerce",
    year: "2026",
    image: "/images/portfolio-ecommerce.jpg",
    summary:
      "Re-engineered a slow legacy catalog into a lightning-fast headless storefront with guided checkout and live inventory sync.",
    challenge:
      "Meridian suffered from 5.8-second mobile load times and a 74% cart abandonment rate across 14,000+ SKUs, stalling paid ad profitability.",
    solution:
      "We built a responsive Next.js commerce frontend paired with smart search filters, one-page Stripe checkout, dynamic bundle pricing, and automated Klaviyo recovery flows.",
    results: [
      { value: "+44%", label: "Checkout Conversion" },
      { value: "1.1s", label: "Largest Contentful Paint" },
      { value: "$2.4M", label: "Added Annual Revenue" },
    ],
    technologies: ["Next.js", "TypeScript", "Shopify Storefront API", "Tailwind CSS", "Stripe"],
    testimonialQuote:
      "Nexa turned our biggest bottleneck into our highest-performing sales channel in just six weeks.",
  },
  {
    id: "atlas-erp",
    title: "Atlas Logistics Enterprise ERP Suite",
    client: "Atlas Global Freight",
    industry: "Logistics & Supply Chain",
    category: "ERP & CRM",
    year: "2026",
    image: "/images/portfolio-erp.svg",
    summary:
      "Custom cloud ERP unifying dispatch tracking, vendor billing, fleet maintenance, and executive KPI reporting across 12 hubs.",
    challenge:
      "Regional branches relied on disconnected spreadsheets and email approvals, creating billing delays and limited visibility into real-time margins.",
    solution:
      "We architected a modular role-based ERP & CRM with live shipment feeds, automated PDF invoicing, warehouse stock alerts, and executive P&L dashboards.",
    results: [
      { value: "48%", label: "Faster Billing Cycle" },
      { value: "12 Hubs", label: "Unified in Real Time" },
      { value: "36 hrs", label: "Weekly Admin Saved" },
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Docker", "AWS"],
    testimonialQuote:
      "Having finance, sales, and operations share a single source of truth transformed how we scale.",
  },
  {
    id: "verve-ai",
    title: "Verve Health AI Patient Assistant",
    client: "Verve Health Clinics",
    industry: "Healthcare",
    category: "AI & Automation",
    year: "2025",
    image: "/images/portfolio-ai.jpg",
    summary:
      "Omnichannel AI chatbot automating appointment booking, insurance FAQs, and WhatsApp reminders across 18 clinic locations.",
    challenge:
      "Front-desk staff were overwhelmed by 1,200+ repetitive daily phone and web inquiries, leading to missed bookings after business hours.",
    solution:
      "We deployed a guardrail-protected RAG AI assistant integrated directly with the clinic's scheduling CRM, handling triage, rescheduling, and human handoffs 24/7.",
    results: [
      { value: "71%", label: "Queries Auto-Resolved" },
      { value: "24/7", label: "Instant Booking Access" },
      { value: "-32%", label: "No-Show Rate Drop" },
    ],
    technologies: ["OpenAI API", "LangChain", "WhatsApp Business", "n8n", "REST APIs"],
    testimonialQuote:
      "Our patients get instant answers at midnight and our care coordinators finally focus on high-touch service.",
  },
  {
    id: "kinetix-growth",
    title: "Kinetix SaaS Performance & SEO Engine",
    client: "Kinetix Cloud Labs",
    industry: "B2B SaaS",
    category: "Digital Marketing",
    year: "2026",
    image: "/images/portfolio-marketing.jpg",
    summary:
      "Full-funnel Google Ads, LinkedIn demand generation, and technical SEO program driving qualified enterprise demos.",
    challenge:
      "Customer acquisition costs had climbed 60% in a year while organic search visibility lagged behind legacy competitors.",
    solution:
      "We rebuilt high-intent search campaigns, implemented server-side conversion tracking tied to CRM pipeline stages, and launched 45+ authoritative comparison and solution pages.",
    results: [
      { value: "5.2x", label: "Pipeline ROAS" },
      { value: "+240%", label: "Organic Demo Traffic" },
      { value: "-38%", label: "Cost Per SQL" },
    ],
    technologies: ["Google Ads", "GA4 Server-Side", "Looker Studio", "LinkedIn Ads", "Technical SEO"],
    testimonialQuote:
      "For the first time, our marketing spend maps cleanly to closed-won revenue every single week.",
  },
  {
    id: "northstar-app",
    title: "Northstar Wealth Mobile Companion App",
    client: "Northstar FinTech",
    industry: "Financial Services",
    category: "Mobile Apps",
    year: "2025",
    image: "/images/portfolio-mobile.jpg",
    summary:
      "Biometric-secured iOS and Android portfolio tracker with real-time alerts, goal planning, and advisor messaging.",
    challenge:
      "Existing clients had no mobile experience to track allocations or message advisors securely, hurting retention among younger investors.",
    solution:
      "We designed and shipped a sleek cross-platform React Native app with encrypted APIs, instant push alerts, interactive charts, and one-tap advisor scheduling.",
    results: [
      { value: "4.9★", label: "App Store Rating" },
      { value: "52K+", label: "Active Downloads" },
      { value: "+29%", label: "Advisor Engagement" },
    ],
    technologies: ["React Native", "TypeScript", "GraphQL", "Firebase", "Biometric Auth"],
    testimonialQuote:
      "The polish and speed of the mobile app elevated our entire brand perception.",
  },
  {
    id: "stratos-crm",
    title: "Stratos Demand & HubSpot SEO Portal",
    client: "Stratos Industrial",
    industry: "Manufacturing",
    category: "Digital Marketing",
    year: "2025",
    image: "/images/blog-seo.jpg",
    summary:
      "Multi-region SEO architecture and automated lead-routing system connecting international buyers to regional sales reps.",
    challenge:
      "Global product buyers struggled to locate technical spec sheets online, and inbound quote forms sat unassigned for days.",
    solution:
      "We launched a structured international SEO hub with downloadable CAD/PDF libraries and automated CRM lead scoring that routes RFQs in under 2 minutes.",
    results: [
      { value: "+185%", label: "Inbound RFQs" },
      { value: "<2 min", label: "Lead Routing Speed" },
      { value: "9", label: "Global Markets Ranked" },
    ],
    technologies: ["Technical SEO", "HubSpot CRM", "Schema.org", "Google Tag Manager", "Zapier"],
  },
];
