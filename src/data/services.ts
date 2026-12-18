export type ServiceIconKey =
  | "megaphone"
  | "search"
  | "bot"
  | "layers"
  | "globe"
  | "code";

export type ServiceCategory = "Marketing" | "AI & Automation" | "Software & Web";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  icon: ServiceIconKey;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  deliverables: string[];
  metric: { value: string; label: string };
  startingPrice: string;
  timeline: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "google-ads",
    slug: "google-ads-digital-marketing",
    title: "Google Ads & Digital Marketing",
    shortTitle: "Google Ads & PPC",
    category: "Marketing",
    icon: "megaphone",
    tagline: "Turn high-intent search traffic into predictable revenue.",
    description:
      "We architect, launch, and continuously optimize Google Search, Shopping, YouTube, and Meta paid acquisition funnels built around real profit margins—not vanity clicks.",
    image: "/images/portfolio-marketing.jpg",
    highlights: [
      "Search, Shopping, Display & YouTube campaigns",
      "Conversion rate optimization & high-converting landing pages",
      "Server-side tracking, GA4 & multi-touch attribution",
      "Weekly bid, audience & creative A/B testing",
    ],
    deliverables: [
      "Full Account & Funnel Audit",
      "Keyword & Competitor Strategy",
      "Custom Ad Copy & Creative Suite",
      "Real-Time Looker Studio ROAS Dashboard",
    ],
    metric: { value: "4.6x", label: "Avg. Client ROAS" },
    startingPrice: "$1,499/mo",
    timeline: "Launch in 7 days",
  },
  {
    id: "seo-smm",
    slug: "seo-social-media-marketing",
    title: "SEO & Social Media Marketing",
    shortTitle: "SEO & Social Media",
    category: "Marketing",
    icon: "search",
    tagline: "Compound organic authority across search and social feeds.",
    description:
      "Pair technical SEO and high-authority content marketing with scroll-stopping social media campaigns across LinkedIn, Instagram, and YouTube to build enduring brand demand.",
    image: "/images/blog-seo.jpg",
    highlights: [
      "Technical SEO audits, Core Web Vitals & schema markup",
      "Editorial content hubs & high-intent keyword clusters",
      "LinkedIn, Instagram & short-form video strategy",
      "White-hat authority link building & local SEO",
    ],
    deliverables: [
      "12-Month Organic Growth Roadmap",
      "On-Page & Technical Optimization",
      "Monthly Content Calendar & Creatives",
      "Rank, Traffic & Engagement Reporting",
    ],
    metric: { value: "+215%", label: "Avg. Organic Traffic" },
    startingPrice: "$1,199/mo",
    timeline: "Ongoing monthly growth",
  },
  {
    id: "ai-automation",
    slug: "ai-chatbots-automation",
    title: "AI Chatbots & Automation",
    shortTitle: "AI Chatbots & Agents",
    category: "AI & Automation",
    icon: "bot",
    tagline: "Automate support, lead qualification, and repetitive ops 24/7.",
    description:
      "Deploy custom-trained AI assistants on your website, WhatsApp, Slack, and CRM—connected seamlessly to automated workflows that resolve inquiries and close deals faster.",
    image: "/images/portfolio-ai.jpg",
    highlights: [
      "Custom RAG chatbots trained on your docs & catalog",
      "WhatsApp, Web, Instagram & Slack omnichannel deployment",
      "Automated lead scoring, booking & CRM sync",
      "Workflow automation with n8n, Zapier, Make & custom APIs",
    ],
    deliverables: [
      "AI Knowledge Base & Guardrails",
      "Multi-Channel Chat Widget Integration",
      "CRM & Helpdesk Automation Pipelines",
      "Conversation Analytics & Tuning Console",
    ],
    metric: { value: "68%", label: "Faster Response Time" },
    startingPrice: "$2,500",
    timeline: "2 – 4 weeks",
  },
  {
    id: "erp-crm",
    slug: "erp-crm-software",
    title: "ERP & CRM Software",
    shortTitle: "ERP & CRM Systems",
    category: "Software & Web",
    icon: "layers",
    tagline: "Unify sales, inventory, billing, and operations in one platform.",
    description:
      "We build tailored ERP and CRM platforms—and implement enterprise integrations—so your teams eliminate spreadsheet chaos, automate invoicing, and act on live operational data.",
    image: "/images/portfolio-erp.svg",
    highlights: [
      "Lead pipeline, quotation, invoicing & contract modules",
      "Inventory, procurement, HR & payroll management",
      "Role-based access control & audit logging",
      "Bi-directional integrations with Stripe, QuickBooks & Slack",
    ],
    deliverables: [
      "System Architecture & Data Modeling",
      "Role-Based Dashboards & Reports",
      "Legacy Data Migration & Validation",
      "Team Onboarding & Documentation",
    ],
    metric: { value: "42%", label: "Ops Hours Saved" },
    startingPrice: "$8,500",
    timeline: "6 – 12 weeks",
  },
  {
    id: "web-ecommerce",
    slug: "website-ecommerce-development",
    title: "Website & E-commerce Development",
    shortTitle: "Web & E-commerce",
    category: "Software & Web",
    icon: "globe",
    tagline: "Blazing-fast, conversion-engineered sites and online stores.",
    description:
      "From crisp B2B marketing websites to high-volume Shopify, WooCommerce, and headless Next.js storefronts, we craft responsive digital experiences engineered to convert.",
    image: "/images/portfolio-ecommerce.jpg",
    highlights: [
      "Custom UI/UX design systems built for brand distinction",
      "Next.js, React, Shopify & headless commerce builds",
      "Payment gateways, tax automation & shipping APIs",
      "95+ Lighthouse performance & WCAG accessibility",
    ],
    deliverables: [
      "Interactive Figma Prototypes",
      "Responsive Production Website / Store",
      "CMS Setup & SEO Foundation",
      "Analytics, Checkout & QA Verification",
    ],
    metric: { value: "+38%", label: "Avg. Conversion Lift" },
    startingPrice: "$3,200",
    timeline: "3 – 6 weeks",
  },
  {
    id: "custom-software",
    slug: "custom-software-app-development",
    title: "Custom Software & App Development",
    shortTitle: "Custom Software & Apps",
    category: "Software & Web",
    icon: "code",
    tagline: "Scalable SaaS products, APIs, and cross-platform mobile apps.",
    description:
      "We turn ambitious product visions into resilient web applications, iOS/Android mobile apps, and cloud-native APIs—backed by automated testing, CI/CD, and clean code.",
    image: "/images/portfolio-mobile.jpg",
    highlights: [
      "iOS & Android apps with React Native & Flutter",
      "Multi-tenant SaaS platforms & internal enterprise tools",
      "REST & GraphQL APIs, cloud DevOps (AWS / GCP / Azure)",
      "Automated testing, security hardening & 24/7 monitoring",
    ],
    deliverables: [
      "Technical Specification & UX Flows",
      "Production Web / Mobile Applications",
      "CI/CD Pipeline & Cloud Infrastructure",
      "Source Ownership & SLA Support Options",
    ],
    metric: { value: "99.9%", label: "Production Uptime" },
    startingPrice: "$6,800",
    timeline: "6 – 14 weeks",
  },
];

export const SERVICE_CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Marketing",
  "AI & Automation",
  "Software & Web",
];
