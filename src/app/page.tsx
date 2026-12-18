import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { SITE_CONFIG } from "@/data/site";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ServicesGrid />
      <CompanyIntro />
      <ProcessSteps />
      <PortfolioPreview />
      <TestimonialsSection />
      <FaqSection />

      {/* Home Contact Section */}
      <section className="py-20 lg:py-24 bg-charcoal-subtle border-t border-[#F2EADD]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FF552E]/12 border border-[#FF552E]/30 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#FF7856]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF552E]" />
                Start a Conversation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F2EADD] leading-tight">
                Tell Us About Your Next Big Goal
              </h2>
              <p className="text-base leading-relaxed text-[#C8BCA8]">
                Whether you need high-ROAS Google Ads, a custom AI chatbot, an enterprise
                ERP/CRM platform, or a new website, our team responds within one business day.
              </p>

              <div className="space-y-3.5 pt-2">
                {[
                  { icon: Mail, label: "Email Us", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
                  { icon: Phone, label: "Call Directly", value: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone}` },
                  { icon: MapPin, label: "Headquarters", value: SITE_CONFIG.address },
                  { icon: Clock, label: "Working Hours", value: SITE_CONFIG.hours },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-card flex items-start gap-3.5 rounded-2xl p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF552E]/15 border border-[#FF552E]/30 text-[#FF552E]">
                      <item.icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#9F9585]">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-semibold text-[#F2EADD] hover:text-[#FF7856] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-[#F2EADD]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 glass-card-strong rounded-3xl p-6 sm:p-9">
              <h3 className="text-xl font-extrabold text-[#F2EADD] mb-1.5">
                Send Us a Quick Message
              </h3>
              <p className="text-sm text-[#C8BCA8] mb-6">
                Fill in the details below and a senior strategist will get right back to you.
              </p>
              <ContactForm compact />
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
