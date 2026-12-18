import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BlogClient } from "@/components/pages/BlogClient";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Actionable playbooks on Google Ads, SEO, AI chatbots, ERP & CRM software, and modern web development from Nexa Digital Solutions.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Insights"
        breadcrumb="Blog"
        title="Playbooks for Digital Growth, AI &amp; Software Scale"
        description="Practical frameworks written by our marketers, engineers, and AI architects—zero fluff, ready to apply."
      />
      <BlogClient />
      <CtaBanner
        title="Want These Strategies Built For Your Brand?"
        description="Get a tailored audit covering your ads, SEO, automation opportunities, or software roadmap."
        primaryLabel="Request Free Audit"
      />
    </>
  );
}
