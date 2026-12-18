import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PortfolioClient } from "@/components/pages/PortfolioClient";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore case studies across Google Ads, SEO, AI chatbots, ERP/CRM platforms, e-commerce websites, and mobile apps built by Nexa Digital Solutions.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        breadcrumb="Portfolio"
        title="Case Studies Built Around Measurable Growth"
        description="Filter our selected projects by service category and click any card to inspect the challenge, architecture, tech stack, and verified outcomes."
      />
      <PortfolioClient />
      <TestimonialsSection />
      <CtaBanner
        title="Ready to Be Our Next Success Story?"
        description="Let's map out how Nexa can elevate your conversion rate, automate manual work, or launch your next flagship product."
      />
    </>
  );
}
