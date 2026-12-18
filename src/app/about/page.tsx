import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CORE_VALUES, HERO_STATS, TEAM_MEMBERS } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the strategists, engineers, and AI specialists behind Nexa Digital Solutions.",
};

const VALUE_ICONS = [TrendingUp, ShieldCheck, Eye, Lightbulb];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nexa Digital Solutions"
        breadcrumb="About Us"
        title="Built to Close the Gap Between Marketing &amp; Engineering"
        description="Founded in 2016, Nexa Digital Solutions helps startups, D2C brands, and enterprises turn digital ambition into measurable revenue through performance marketing, AI automation, and custom software."
      />

      {/* Story Section */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FF552E]/12 border border-[#FF552E]/30 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#FF7856]">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F2EADD] leading-tight">
                One Integrated Partner for Growth, Automation &amp; Code
              </h2>
              <p className="text-base leading-relaxed text-[#C8BCA8]">
                Too many companies waste months coordinating between an SEO agency, a separate
                ad buyer, a chatbot freelancer, and an IT vendor who never talk to each other.
                We built Nexa Digital Solutions to fix that broken model.
              </p>
              <p className="text-base leading-relaxed text-[#C8BCA8]">
                Today, our multidisciplinary team of 65+ engineers, UI/UX designers, performance
                marketers, and AI specialists operates across San Francisco, London, and
                Bengaluru—serving over 180 active clients across 18 industries.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF552E] px-6 py-3 text-sm font-bold text-[#171719] transition-all hover:bg-[#FF7856]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#F2EADD] hover:bg-[#F2EADD]/10 transition-colors"
                >
                  See Client Results
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              <div className="glass-card-strong overflow-hidden rounded-3xl p-2.5">
                <div className="overflow-hidden rounded-2xl border border-[#F2EADD]/12">
                  <Image
                    src="/images/about-team.jpg"
                    alt="Nexa Digital Solutions leadership and engineering team"
                    width={960}
                    height={600}
                    className="aspect-[16/10] w-full object-cover brightness-[0.88]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-14 bg-[#111113] border-y border-[#F2EADD]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="glass-card text-center rounded-2xl p-6">
              <p className="text-3xl sm:text-4xl font-extrabold text-[#FF552E]">{stat.value}</p>
              <p className="mt-1.5 text-sm font-bold text-[#F2EADD]">{stat.label}</p>
              <p className="mt-1 text-xs text-[#9F9585]">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision in Cream Contrast */}
      <section className="py-20 bg-[#F2EADD] text-[#171719]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-[#171719]/10 p-8 sm:p-10 shadow-sm space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#171719] text-[#FF552E]">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#171719]">Our Mission</h3>
            <p className="text-base leading-relaxed text-[#4D473F]">
              To empower growing businesses with enterprise-grade software, intelligent AI
              automation, and measurable digital marketing—delivered with speed, clarity, and
              genuine accountability.
            </p>
          </div>

          <div className="rounded-3xl bg-[#171719] text-[#F2EADD] border border-[#171719] p-8 sm:p-10 shadow-xl space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF552E] text-[#171719]">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#F2EADD]">Our Vision</h3>
            <p className="text-base leading-relaxed text-[#C8BCA8]">
              To become the world&apos;s most trusted digital transformation partner—where every
              brand, regardless of size, can harness AI, custom engineering, and performance
              marketing to outpace its industry.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles That Guide Every Engagement"
            description="How we write code, manage ad budgets, communicate with stakeholders, and build lasting partnerships."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <Reveal key={val.title} delay={idx * 60}>
                  <div className="glass-card h-full rounded-2xl p-6 transition-all duration-300 hover:border-[#FF552E]/45 hover:-translate-y-1">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF552E]/15 text-[#FF552E] border border-[#FF552E]/30 mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#F2EADD] mb-2">{val.title}</h3>
                    <p className="text-sm leading-relaxed text-[#C8BCA8]">{val.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 lg:py-24 bg-charcoal-subtle border-t border-[#F2EADD]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="Meet the Team Leading Your Growth"
            description="Seasoned operators who stay hands-on across strategy, architecture, and execution."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 60}>
                <div className="glass-card h-full rounded-3xl p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF552E]/45">
                  <div
                    className={`mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${member.color} border border-[#F2EADD]/15 text-2xl font-extrabold text-[#F2EADD] shadow-xl`}
                  >
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-bold text-[#F2EADD]">{member.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF7856] mt-1 mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm leading-relaxed text-[#C8BCA8]">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 glass-card-strong rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FF552E] text-[#171719]">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-base font-extrabold text-[#F2EADD]">
                  Want to work with our specialists?
                </h4>
                <p className="text-sm text-[#C8BCA8]">
                  We partner with businesses worldwide across time zones.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF552E] px-6 py-3 text-sm font-bold text-[#171719] hover:bg-[#FF7856] transition-colors shrink-0"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
