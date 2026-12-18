export type PricingTrack = "Marketing & Growth" | "Web & Software";

export interface PricingPlan {
  id: string;
  name: string;
  track: PricingTrack;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  isOneTime?: boolean;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TRACKS: PricingTrack[] = ["Marketing & Growth", "Web & Software"];

export const PRICING_PLANS: PricingPlan[] = [
  // Marketing & Growth
  {
    id: "growth-starter",
    name: "Launchpad",
    track: "Marketing & Growth",
    tagline: "Essential search visibility & paid campaigns for growing brands.",
    monthlyPrice: 1290,
    annualPrice: 1090,
    ctaLabel: "Choose Launchpad",
    features: [
      "Google Search Ads management (up to $5K ad spend)",
      "Technical SEO audit & on-page optimization",
      "8 social media posts & creatives / month",
      "GA4 & conversion tracking setup",
      "Monthly performance report & strategy call",
    ],
  },
  {
    id: "growth-scale",
    name: "Growth Accelerator",
    track: "Marketing & Growth",
    tagline: "Full-funnel paid, SEO, content & CRO designed to scale revenue.",
    monthlyPrice: 2490,
    annualPrice: 2090,
    popular: true,
    ctaLabel: "Start Scaling",
    features: [
      "Google, YouTube & Meta Ads (up to $25K ad spend)",
      "Full SEO + 6 authoritative blog articles / month",
      "16 social creatives + short-form video scripts",
      "2 high-converting landing pages / quarter",
      "AI lead-qualification chatbot on website",
      "Bi-weekly optimization calls & live Looker dashboard",
    ],
  },
  {
    id: "growth-enterprise",
    name: "Enterprise Demand",
    track: "Marketing & Growth",
    tagline: "Dedicated multi-channel growth squad for market leaders.",
    monthlyPrice: 4900,
    annualPrice: 4190,
    ctaLabel: "Talk to Sales",
    features: [
      "Unlimited campaigns across Google, Meta & LinkedIn",
      "Multi-region SEO, digital PR & authority backlinks",
      "Dedicated Growth Strategist, Designer & Analyst",
      "CRM attribution & automated email/WhatsApp funnels",
      "Custom A/B testing & executive board reporting",
      "Priority Slack channel & SLA response",
    ],
  },

  // Web & Software
  {
    id: "dev-web",
    name: "Business Website",
    track: "Web & Software",
    tagline: "Modern, fast, SEO-ready website tailored to convert visitors.",
    monthlyPrice: 3200,
    annualPrice: 2800,
    isOneTime: true,
    ctaLabel: "Request Website Quote",
    features: [
      "Up to 8 custom-designed responsive pages",
      "React / Next.js + Tailwind CSS architecture",
      "CMS integration for effortless editing",
      "On-page SEO, analytics & lead capture forms",
      "30 days post-launch warranty & support",
    ],
  },
  {
    id: "dev-ecommerce",
    name: "E-commerce & AI Suite",
    track: "Web & Software",
    tagline: "High-converting online store with smart automation built in.",
    monthlyPrice: 6800,
    annualPrice: 5900,
    isOneTime: true,
    popular: true,
    ctaLabel: "Build My Store",
    features: [
      "Custom storefront with cart, checkout & customer accounts",
      "Stripe / Razorpay / PayPal payment integration",
      "Inventory, coupon, tax & shipping automation",
      "24/7 AI product & order support chatbot",
      "Abandoned cart email & WhatsApp workflows",
      "60 days priority launch support & QA",
    ],
  },
  {
    id: "dev-erp",
    name: "Custom ERP / SaaS",
    track: "Web & Software",
    tagline: "Bespoke enterprise platforms, CRM suites & mobile apps.",
    monthlyPrice: 12500,
    annualPrice: 10900,
    isOneTime: true,
    ctaLabel: "Scope Custom Project",
    features: [
      "Dedicated full-stack engineering & UX product pod",
      "Custom ERP, CRM, SaaS or iOS/Android mobile app",
      "Role-based auth, audit logs & REST/GraphQL APIs",
      "Third-party integrations & legacy data migration",
      "Automated CI/CD, cloud setup & load testing",
      "90 days SLA support & team training",
    ],
  },
];

export const COMPARISON_ROWS = [
  { feature: "Dedicated Account Manager", starter: true, growth: true, enterprise: true },
  { feature: "Google Ads & Conversion Tracking", starter: true, growth: true, enterprise: true },
  { feature: "Technical & On-Page SEO", starter: true, growth: true, enterprise: true },
  { feature: "Social Media Content & Creatives", starter: "8 / mo", growth: "16 / mo", enterprise: "Unlimited" },
  { feature: "AI Chatbot & CRM Automation", starter: false, growth: true, enterprise: true },
  { feature: "Landing Page Design & CRO", starter: "Add-on", growth: "2 / qtr", enterprise: "Continuous" },
  { feature: "Live Looker Studio KPI Dashboard", starter: false, growth: true, enterprise: true },
  { feature: "Custom API / ERP Integration", starter: false, growth: "Optional", enterprise: true },
  { feature: "Dedicated Slack Channel & SLA", starter: false, growth: false, enterprise: true },
];

export const ADDON_SERVICES = [
  { name: "AI WhatsApp Support Agent Setup", price: "$1,450", note: "One-time setup" },
  { name: "Dedicated Conversion Landing Page", price: "$790", note: "Design + Dev" },
  { name: "CRM Migration (HubSpot / Salesforce)", price: "$1,800", note: "Full data mapping" },
  { name: "Monthly Website Care & Security SLA", price: "$390/mo", note: "Updates & backups" },
];
