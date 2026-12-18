import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

export function PortfolioPreview() {
  const featured = PORTFOLIO_PROJECTS.slice(0, 3);

  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-[#FF552E]/12 blur-[110px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FF552E]/12 border border-[#FF552E]/30 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#FF7856] mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF552E]" />
              Selected Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F2EADD] leading-[1.12]">
              Real Results Across Marketing, AI &amp; Software
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="glass-pill inline-flex items-center gap-2 self-start md:self-auto rounded-full px-6 py-3 text-sm font-bold text-[#F2EADD] transition-all hover:bg-[#FF552E] hover:border-[#FF552E] hover:text-[#171719]"
          >
            View Full Portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 70}>
              <article className="group glass-card h-full flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF552E]/45 hover:shadow-[0_24px_55px_rgba(255,85,46,0.14)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111113]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-[0.9]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171719]/60 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5">
                    <Badge variant="glass">{project.category}</Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold text-[#FF7856] uppercase tracking-wider mb-1.5">
                    {project.client} · {project.industry}
                  </p>
                  <h3 className="text-lg font-bold text-[#F2EADD] leading-snug mb-2.5 group-hover:text-[#FF7856] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#C8BCA8] mb-5 flex-1">
                    {project.summary}
                  </p>

                  {/* Glass Metrics Row */}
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

                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F2EADD] hover:text-[#FF552E] transition-colors"
                  >
                    Read case study
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
