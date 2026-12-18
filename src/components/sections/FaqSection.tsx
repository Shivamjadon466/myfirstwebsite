"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS, type FaqItem } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FaqSectionProps {
  items?: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function FaqSection({
  items = FAQS,
  eyebrow = "Frequently Asked Questions",
  title = "Clear Answers Before We Start",
  description = "Everything you need to know about our engagement model, timelines, ownership, and post-launch support.",
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="space-y-3.5">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border backdrop-blur-md transition-all duration-200 ${
                  isOpen
                    ? "border-[#FF552E]/50 bg-[#FF552E]/[0.07]"
                    : "border-[#F2EADD]/12 bg-[#F2EADD]/[0.03] hover:border-[#F2EADD]/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF7856] mb-1">
                      {faq.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#F2EADD] leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                      isOpen
                        ? "bg-[#FF552E] text-[#171719] rotate-180"
                        : "bg-[#F2EADD]/10 text-[#F2EADD]"
                    }`}
                  >
                    <ChevronDown className="h-4.5 w-4.5" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm sm:text-base leading-relaxed text-[#C8BCA8] animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
