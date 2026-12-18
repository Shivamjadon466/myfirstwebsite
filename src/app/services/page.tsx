import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesClient } from "@/components/pages/ServicesClient";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Nexa Digital Solutions' Google Ads, SEO, Social Media, AI Chatbots, ERP & CRM, Website, E-commerce, and Custom App Development services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Deliver"
        breadcrumb="Services"
        title="Full-Spectrum Marketing, AI & Software Services"
        description="Filter by discipline to explore our capabilities, deliverables, typical outcomes, and starting investment across every practice area."
      />
      <ServicesClient />
      <ProcessSteps />
      <FaqSection />
      <CtaBanner
        title="Not Sure Which Service Fits Best?"
        description="Tell us your business bottleneck and we'll recommend the highest-ROI roadmap across marketing, AI, and engineering."
        primaryLabel="Get a Custom Quote"
      />
    </>
  );
}
