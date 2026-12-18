import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal-glow border-b border-[#F2EADD]/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-[#FF552E]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-48 w-64 rounded-full bg-[#F2EADD]/6 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-22">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 inline-flex items-center gap-1.5 glass-pill rounded-full px-3.5 py-1.5 text-xs font-medium text-[#C8BCA8]"
        >
          <Link href="/" className="hover:text-[#F2EADD] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#9F9585]" />
          <span className="text-[#FF7856]">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF552E]/35 bg-[#FF552E]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#FF7856] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF552E]" />
            {eyebrow}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#F2EADD]">
            {title}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#C8BCA8] max-w-2xl">
            {description}
          </p>
          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>
    </section>
  );
}
