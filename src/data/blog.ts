export type BlogCategory =
  | "Digital Marketing"
  | "SEO & Content"
  | "AI & Automation"
  | "Software & ERP"
  | "Web & UX";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  featured?: boolean;
}

export const BLOG_CATEGORIES: Array<"All" | BlogCategory> = [
  "All",
  "Digital Marketing",
  "SEO & Content",
  "AI & Automation",
  "Software & ERP",
  "Web & UX",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "ai-chatbots-2026",
    slug: "ai-chatbots-lead-qualification-playbook",
    title: "How AI Chatbots & Workflow Automation Cut Lead Response Times by 68%",
    category: "AI & Automation",
    author: "Priya Nair",
    authorRole: "Director of AI & Automation",
    date: "Dec 10, 2026",
    readTime: "6 min read",
    image: "/images/portfolio-ai.jpg",
    excerpt:
      "Modern buyers expect instant, accurate answers across web and WhatsApp. Learn how retrieval-augmented AI agents turn after-hours traffic into booked pipeline.",
    featured: true,
    content: [
      "Speed-to-lead remains one of the highest-leverage metrics in both B2B and e-commerce growth. Industry studies consistently show that responding within five minutes increases qualification rates dramatically—yet most lean teams struggle to cover nights, weekends, and multilingual inquiries.",
      "Modern AI assistants powered by Retrieval-Augmented Generation (RAG) solve this without resorting to rigid scripted menus. By grounding the model strictly in your verified help docs, pricing tables, and product catalog, chatbots answer complex customer questions accurately while enforcing strict brand guardrails.",
      "The real magic happens when conversational AI connects directly to your CRM and calendar. Instead of merely answering questions, the assistant qualifies budget and timeline, checks live availability, books discovery calls, and logs structured notes inside HubSpot, Salesforce, or your custom ERP.",
      "To launch successfully, start with the top 20 repetitive questions your sales and support teams handle every week, wire up clean human handoff triggers for edge cases, and monitor resolution rates weekly to refine prompts and knowledge sources.",
    ],
    keyTakeaways: [
      "Ground AI assistants strictly in approved company documentation to eliminate hallucinations.",
      "Connect chat widgets directly to CRM deal stages, calendar booking, and WhatsApp alerts.",
      "Measure containment rate, CSAT, and booked-meeting conversion rather than raw chat volume.",
    ],
  },
  {
    id: "google-ads-roas",
    slug: "scaling-google-ads-profitably-with-server-side-tracking",
    title: "Scaling Google Ads Profitably with Server-Side Conversion Tracking",
    category: "Digital Marketing",
    author: "Sophia Reynolds",
    authorRole: "VP of Digital Marketing",
    date: "Dec 2, 2026",
    readTime: "7 min read",
    image: "/images/portfolio-marketing.jpg",
    excerpt:
      "Third-party cookie loss quietly drains ad efficiency. Discover the server-side attribution blueprint that helped our clients lift ROAS above 4.6x.",
    content: [
      "When browser privacy restrictions strip conversion signals from client-side pixels, Google's bidding algorithms fly partially blind—overpaying for low-intent clicks while undervaluing high-margin buyers.",
      "Server-side tagging combined with Enhanced Conversions restores signal integrity. By sending hashed first-party conversion events from your server or CRM directly to Google Ads, smart bidding optimizes toward qualified SQLs and real net revenue instead of hollow form fills.",
      "Pair clean data with disciplined campaign architecture: separate high-intent brand and non-brand search terms, use dedicated message-matched landing pages, and prune wasted spend weekly using search-term n-gram analysis.",
    ],
    keyTakeaways: [
      "Feed offline CRM revenue stages back into Google Ads to train value-based bidding.",
      "Match ad headline intent directly to your landing page hero and proof section.",
      "Audit search terms and mobile load speed every two weeks to protect margins.",
    ],
  },
  {
    id: "erp-vs-spreadsheets",
    slug: "signs-your-growing-company-needs-custom-erp-crm",
    title: "7 Clear Signs It's Time to Replace Spreadsheets with a Custom ERP & CRM",
    category: "Software & ERP",
    author: "Arjun Mehta",
    authorRole: "Founder & CEO",
    date: "Nov 24, 2026",
    readTime: "5 min read",
    image: "/images/portfolio-erp.svg",
    excerpt:
      "Spreadsheets are great at launch, but costly at scale. Here's how to spot operational drag and transition smoothly to a unified cloud platform.",
    content: [
      "Every high-growth company hits an inflection point where disconnected spreadsheets, accounting apps, and email threads start slowing down revenue delivery more than helping it.",
      "Common warning signs include duplicated manual data entry across teams, delayed monthly invoicing, inventory mismatches between sales and fulfillment, and executives waiting days for reliable margin reports.",
      "Modern custom ERP & CRM builds no longer require 18-month legacy implementations. With modular cloud architectures, teams can ship the highest-ROI workflows first—such as quotes, invoicing, and pipeline tracking—and expand organically without disrupting daily operations.",
    ],
    keyTakeaways: [
      "Prioritize rolling out the 2–3 core workflows causing the most manual rework first.",
      "Build role-based dashboards so sales, finance, and operations share one live source of truth.",
      "Automate invoicing, reminders, and stock thresholds from day one to capture immediate ROI.",
    ],
  },
  {
    id: "technical-seo-2026",
    slug: "technical-seo-checklist-for-modern-react-websites",
    title: "The Technical SEO Checklist for High-Growth Next.js & E-commerce Sites",
    category: "SEO & Content",
    author: "Sophia Reynolds",
    authorRole: "VP of Digital Marketing",
    date: "Nov 15, 2026",
    readTime: "8 min read",
    image: "/images/blog-seo.jpg",
    excerpt:
      "Core Web Vitals, structured schema, clean URL architecture, and topic clusters—the essential playbook for compounding organic search traffic.",
    content: [
      "Great content rarely ranks when trapped inside slow, poorly structured websites. Technical SEO ensures search engines can crawl, understand, and confidently prioritize your most valuable pages.",
      "Start with speed and stability: optimize hero images, eliminate layout shifts, serve static or edge-cached HTML wherever possible, and keep mobile interaction delays minimal.",
      "Then reinforce topical authority using structured JSON-LD schema (Organization, Service, FAQ, Product), clear internal linking between pillar pages and supporting guides, and concise meta titles engineered for click-through rate.",
    ],
    keyTakeaways: [
      "Target sub-2.0s Largest Contentful Paint on mobile product and service pages.",
      "Deploy rich schema markup to unlock enhanced search snippets and higher CTR.",
      "Organize content into focused topic clusters mapped to real buyer search intent.",
    ],
  },
  {
    id: "ecommerce-cro",
    slug: "conversion-rate-patterns-for-modern-ecommerce-storefronts",
    title: "10 Checkout & UX Patterns That Lift E-commerce Conversions Instantly",
    category: "Web & UX",
    author: "Daniel Okafor",
    authorRole: "Head of Software Engineering",
    date: "Nov 6, 2026",
    readTime: "6 min read",
    image: "/images/portfolio-ecommerce.jpg",
    excerpt:
      "Small friction points kill mobile sales. These battle-tested design patterns reduce cart abandonment and boost average order value.",
    content: [
      "Driving more traffic to a leaky storefront simply multiplies customer acquisition cost. Before increasing ad budgets, audit your product detail pages and mobile checkout experience end to end.",
      "Sticky add-to-cart controls, transparent shipping and return badges, fast instant-search filters, social proof near the primary CTA, and express payment options consistently deliver double-digit conversion gains.",
      "Always pair UX enhancements with clean event analytics so you can measure drop-off at every funnel step—from collection view to completed payment—and iterate confidently.",
    ],
    keyTakeaways: [
      "Eliminate surprise fees before checkout and offer guest + express wallet payments.",
      "Surface delivery estimates, warranty badges, and authentic reviews right by the CTA.",
      "Optimize thumb-friendly mobile navigation and sub-second product filtering.",
    ],
  },
  {
    id: "mobile-app-architecture",
    slug: "choosing-cross-platform-vs-native-for-your-business-app",
    title: "Cross-Platform vs. Native: Choosing the Right Mobile App Architecture",
    category: "Software & ERP",
    author: "Daniel Okafor",
    authorRole: "Head of Software Engineering",
    date: "Oct 28, 2026",
    readTime: "5 min read",
    image: "/images/portfolio-mobile.jpg",
    excerpt:
      "React Native, Flutter, or Swift/Kotlin? A practical decision framework to balance speed-to-market, UX polish, and long-term maintenance cost.",
    content: [
      "Choosing a mobile stack early affects everything from hiring velocity and release cadence to hardware performance. Fortunately, modern cross-platform frameworks like React Native and Flutter have narrowed the performance gap dramatically.",
      "For 85% of SaaS companions, booking platforms, e-commerce apps, and internal field tools, a single shared TypeScript or Dart codebase cuts build and maintenance costs by 35–45% while delivering genuinely native animations and responsiveness.",
      "Reserve fully separate native codebases for specialized AR/VR rendering, heavy on-device video pipelines, or ultra-low-latency hardware integrations where platform-specific APIs dominate.",
    ],
    keyTakeaways: [
      "Cross-platform frameworks let product teams ship iOS and Android features simultaneously.",
      "Plan offline caching, biometric security, and CI/CD release pipelines from sprint one.",
      "Prioritize API contract design so web dashboards and mobile apps share backend logic.",
    ],
  },
];
