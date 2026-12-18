export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  color: string;
}

export interface OfficeInfo {
  city: string;
  badge: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export const SITE_CONFIG = {
  name: "Nexa Digital Solutions",
  shortName: "Nexa",
  tagline: "Digital Marketing & IT Solutions Agency",
  description:
    "We help ambitious brands accelerate growth with performance marketing, AI automation, enterprise ERP & CRM software, and custom web & mobile engineering.",
  email: "hello@nexadigitalsolutions.com",
  salesEmail: "sales@nexadigitalsolutions.com",
  phone: "+1 (415) 890-4320",
  whatsapp: "+1 (415) 890-4321",
  address: "548 Market Street, Suite 420, San Francisco, CA 94104",
  hours: "Mon – Fri: 9:00 AM – 6:30 PM EST",
  year: 2026,
  socials: [
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Twitter", href: "https://x.com" },
    { name: "Instagram", href: "https://instagram.com" },
    { name: "YouTube", href: "https://youtube.com" },
  ],
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const HERO_STATS: StatItem[] = [
  { value: "240+", label: "Projects Delivered", detail: "Across 18 industries globally" },
  { value: "98%", label: "Client Retention", detail: "Long-term growth partnerships" },
  { value: "4.6x", label: "Average Ad ROAS", detail: "Measured across managed spend" },
  { value: "65+", label: "Specialists", detail: "Engineers, strategists & designers" },
];

export const PARTNER_LOGOS = [
  "Stratos Cloud",
  "Meridian Retail",
  "Verve Health",
  "Kinetix Labs",
  "Northstar FinTech",
  "Atlas Logistics",
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Audit",
    description:
      "We analyze your business goals, competitive landscape, technical stack, and growth bottlenecks to build a clear opportunity map.",
  },
  {
    number: "02",
    title: "Strategy & Blueprint",
    description:
      "You receive a measurable roadmap covering architecture, UX wireframes, campaign channels, KPIs, milestones, and fixed timelines.",
  },
  {
    number: "03",
    title: "Build, Launch & Scale",
    description:
      "Our engineering and growth pods ship in agile two-week sprints with transparent demos, QA testing, and conversion tracking.",
  },
  {
    number: "04",
    title: "Optimize & Support",
    description:
      "Post-launch, we monitor performance, refine ad bids, train AI workflows, and provide proactive SLA-backed technical support.",
  },
];

export const CORE_VALUES = [
  {
    title: "Outcome-Driven Execution",
    description:
      "Every line of code and every ad dollar is tied directly to revenue, efficiency, or measurable customer satisfaction.",
  },
  {
    title: "Engineering Precision",
    description:
      "We build secure, maintainable software architectures designed to scale smoothly from early traction to enterprise volume.",
  },
  {
    title: "Radical Transparency",
    description:
      "Live KPI dashboards, clear sprint tracking, and honest communication—zero vanity metrics, zero hidden surprises.",
  },
  {
    title: "AI-First Thinking",
    description:
      "We thoughtfully embed automation and AI into marketing funnels and internal workflows to give our clients an unfair speed edge.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Arjun Mehta",
    role: "Founder & CEO",
    bio: "Former enterprise architect with 12+ years scaling SaaS platforms, ERP rollouts, and digital transformation programs.",
    initials: "AM",
    color: "from-[#171719] to-[#2E2E35]",
  },
  {
    name: "Sophia Reynolds",
    role: "VP of Digital Marketing",
    bio: "Performance marketer managing $25M+ in lifetime Google & Meta ad spend with a focus on B2B and e-commerce ROAS.",
    initials: "SR",
    color: "from-[#FF552E] to-[#FF7856]",
  },
  {
    name: "Daniel Okafor",
    role: "Head of Software Engineering",
    bio: "Full-stack and mobile engineering leader specializing in React, Next.js, Node, cloud infrastructure, and ERP/CRM systems.",
    initials: "DO",
    color: "from-[#222226] to-[#FF552E]",
  },
  {
    name: "Priya Nair",
    role: "Director of AI & Automation",
    bio: "Designs conversational AI agents, RAG knowledge systems, and end-to-end CRM workflow automation for global teams.",
    initials: "PN",
    color: "from-[#E6441F] to-[#171719]",
  },
];

export const OFFICES: OfficeInfo[] = [
  {
    city: "San Francisco (HQ)",
    badge: "North America",
    address: "548 Market Street, Suite 420, San Francisco, CA 94104",
    phone: "+1 (415) 890-4320",
    email: "hello@nexadigitalsolutions.com",
    hours: "Mon – Fri: 9:00 AM – 6:30 PM PST",
  },
  {
    city: "London",
    badge: "EMEA",
    address: "30 St Mary Axe, Level 14, London EC3A 8EP, UK",
    phone: "+44 20 7946 0842",
    email: "emea@nexadigitalsolutions.com",
    hours: "Mon – Fri: 9:00 AM – 6:00 PM GMT",
  },
  {
    city: "Bengaluru",
    badge: "Engineering Hub",
    address: "Prestige Tech Park, Outer Ring Road, Bengaluru 560103",
    phone: "+91 80 4120 7890",
    email: "tech@nexadigitalsolutions.com",
    hours: "Mon – Fri: 9:30 AM – 7:00 PM IST",
  },
];
