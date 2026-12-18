import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesGrid() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#FF552E]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Core Services"
          title="End-to-End Digital Marketing &amp; IT Solutions"
          description="One strategic partner to drive qualified traffic, automate customer workflows, and engineer reliable software platforms built for scale."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 60}>
              <article className="group glass-card h-full flex flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF552E]/45 hover:shadow-[0_24px_55px_rgba(255,85,46,0.12)]">
                {/* Top Icon & Metric */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#F2EADD]/[0.08] border border-[#F2EADD]/15 text-[#FF552E] transition-all duration-300 group-hover:bg-[#FF552E] group-hover:border-[#FF552E] group-hover:text-[#171719]">
                    <ServiceIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-[#F2EADD] leading-none">
                      {service.metric.value}
                    </p>
                    <p className="text-[11px] font-medium text-[#9F9585] mt-1">
                      {service.metric.label}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF7856] mb-2">
                  {service.category}
                </span>

                <h3 className="text-xl font-bold text-[#F2EADD] leading-snug mb-2.5 group-hover:text-[#FF7856] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#C8BCA8] mb-5">
                  {service.tagline}
                </p>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {service.highlights.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#E5DAC8]">
                      <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#FF552E]/15 text-[#FF552E]">
                        <Check className="h-3 w-3 stroke-[2.8]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#F2EADD]/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#9F9585]">
                    From <strong className="text-[#F2EADD]">{service.startingPrice}</strong>
                  </span>
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF7856] transition-all group-hover:text-[#F2EADD] group-hover:gap-2"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="glass-pill inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-[#F2EADD] transition-all duration-200 hover:bg-[#F2EADD] hover:text-[#171719]"
          >
            Explore All Services &amp; Deliverables
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
