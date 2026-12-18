export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  metric: string;
  initials: string;
  accent: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Elena Vance",
    role: "Chief Operating Officer",
    company: "Meridian Retail",
    quote:
      "Nexa rebuilt our entire e-commerce storefront and paired it with a high-intent Google Ads strategy. Our checkout conversion climbed 44% in the first quarter alone, and the team communicated clearly at every sprint.",
    metric: "+44% Conversion Lift",
    initials: "EV",
    accent: "bg-[#FF552E] text-[#171719]",
  },
  {
    id: "t2",
    name: "Marcus Sterling",
    role: "VP of Operations",
    company: "Atlas Global Freight",
    quote:
      "Moving 12 logistics hubs off spreadsheets onto a custom ERP built by Nexa eliminated hours of manual reconciliation every single day. Their engineers understand business workflows just as deeply as code.",
    metric: "48% Faster Billing",
    initials: "MS",
    accent: "bg-[#F2EADD] text-[#171719]",
  },
  {
    id: "t3",
    name: "Dr. Ananya Kapoor",
    role: "Managing Director",
    company: "Verve Health Clinics",
    quote:
      "Their AI patient assistant handles more than 70% of our web and WhatsApp inquiries around the clock, books appointments straight into our CRM, and dramatically reduced missed calls.",
    metric: "71% Queries Automated",
    initials: "AK",
    accent: "bg-[#2A2A30] text-[#F2EADD]",
  },
  {
    id: "t4",
    name: "Liam Gallagher",
    role: "Head of Growth",
    company: "Kinetix Cloud Labs",
    quote:
      "Within four months of partnering with Nexa on Google Ads, LinkedIn demand, and technical SEO, our cost per qualified demo dropped by 38% and organic pipeline more than tripled.",
    metric: "5.2x Pipeline ROAS",
    initials: "LG",
    accent: "bg-[#FF552E]/20 text-[#FF7856]",
  },
];

export const FAQS: FaqItem[] = [
  {
    category: "General",
    question: "How quickly can Nexa Digital Solutions start a new project?",
    answer:
      "After our discovery call and signed scope, digital marketing and SEO campaigns typically kick off within 5–7 business days. Custom website, AI chatbot, ERP/CRM, and mobile app engagements begin sprint zero within 1–2 weeks.",
  },
  {
    category: "Services",
    question: "Do you handle both digital marketing and custom software development?",
    answer:
      "Yes. That is our biggest advantage. Instead of juggling separate vendors who blame each other, our marketers, UX designers, AI engineers, and full-stack developers work inside one unified pod focused on measurable growth.",
  },
  {
    category: "Pricing",
    question: "Are your packages fixed-price or monthly retainers?",
    answer:
      "We offer transparent monthly retainers for ongoing growth services (Google Ads, SEO, Social Media, and maintenance SLAs), and milestone-based fixed pricing for websites, e-commerce stores, AI setups, and custom ERP/CRM builds.",
  },
  {
    category: "AI & Automation",
    question: "Is our company data safe when training an AI chatbot?",
    answer:
      "Absolutely. We implement strict retrieval-augmented architectures with role-based permissions, encrypted APIs, and zero-retention enterprise model configurations so your proprietary business data is never used to train public models.",
  },
  {
    category: "Ownership",
    question: "Do we own the source code, ad accounts, and analytics data?",
    answer:
      "100% yes. Upon completion and milestone payment, you retain full ownership of all source code, Figma designs, domains, Google/Meta ad accounts, CRM workflows, and analytics properties.",
  },
  {
    category: "Support",
    question: "What kind of post-launch support do you provide?",
    answer:
      "Every development project includes a 30- to 90-day post-launch warranty covering bug fixes and stabilization. Beyond that, clients can choose optional SLA care plans for updates, monitoring, cloud optimization, and feature sprints.",
  },
];
