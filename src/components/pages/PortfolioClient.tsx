"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Quote, X } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/data/portfolio";
import { Badge } from "@/components/ui/Badge";

export function PortfolioClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | PortfolioCategory>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section className="py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4.5 py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#FF552E] text-[#171719] shadow-[0_8px_24px_rgba(255,85,46,0.3)]"
                    : "glass-pill text-[#C8BCA8] hover:text-[#F2EADD]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group glass-card cursor-pointer h-full flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF552E]/45 hover:shadow-[0_24px_55px_rgba(255,85,46,0.14)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#111113]">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={800}
                  height={600}
                  className="h-full w-full object-cover brightness-[0.88] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171719]/65 via-transparent to-transparent" />
                <div className="absolute top-3.5 left-3.5">
                  <Badge variant="glass">{project.category}</Badge>
                </div>
                <span className="absolute top-3.5 right-3.5 rounded-full bg-[#F2EADD] px-2.5 py-1 text-[11px] font-bold text-[#171719]">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF7856] mb-1.5">
                  {project.client} · {project.industry}
                </p>
                <h3 className="text-xl font-bold text-[#F2EADD] leading-snug mb-2.5 group-hover:text-[#FF7856] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#C8BCA8] mb-5 flex-1">
                  {project.summary}
                </p>

                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F2EADD]/[0.05] border border-[#F2EADD]/10 p-3 mb-4">
                  {project.results.map((r) => (
                    <div key={r.label} className="text-center">
                      <p className="text-sm font-extrabold text-[#F2EADD]">{r.value}</p>
                      <p className="text-[10px] font-medium text-[#9F9585] leading-tight mt-0.5">
                        {r.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#9F9585]">
                    {project.technologies.slice(0, 2).join(" · ")}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[#FF7856] group-hover:text-[#F2EADD] transition-colors">
                    Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Glass Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto custom-scroll rounded-3xl bg-[#1A1A1D] border border-[#F2EADD]/18 shadow-2xl text-[#F2EADD]"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="sticky top-4 float-right mr-4 mt-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171719]/90 border border-[#F2EADD]/20 text-[#F2EADD] shadow-md hover:bg-[#FF552E] hover:text-[#171719] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#111113] -mt-14">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                width={960}
                height={540}
                className="h-full w-full object-cover brightness-[0.9]"
              />
            </div>

            <div className="p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="teal">{selectedProject.category}</Badge>
                  <Badge variant="slate">{selectedProject.industry}</Badge>
                  <Badge variant="slate">{selectedProject.year}</Badge>
                </div>
                <h2
                  id="case-study-title"
                  className="text-2xl sm:text-3xl font-extrabold text-[#F2EADD] leading-tight"
                >
                  {selectedProject.title}
                </h2>
                <p className="text-sm font-semibold text-[#FF7856]">
                  Client: {selectedProject.client}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#F2EADD] p-5 text-[#171719] text-center">
                {selectedProject.results.map((r) => (
                  <div key={r.label}>
                    <p className="text-2xl sm:text-3xl font-extrabold text-[#FF552E]">{r.value}</p>
                    <p className="text-xs font-bold text-[#171719]/80 mt-1">{r.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-[#F2EADD]/[0.05] border border-[#F2EADD]/12 p-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#C8BCA8] mb-2">
                    The Challenge
                  </h3>
                  <p className="text-sm leading-relaxed text-[#E5DAC8]">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FF552E]/10 border border-[#FF552E]/30 p-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#FF7856] mb-2">
                    Our Solution
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F2EADD]">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              {selectedProject.testimonialQuote && (
                <div className="flex items-start gap-3 rounded-2xl border border-[#F2EADD]/12 bg-[#F2EADD]/[0.04] p-5">
                  <Quote className="h-6 w-6 text-[#FF552E] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base italic text-[#F2EADD]">
                    &ldquo;{selectedProject.testimonialQuote}&rdquo;
                  </p>
                </div>
              )}

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#9F9585] mb-3">
                  Technologies &amp; Platforms Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EADD]/[0.06] border border-[#F2EADD]/14 px-3.5 py-1.5 text-xs font-semibold text-[#F2EADD]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#FF552E]" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#F2EADD]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-sm text-[#C8BCA8]">
                  Want similar outcomes for your business?
                </span>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF552E] px-6 py-3 text-sm font-bold text-[#171719] hover:bg-[#FF7856] transition-colors"
                >
                  Start a Similar Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
