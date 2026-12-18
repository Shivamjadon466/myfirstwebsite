import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PricingClient } from "@/components/pages/PricingClient";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent retainers and fixed-scope packages for Google Ads, SEO, AI chatbots, e-commerce websites, and custom ERP/CRM software.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparent Pricing"
        breadcrumb="Pricing"
        title="Flexible Plans Built to Match Your Growth Stage"
        description="Switch between ongoing marketing retainers and fixed-scope web & software builds. No hidden fees, no lock-in traps, full ownership guaranteed."
      />
      <PricingClient />
      <FaqSection />
      <CtaBanner
        title="Need a Tailored Enterprise Proposal?"
        description="Use our interactive quote calculator to scope exact features, channels, and timelines in under 2 minutes."
        primaryLabel="Build Custom Quote"
      />
    </>
  );
}
