"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus, PlusCircle } from "lucide-react";
import {
  ADDON_SERVICES,
  COMPARISON_ROWS,
  PRICING_PLANS,
  PRICING_TRACKS,
  type PricingTrack,
} from "@/data/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PricingClient() {
  const [track, setTrack] = useState<PricingTrack>("Marketing & Growth");
  const [annual, setAnnual] = useState(true);

  const visiblePlans = PRICING_PLANS.filter((p) => p.track === track);

  return (
    <>
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12">
            <div className="glass-pill inline-flex rounded-full p-1.5">
              {PRICING_TRACKS.map((item) => {
                const active = track === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTrack(item)}
                    className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[#FF552E] text-[#171719] shadow-sm"
                        : "text-[#C8BCA8] hover:text-[#F2EADD]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="glass-pill inline-flex items-center gap-3 rounded-full px-4 py-2.5">
              <span
                className={`text-sm font-semibold ${
                  !annual ? "text-[#F2EADD]" : "text-[#9F9585]"
                }`}
              >
                {track === "Marketing & Growth" ? "Monthly" : "Standard"}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={annual}
                aria-label="Toggle annual or bundled discount pricing"
                onClick={() => setAnnual((v) => !v)}
                className={`relative inline-flex h-6.5 w-12 items-center rounded-full transition-colors cursor-pointer ${
                  annual ? "bg-[#FF552E]" : "bg-[#F2EADD]/20"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-[#171719] shadow transition-transform ${
                    annual ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <span
                className={`text-sm font-semibold flex items-center gap-1.5 ${
                  annual ? "text-[#F2EADD]" : "text-[#9F9585]"
                }`}
              >
                {track === "Marketing & Growth" ? "Annual" : "Bundled"}
                <span className="rounded-full bg-[#FF552E]/20 border border-[#FF552E]/35 px-2 py-0.5 text-[11px] font-bold text-[#FF7856]">
                  Save ~15%
                </span>
              </span>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {visiblePlans.map((plan) => {
              const price = annual ? plan.annualPrice : plan.monthlyPrice;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                    plan.popular
                      ? "bg-[#F2EADD] text-[#171719] border-2 border-[#FF552E] shadow-[0_25px_65px_rgba(255,85,46,0.2)]"
                      : "glass-card text-[#F2EADD] hover:border-[#FF552E]/45"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#FF552E] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#171719] shadow-md">
                      Most Popular
                    </span>
                  )}

                  <div className="mb-6">
                    <h3 className="text-xl font-extrabold">{plan.name}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        plan.popular ? "text-[#4D473F]" : "text-[#C8BCA8]"
                      }`}
                    >
                      {plan.tagline}
                    </p>
                  </div>

                  <div
                    className={`mb-7 pb-6 border-b ${
                      plan.popular ? "border-[#171719]/12" : "border-[#F2EADD]/10"
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                        ${price.toLocaleString()}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          plan.popular ? "text-[#4D473F]" : "text-[#9F9585]"
                        }`}
                      >
                        {plan.isOneTime ? "starting project" : "/ month"}
                      </span>
                    </div>
                    {annual && (
                      <p
                        className={`mt-1.5 text-xs font-bold ${
                          plan.popular ? "text-[#E6441F]" : "text-[#FF7856]"
                        }`}
                      >
                        Was ${plan.monthlyPrice.toLocaleString()} — savings applied
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            plan.popular
                              ? "bg-[#FF552E] text-[#171719]"
                              : "bg-[#FF552E]/15 text-[#FF552E]"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span className={plan.popular ? "text-[#171719]" : "text-[#E5DAC8]"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/quote"
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all ${
                      plan.popular
                        ? "bg-[#171719] text-[#F2EADD] hover:bg-[#FF552E] hover:text-[#171719]"
                        : "bg-[#FF552E] text-[#171719] hover:bg-[#FF7856]"
                    }`}
                  >
                    {plan.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Add-ons */}
          <div className="mt-16">
            <h3 className="text-xl font-extrabold text-[#F2EADD] text-center mb-6">
              Optional Add-On Accelerators
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ADDON_SERVICES.map((addon) => (
                <div
                  key={addon.name}
                  className="glass-card rounded-2xl p-5 transition-colors hover:border-[#FF552E]/45"
                >
                  <PlusCircle className="h-5 w-5 text-[#FF552E] mb-3" />
                  <h4 className="text-sm font-bold text-[#F2EADD] leading-snug">
                    {addon.name}
                  </h4>
                  <p className="mt-2 text-lg font-extrabold text-[#FF7856]">{addon.price}</p>
                  <p className="text-xs text-[#9F9585] mt-0.5">{addon.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section className="py-20 bg-charcoal-subtle border-t border-[#F2EADD]/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Side-by-Side Comparison"
            title="Compare Marketing &amp; Growth Retainers"
            description="Every tier includes full ownership of your ad accounts, analytics properties, and creative assets."
          />

          <div className="glass-card-strong overflow-x-auto rounded-3xl">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#F2EADD]/12 text-[#F2EADD] text-sm">
                  <th className="py-4 px-5 font-bold">Included Capability</th>
                  <th className="py-4 px-5 text-center font-bold">Launchpad</th>
                  <th className="py-4 px-5 text-center font-bold text-[#FF7856]">
                    Growth Accelerator
                  </th>
                  <th className="py-4 px-5 text-center font-bold">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EADD]/8 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-[#F2EADD]/[0.03] transition-colors"
                  >
                    <td className="py-3.5 px-5 font-semibold text-[#F2EADD]">
                      {row.feature}
                    </td>
                    {[row.starter, row.growth, row.enterprise].map((val, colIdx) => (
                      <td key={colIdx} className="py-3.5 px-5 text-center">
                        {typeof val === "boolean" ? (
                          val ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FF552E]/15 text-[#FF552E]">
                              <Check className="h-3.5 w-3.5 stroke-[3]" />
                            </span>
                          ) : (
                            <Minus className="h-4 w-4 text-[#F2EADD]/25 mx-auto" />
                          )
                        ) : (
                          <span className="font-semibold text-[#E5DAC8]">{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
