import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, Sparkles, TrendingUp } from "lucide-react";
import { HERO_STATS } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal-glow text-[#F2EADD]">
      {/* Warm architectural ambient light orbs behind glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-[#FF552E]/18 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-28 h-[360px] w-[360px] rounded-full bg-[#FF552E]/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 h-[340px] w-[340px] rounded-full bg-[#F2EADD]/8 blur-[95px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-16 lg:pt-24 lg:pb-24">
        {/* Editorial Centered Headline matching the reference aesthetic */}
        <div className="mx-auto max-w-4xl text-center space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 glass-pill rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-[#F2EADD]/90">
            <Sparkles className="h-3.5 w-3.5 text-[#FF552E]" />
            <span>Marketing · AI Automation · Custom Software</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#F2EADD]">
            Built to{" "}
            <span className="bg-gradient-to-r from-[#FF552E] via-[#FF7856] to-[#F2EADD] bg-clip-text text-transparent">
              grow.
            </span>
          </h1>

          <p className="mx-auto text-base sm:text-lg lg:text-xl leading-relaxed text-[#C8BCA8] max-w-2xl">
            Digital marketing, AI chatbots, ERP &amp; CRM platforms, and custom web &amp; mobile
            software—engineered around your business by Nexa Digital Solutions.
          </p>

          {/* Signature Pill Buttons (matching reference screenshot) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="/quote"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FF552E] px-7 py-3.5 text-sm sm:text-base font-bold text-[#171719] shadow-[0_10px_35px_rgba(255,85,46,0.38)] transition-all duration-200 hover:bg-[#FF7856] hover:-translate-y-0.5"
            >
              Start your project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/portfolio"
              className="group w-full sm:w-auto glass-pill inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F2EADD] transition-all duration-200 hover:bg-[#F2EADD]/12 hover:border-[#F2EADD]/35"
            >
              View projects
              <ArrowRight className="h-4 w-4 text-[#FF7856] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Dramatic Wide Glass Showcase Frame */}
        <div className="relative mx-auto max-w-5xl mt-14 lg:mt-16">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-tr from-[#FF552E]/30 via-transparent to-[#F2EADD]/15 blur-2xl opacity-80"
          />

          <div className="relative glass-card-strong overflow-hidden rounded-[2rem] p-2.5 sm:p-3.5">
            {/* Subtle Glass Top Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 mb-2 rounded-2xl bg-[#111113]/60 border border-[#F2EADD]/10">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF552E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F2EADD]/45" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F2EADD]/20" />
              </div>
              <span className="text-[11px] font-medium text-[#C8BCA8] tracking-wide">
                nexadigitalsolutions.com · studio
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF552E]/15 border border-[#FF552E]/35 px-2.5 py-0.5 text-[10px] font-bold text-[#FF7856]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF552E] animate-pulse" />
                Live Suite
              </span>
            </div>

            {/* Image with warm moody architectural tint */}
            <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden rounded-2xl border border-[#F2EADD]/12">
              <Image
                src="/images/about-team.jpg"
                alt="Nexa Digital Solutions studio team building growth systems and custom software"
                width={1280}
                height={720}
                priority
                className="h-full w-full object-cover brightness-[0.82] contrast-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171719]/92 via-[#171719]/25 to-[#FF552E]/10" />

              {/* Bottom Overlay Strip inside Glass Frame */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="glass-card rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 max-w-md">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF7856]">
                    Integrated Digital Agency
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#F2EADD] mt-0.5">
                    Google Ads · SEO · AI Chatbots · ERP &amp; CRM · Custom Apps
                  </p>
                </div>

                <Link
                  href="/services"
                  className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full bg-[#F2EADD] px-4 py-2 text-xs sm:text-sm font-bold text-[#171719] shadow-lg transition-transform hover:scale-105"
                >
                  Explore 6 Services
                  <ArrowRight className="h-3.5 w-3.5 text-[#FF552E]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Floating Glass KPI Pill — Top Right */}
          <div className="hidden md:flex absolute -top-5 -right-5 items-center gap-3 glass-card-strong rounded-2xl px-4 py-3 animate-float-slow">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF552E] text-[#171719]">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#C8BCA8]">
                Avg. Client ROAS
              </p>
              <p className="text-lg font-extrabold text-[#F2EADD] leading-tight">
                4.6x <span className="text-xs font-bold text-[#FF7856]">↑ 32%</span>
              </p>
            </div>
          </div>

          {/* Floating Glass AI Pill — Bottom Left */}
          <div className="hidden md:flex absolute -bottom-5 -left-5 items-center gap-3 glass-card-strong rounded-2xl px-4 py-3 animate-float-delayed">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EADD] text-[#171719]">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#C8BCA8]">
                AI Automation
              </p>
              <p className="text-sm font-extrabold text-[#F2EADD] leading-tight">
                68% Faster Replies
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Glass Stat Row */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl px-5 py-5 transition-all duration-300 hover:border-[#FF552E]/45 hover:-translate-y-0.5"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-[#F2EADD] tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#FF7856]">{stat.label}</p>
              <p className="mt-0.5 text-xs text-[#C8BCA8]/80">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
