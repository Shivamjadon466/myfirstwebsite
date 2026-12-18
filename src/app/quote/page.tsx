import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteClient } from "@/components/pages/QuoteClient";
import { TrustStrip } from "@/components/sections/TrustStrip";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Build a custom scope and get an instant estimate for digital marketing, AI chatbots, ERP & CRM, websites, e-commerce, and custom apps.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Free Project Estimator"
        breadcrumb="Get a Quote"
        title="Get a Tailored Proposal &amp; Instant Estimate"
        description="Select your services, target timeline, and company size to preview an estimated range—then submit for a formal line-item roadmap within 24 hours."
      />
      <QuoteClient />
      <TrustStrip />
    </>
  );
}
