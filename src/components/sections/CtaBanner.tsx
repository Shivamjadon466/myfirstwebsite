import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck2 } from "lucide-react";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title = "Ready to Accelerate Your Growth with Nexa?",
  description = "Share your goals and get a tailored strategy roadmap covering marketing channels, AI automation, or custom software scope—with zero obligation.",
  primaryLabel = "Get a Free Quote",
  primaryHref = "/quote",
  secondaryLabel = "Book a Call",
  secondaryHref = "/contact",
}: CtaBannerProps) {
  return (
    <section className="py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] glass-card-strong px-6 py-14 sm:px-12 sm:py-18 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[580px] rounded-full bg-[#FF552E]/25 blur-[100px]"
          />
          <div className="relative max-w-2xl mx-auto space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF552E]/35 bg-[#FF552E]/12 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#FF7856]">
              Let&apos;s Build Together
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F2EADD] leading-[1.08]">
              {title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#C8BCA8]">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
              <Link
                href={primaryHref}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FF552E] px-7 py-3.5 text-sm font-bold text-[#171719] shadow-[0_12px_35px_rgba(255,85,46,0.38)] transition-all hover:bg-[#FF7856] hover:-translate-y-0.5"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={secondaryHref}
                className="w-full sm:w-auto glass-pill inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-[#F2EADD] transition-all hover:bg-[#F2EADD]/12"
              >
                <CalendarCheck2 className="h-4 w-4 text-[#FF7856]" />
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
