"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  const active = TESTIMONIALS[activeIndex];

  return (
    <section className="py-20 lg:py-24 bg-charcoal-subtle border-y border-[#F2EADD]/10 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#FF552E]/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Testimonials"
          title="Loved by Founders, CMOs &amp; Ops Leaders"
          description="Don't just take our word for it—see how ambitious teams accelerate revenue and eliminate operational friction with Nexa."
        />

        {/* Featured Glass Spotlight */}
        <div className="glass-card-strong rounded-3xl p-8 sm:p-10 lg:p-12 mb-8 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#FF552E]/18 blur-3xl"
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-1 text-[#FF552E]">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="h-4.5 w-4.5 fill-current" />
                ))}
                <span className="ml-2 text-xs font-bold uppercase tracking-wider text-[#F2EADD]/80">
                  Verified Client Review
                </span>
              </div>
              <Quote className="h-9 w-9 text-[#FF552E]/60" />
              <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed text-[#F2EADD]">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-6 lg:border-l lg:border-[#F2EADD]/12 lg:pl-8">
              <div className="flex items-center gap-3.5">
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#FF552E] text-base font-extrabold text-[#171719]">
                  {active.initials}
                </div>
                <div>
                  <p className="text-base font-bold text-[#F2EADD]">{active.name}</p>
                  <p className="text-xs text-[#C8BCA8]">{active.role}</p>
                  <p className="text-xs font-semibold text-[#FF7856]">{active.company}</p>
                </div>
              </div>

              <div className="glass-card rounded-2xl px-4 py-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8BCA8]">
                  Measured Impact
                </p>
                <p className="text-xl font-extrabold text-[#FF7856] mt-0.5">
                  {active.metric}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#9F9585] font-medium">
                  0{activeIndex + 1} / 0{TESTIMONIALS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F2EADD] transition-colors hover:bg-[#FF552E] hover:border-[#FF552E] hover:text-[#171719] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F2EADD] transition-colors hover:bg-[#FF552E] hover:border-[#FF552E] hover:text-[#171719] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer backdrop-blur-md ${
                  isActive
                    ? "border-[#FF552E] bg-[#FF552E]/12 shadow-lg"
                    : "border-[#F2EADD]/12 bg-[#F2EADD]/[0.03] hover:border-[#F2EADD]/25 hover:bg-[#F2EADD]/[0.06]"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${item.accent}`}
                  >
                    {item.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#F2EADD] truncate">{item.name}</p>
                    <p className="text-[11px] text-[#9F9585] truncate">{item.company}</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-[#FF7856]">{item.metric}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
