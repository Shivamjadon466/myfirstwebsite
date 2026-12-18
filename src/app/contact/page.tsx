import type { Metadata } from "next";
import { Clock, Globe2, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { OFFICES, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Nexa Digital Solutions offices in San Francisco, London, and Bengaluru.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        breadcrumb="Contact"
        title="Let's Talk About Your Growth &amp; Technology Goals"
        description="Have a project in mind or questions about our retainers? Reach out to our global team and expect a thoughtful reply within one business day."
      />

      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-5">
              <div className="glass-card-strong rounded-3xl p-7 sm:p-8 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FF7856]">
                    <MessageSquare className="h-3.5 w-3.5" />
                    Direct Channels
                  </span>
                  <h2 className="mt-2 text-2xl font-extrabold text-[#F2EADD] leading-tight">
                    Speak Directly With Senior Strategists
                  </h2>
                  <p className="mt-2 text-sm text-[#C8BCA8] leading-relaxed">
                    No call centers or hand-offs—your inquiry goes straight to the practice
                    leads across marketing, AI, and engineering.
                  </p>
                </div>

                <div className="space-y-3.5 text-sm">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3.5 rounded-2xl bg-[#F2EADD]/[0.05] border border-[#F2EADD]/12 p-4 transition-colors hover:bg-[#F2EADD]/10 hover:border-[#FF552E]/45"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF552E] text-[#171719]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#FF7856] font-semibold">
                        General Inquiries
                      </p>
                      <p className="font-bold text-[#F2EADD]">{SITE_CONFIG.email}</p>
                    </div>
                  </a>

                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="flex items-center gap-3.5 rounded-2xl bg-[#F2EADD]/[0.05] border border-[#F2EADD]/12 p-4 transition-colors hover:bg-[#F2EADD]/10 hover:border-[#FF552E]/45"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2EADD] text-[#171719]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#C8BCA8] font-semibold">
                        Phone &amp; WhatsApp
                      </p>
                      <p className="font-bold text-[#F2EADD]">{SITE_CONFIG.phone}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-2xl bg-[#F2EADD]/[0.05] border border-[#F2EADD]/12 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2EADD]/10 text-[#FF552E]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#9F9585] font-semibold">
                        Business Hours
                      </p>
                      <p className="font-semibold text-[#F2EADD]">{SITE_CONFIG.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#FF552E]/30 bg-[#FF552E]/10 p-5 flex items-start gap-3.5">
                <Globe2 className="h-6 w-6 text-[#FF552E] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-extrabold text-[#F2EADD]">
                    Average Response Time: Under 4 Hours
                  </h3>
                  <p className="text-xs leading-relaxed text-[#C8BCA8] mt-1">
                    Supporting clients seamlessly across North America, Europe, Middle East,
                    and APAC time zones.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 glass-card-strong rounded-3xl p-6 sm:p-10">
              <h2 className="text-2xl font-extrabold text-[#F2EADD] mb-1.5">
                Send Us a Message
              </h2>
              <p className="text-sm text-[#C8BCA8] mb-7">
                Complete the form below and we&apos;ll schedule a free 30-minute discovery call.
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Global Offices */}
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-[#F2EADD] text-center mb-8">
              Our Global Offices
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {OFFICES.map((office) => (
                <div
                  key={office.city}
                  className="glass-card rounded-3xl p-6 transition-all hover:border-[#FF552E]/45 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#F2EADD]">{office.city}</h3>
                    <span className="rounded-full bg-[#FF552E]/15 border border-[#FF552E]/35 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF7856]">
                      {office.badge}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-[#C8BCA8]">
                    <MapPin className="h-4 w-4 text-[#FF552E] shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-[#C8BCA8]">
                    <Phone className="h-4 w-4 text-[#FF552E] shrink-0" />
                    <a href={`tel:${office.phone}`} className="hover:text-[#F2EADD] font-medium">
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-[#C8BCA8]">
                    <Mail className="h-4 w-4 text-[#FF552E] shrink-0" />
                    <a href={`mailto:${office.email}`} className="hover:text-[#F2EADD] font-medium">
                      {office.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-[#9F9585] pt-2 border-t border-[#F2EADD]/10">
                    <Clock className="h-3.5 w-3.5 text-[#9F9585] shrink-0" />
                    <span>{office.hours}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
