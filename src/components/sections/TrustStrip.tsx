import React from "react";
import { PARTNER_LOGOS } from "@/data/site";

export function TrustStrip() {
  return (
    <section className="border-y border-[#F2EADD]/10 bg-[#121214]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F9585] mb-6">
          Trusted by fast-growing startups &amp; enterprise teams worldwide
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 items-center">
          {PARTNER_LOGOS.map((brand) => (
            <div
              key={brand}
              className="glass-pill flex items-center justify-center rounded-xl px-4 py-3 text-xs sm:text-sm font-bold tracking-tight text-[#F2EADD]/75 transition-all duration-200 hover:border-[#FF552E]/45 hover:text-[#F2EADD]"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF552E] mr-2" />
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
