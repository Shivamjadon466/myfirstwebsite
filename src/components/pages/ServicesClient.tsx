"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, Sparkles } from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
} from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Badge } from "@/components/ui/Badge";

export function ServicesClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ServiceCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <section className="py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Glass Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {SERVICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#FF552E] text-[#171719] shadow-[0_8px_24px_rgba(255,85,46,0.3)]"
                    : "glass-pill text-[#C8BCA8] hover:text-[#F2EADD] hover:border-[#F2EADD]/30"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Detailed Glass Service Cards */}
        <div className="space-y-10">
          {filtered.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-28 glass-card-strong rounded-3xl p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:border-[#FF552E]/40"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Image Side */}
                  <div className={`lg:col-span-5 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative overflow-hidden rounded-2xl border border-[#F2EADD]/15 bg-[#111113]">
                      <Image
                        src={service.image}
                        alt={service.title}
                        width={800}
                        height={600}
                        className="aspect-[4/3] w-full object-cover brightness-[0.88] transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl bg-[#171719]/85 border border-[#F2EADD]/15 px-4 py-2.5 backdrop-blur-md text-[#F2EADD]">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#FF7856] font-semibold">
                            Typical Impact
                          </p>
                          <p className="text-sm font-extrabold">
                            {service.metric.value}{" "}
                            <span className="font-medium text-[#C8BCA8]">
                              {service.metric.label}
                            </span>
                          </p>
                        </div>
                        <Badge variant="glass">
                          <Clock className="h-3 w-3 text-[#FF552E]" />
                          {service.timeline}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF552E] text-[#171719]">
                        <ServiceIcon name={service.icon} className="h-6 w-6" />
                      </div>
                      <Badge variant="teal">{service.category}</Badge>
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F2EADD] leading-tight">
                        {service.title}
                      </h2>
                      <p className="mt-2 text-base font-semibold text-[#FF7856]">
                        {service.tagline}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-[#C8BCA8]">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F2EADD] mb-3">
                          Capabilities
                        </h3>
                        <ul className="space-y-2">
                          {service.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-sm text-[#E5DAC8]">
                              <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#FF552E]/15 text-[#FF552E]">
                                <Check className="h-3 w-3 stroke-[2.8]" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl bg-[#F2EADD]/[0.05] border border-[#F2EADD]/12 p-4">
                        <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F2EADD] mb-3">
                          <Sparkles className="h-3.5 w-3.5 text-[#FF552E]" />
                          Key Deliverables
                        </h3>
                        <ul className="space-y-2">
                          {service.deliverables.map((del) => (
                            <li key={del} className="text-sm font-medium text-[#E5DAC8] flex items-center gap-2">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FF552E] shrink-0" />
                              {del}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#F2EADD]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#9F9585]">
                          Starting Investment
                        </p>
                        <p className="text-2xl font-extrabold text-[#F2EADD]">
                          {service.startingPrice}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href="/quote"
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF552E] px-6 py-3 text-sm font-bold text-[#171719] transition-all hover:bg-[#FF7856]"
                        >
                          Request Proposal
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                          href="/pricing"
                          className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#F2EADD] hover:bg-[#F2EADD]/10 transition-colors"
                        >
                          Compare Plans
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
