import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, ShieldCheck, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function CompanyIntro() {
  return (
    <section className="py-20 lg:py-24 bg-[#121214]/70 border-y border-[#F2EADD]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="glass-card-strong overflow-hidden rounded-3xl p-2.5">
                <div className="overflow-hidden rounded-2xl border border-[#F2EADD]/12">
                  <Image
                    src="/images/about-team.jpg"
                    alt="Nexa Digital Solutions engineering and digital marketing team collaborating"
                    width={960}
                    height={600}
                    className="aspect-[16/10] w-full object-cover brightness-[0.88]"
                  />
                </div>
              </div>
              {/* Experience Overlay Card */}
              <div className="absolute -bottom-5 right-4 sm:right-6 rounded-2xl bg-[#FF552E] px-6 py-4 text-[#171719] shadow-[0_18px_40px_rgba(255,85,46,0.35)]">
                <p className="text-3xl font-extrabold leading-none">10+</p>
                <p className="text-xs font-bold mt-1">
                  Years Building Leaders
                </p>
              </div>
              {/* Top Accent Pill */}
              <div className="hidden sm:flex absolute -top-4 -left-4 items-center gap-2 glass-card-strong rounded-full px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-[#FF552E]" />
                <span className="text-xs font-bold text-[#F2EADD]">
                  ISO-Aligned Delivery Standards
                </span>
              </div>
            </div>
          </Reveal>

          {/* Content Column */}
          <Reveal delay={100} className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FF552E]/12 border border-[#FF552E]/30 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#FF7856]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF552E]" />
              About Nexa Digital Solutions
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F2EADD] leading-[1.12]">
              Where Performance Marketing Meets Enterprise Engineering
            </h2>

            <p className="text-base leading-relaxed text-[#C8BCA8]">
              Most businesses are forced to stitch together separate ad agencies, freelance
              designers, and disconnected dev shops. At Nexa Digital Solutions, our strategists,
              AI engineers, and software architects operate as a single integrated growth team.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                {
                  icon: Zap,
                  title: "Agile Speed",
                  desc: "Two-week sprints with live demos and fast iterations.",
                },
                {
                  icon: ShieldCheck,
                  title: "Secure by Design",
                  desc: "Cloud-hardened APIs, GDPR-ready data & clean code.",
                },
                {
                  icon: Award,
                  title: "ROI Obsessed",
                  desc: "Every decision anchored to revenue & efficiency KPIs.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="glass-card rounded-2xl p-4 transition-all hover:border-[#FF552E]/45"
                >
                  <item.icon className="h-5 w-5 text-[#FF552E] mb-2.5" />
                  <h3 className="text-sm font-bold text-[#F2EADD]">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[#C8BCA8] mt-1">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3.5 pt-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF552E] px-6 py-3 text-sm font-bold text-[#171719] transition-all hover:bg-[#FF7856]"
              >
                Meet Our Team &amp; Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#F2EADD] transition-colors hover:bg-[#F2EADD]/10"
              >
                Schedule Discovery Call
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
