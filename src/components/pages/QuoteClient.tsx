"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

interface ServicePricingMeta {
  min: number;
  max: number;
  unit: "monthly" | "project";
  weeks: string;
}

const SERVICE_ESTIMATES: Record<string, ServicePricingMeta> = {
  "google-ads": { min: 1499, max: 3500, unit: "monthly", weeks: "1–2 wks launch" },
  "seo-smm": { min: 1199, max: 2800, unit: "monthly", weeks: "Ongoing monthly" },
  "ai-automation": { min: 2500, max: 6500, unit: "project", weeks: "2–4 wks" },
  "erp-crm": { min: 8500, max: 22000, unit: "project", weeks: "6–12 wks" },
  "web-ecommerce": { min: 3200, max: 9500, unit: "project", weeks: "3–6 wks" },
  "custom-software": { min: 6800, max: 18500, unit: "project", weeks: "6–14 wks" },
};

const TIMELINES = [
  { id: "urgent", label: "ASAP (2–4 Weeks)", multiplier: 1.15 },
  { id: "standard", label: "Standard (1–2 Months)", multiplier: 1 },
  { id: "flexible", label: "Flexible (3+ Months)", multiplier: 0.95 },
];

const COMPANY_SIZES = ["Startup (1–10)", "Growing (11–50)", "Mid-Market (51–250)", "Enterprise (250+)"];

export function QuoteClient() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "google-ads",
    "web-ecommerce",
  ]);
  const [timelineId, setTimelineId] = useState("standard");
  const [companySize, setCompanySize] = useState("Growing (11–50)");
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    goals: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const timelineMultiplier =
    TIMELINES.find((t) => t.id === timelineId)?.multiplier ?? 1;

  const estimate = useMemo(() => {
    let monthlyMin = 0;
    let monthlyMax = 0;
    let projectMin = 0;
    let projectMax = 0;

    selectedServices.forEach((id) => {
      const meta = SERVICE_ESTIMATES[id];
      if (!meta) return;
      if (meta.unit === "monthly") {
        monthlyMin += Math.round(meta.min * timelineMultiplier);
        monthlyMax += Math.round(meta.max * timelineMultiplier);
      } else {
        projectMin += Math.round(meta.min * timelineMultiplier);
        projectMax += Math.round(meta.max * timelineMultiplier);
      }
    });

    return { monthlyMin, monthlyMax, projectMin, projectMax };
  }, [selectedServices, timelineMultiplier]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setError("Please select at least one service to generate your quote.");
      return;
    }
    if (!contact.name.trim() || !contact.email.trim() || !contact.email.includes("@")) {
      setError("Please provide your full name and a valid work email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="glass-card-strong rounded-3xl p-8 sm:p-12 text-center space-y-5 animate-fade-in">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF552E] text-[#171719] shadow-lg">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-extrabold text-[#F2EADD]">
              Your Custom Quote Request Is In!
            </h2>
            <p className="text-base text-[#C8BCA8] leading-relaxed">
              Thanks, <strong className="text-[#F2EADD]">{contact.name}</strong>! We&apos;ve
              prepared your inquiry for{" "}
              <strong className="text-[#FF7856]">
                {selectedServices.length} selected service
                {selectedServices.length > 1 ? "s" : ""}
              </strong>{" "}
              and will email a tailored PDF proposal to{" "}
              <strong className="text-[#F2EADD]">{contact.email}</strong> within 24 hours.
            </p>

            <div className="rounded-2xl bg-[#F2EADD] text-[#171719] p-5 text-left space-y-2 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#E6441F]">
                Request Summary
              </p>
              {estimate.projectMin > 0 && (
                <p>
                  Estimated Project Build:{" "}
                  <strong>
                    ${estimate.projectMin.toLocaleString()} – ${estimate.projectMax.toLocaleString()}
                  </strong>
                </p>
              )}
              {estimate.monthlyMin > 0 && (
                <p>
                  Estimated Monthly Retainer:{" "}
                  <strong>
                    ${estimate.monthlyMin.toLocaleString()} – ${estimate.monthlyMax.toLocaleString()}/mo
                  </strong>
                </p>
              )}
              <p className="text-[#4D473F] text-xs pt-1">
                Team Size: {companySize} · Target Timeline:{" "}
                {TIMELINES.find((t) => t.id === timelineId)?.label}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="glass-pill rounded-full px-6 py-3 text-sm font-bold text-[#F2EADD] hover:bg-[#F2EADD]/10 cursor-pointer"
              >
                Edit Scope
              </button>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF552E] px-6 py-3 text-sm font-bold text-[#171719] hover:bg-[#FF7856] transition-colors"
              >
                Back to Home
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Builder Steps */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 1: Select Services */}
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF552E] text-xs font-extrabold text-[#171719]">
                  1
                </span>
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#F2EADD]">
                    Select the Services You Need
                  </h2>
                  <p className="text-xs text-[#9F9585]">
                    Choose one or combine multiple services for bundled savings.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SERVICES.map((service) => {
                  const selected = selectedServices.includes(service.id);
                  const meta = SERVICE_ESTIMATES[service.id];
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer ${
                        selected
                          ? "border-[#FF552E] bg-[#FF552E]/12 ring-2 ring-[#FF552E]/25"
                          : "border-[#F2EADD]/12 bg-[#F2EADD]/[0.03] hover:border-[#F2EADD]/28"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            selected
                              ? "bg-[#FF552E] text-[#171719]"
                              : "bg-[#F2EADD]/10 text-[#F2EADD]"
                          }`}
                        >
                          <ServiceIcon name={service.icon} className="h-5 w-5" />
                        </div>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#FF552E] bg-[#FF552E] text-[#171719]"
                              : "border-[#F2EADD]/25 bg-transparent"
                          }`}
                        >
                          {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-[#F2EADD]">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#FF7856]">
                        Est. ${meta.min.toLocaleString()}+{" "}
                        {meta.unit === "monthly" ? "/ mo" : "project"} · {meta.weeks}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Timeline & Size */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF552E] text-xs font-extrabold text-[#171719]">
                  2
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#F2EADD]">
                  Timeline &amp; Company Size
                </h2>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-2.5">
                  Desired Timeline
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TIMELINES.map((t) => {
                    const active = timelineId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTimelineId(t.id)}
                        className={`flex items-center justify-center gap-2 rounded-full border px-4 py-3 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          active
                            ? "border-[#F2EADD] bg-[#F2EADD] text-[#171719]"
                            : "border-[#F2EADD]/14 bg-[#F2EADD]/[0.04] text-[#C8BCA8] hover:border-[#F2EADD]/30 hover:text-[#F2EADD]"
                        }`}
                      >
                        <Calendar className="h-4 w-4 text-[#FF552E]" />
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-2.5">
                  Company Size
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {COMPANY_SIZES.map((size) => {
                    const active = companySize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setCompanySize(size)}
                        className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                          active
                            ? "border-[#FF552E] bg-[#FF552E] text-[#171719]"
                            : "border-[#F2EADD]/14 bg-[#F2EADD]/[0.04] text-[#C8BCA8] hover:border-[#FF552E]/40"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 3: Your Details */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF552E] text-xs font-extrabold text-[#171719]">
                  3
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#F2EADD]">
                  Where Should We Send Your Proposal?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    placeholder="Jordan Taylor"
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    placeholder="jordan@company.com"
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    placeholder="+1 (555) 987-6543"
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
                    Company / Website URL
                  </label>
                  <input
                    type="text"
                    value={contact.company}
                    onChange={(e) => setContact({ ...contact, company: e.target.value })}
                    placeholder="https://yourcompany.com"
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
                  Project Goals &amp; Notes
                </label>
                <textarea
                  rows={4}
                  value={contact.goals}
                  onChange={(e) => setContact({ ...contact, goals: e.target.value })}
                  placeholder="Share target launch date, integrations needed, monthly ad budget, or any must-have features..."
                  className="glass-input w-full rounded-xl px-4 py-3 text-sm resize-y"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-sm font-medium text-rose-200">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Sticky Glass Estimate Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="glass-card-strong rounded-3xl p-6 sm:p-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF552E]/15 border border-[#FF552E]/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FF7856]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Live Estimate
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-[#F2EADD]">Proposal Summary</h3>
                <p className="mt-1 text-xs text-[#C8BCA8]">
                  Indicative budget range based on your selected scope.
                </p>
              </div>

              <div className="space-y-2 border-y border-[#F2EADD]/10 py-4">
                {selectedServices.length === 0 ? (
                  <p className="text-sm text-[#9F9585] italic">
                    Select at least one service to calculate an estimate.
                  </p>
                ) : (
                  selectedServices.map((id) => {
                    const srv = SERVICES.find((s) => s.id === id);
                    const meta = SERVICE_ESTIMATES[id];
                    if (!srv || !meta) return null;
                    return (
                      <div key={id} className="flex items-center justify-between gap-2 text-sm">
                        <span className="text-[#E5DAC8] truncate">{srv.shortTitle}</span>
                        <span className="text-xs font-semibold text-[#FF7856] whitespace-nowrap">
                          {meta.unit === "monthly" ? "Monthly" : "Build"}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="space-y-3">
                {estimate.projectMin > 0 && (
                  <div className="rounded-2xl bg-[#F2EADD]/[0.06] border border-[#F2EADD]/12 p-4">
                    <p className="text-[11px] uppercase tracking-wider text-[#C8BCA8] font-semibold">
                      Estimated One-Time Build
                    </p>
                    <p className="text-2xl font-extrabold text-[#F2EADD] mt-0.5">
                      ${estimate.projectMin.toLocaleString()} – ${estimate.projectMax.toLocaleString()}
                    </p>
                  </div>
                )}

                {estimate.monthlyMin > 0 && (
                  <div className="rounded-2xl bg-[#FF552E]/15 border border-[#FF552E]/35 p-4">
                    <p className="text-[11px] uppercase tracking-wider text-[#FF7856] font-semibold">
                      Estimated Monthly Retainer
                    </p>
                    <p className="text-2xl font-extrabold text-[#F2EADD] mt-0.5">
                      ${estimate.monthlyMin.toLocaleString()} – ${estimate.monthlyMax.toLocaleString()}
                      <span className="text-sm font-medium text-[#C8BCA8]"> /mo</span>
                    </p>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FF552E] px-6 py-4 text-sm font-extrabold text-[#171719] shadow-[0_12px_32px_rgba(255,85,46,0.35)] transition-all hover:bg-[#FF7856] hover:-translate-y-0.5 cursor-pointer"
              >
                Request Official Quote
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="flex items-start gap-2.5 text-xs text-[#C8BCA8] pt-1">
                <ShieldCheck className="h-4 w-4 text-[#FF552E] shrink-0 mt-0.5" />
                <span>
                  100% free, no-obligation proposal with NDA protection available upon request.
                </span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
