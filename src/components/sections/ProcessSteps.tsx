import React from "react";
import { PROCESS_STEPS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSteps() {
  return (
    <section className="py-20 lg:py-24 bg-[#F2EADD] text-[#171719]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          theme="light"
          eyebrow="How We Work"
          title="A Proven 4-Step Delivery Framework"
          description="Clear milestones, transparent sprint boards, and zero guesswork—from first strategy call to ongoing post-launch growth."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 70}>
              <div className="relative h-full rounded-3xl border border-[#171719]/10 bg-white/75 backdrop-blur-md p-7 shadow-[0_14px_35px_rgba(23,23,25,0.06)] transition-all duration-300 hover:bg-white hover:border-[#FF552E]/50 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF552E] text-base font-extrabold text-[#171719] shadow-sm">
                    {step.number}
                  </span>
                  {index < PROCESS_STEPS.length - 1 && (
                    <span className="hidden lg:block h-px w-16 bg-gradient-to-r from-[#FF552E]/50 to-transparent" />
                  )}
                </div>
                <h3 className="text-xl font-extrabold text-[#171719] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4D473F]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
