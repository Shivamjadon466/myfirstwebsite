import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
}

export function BrandLogo({ showTagline = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill="#FF552E"
        />
        <path
          d="M11 28V12H15.2L24.8 24.4V12H29V28H24.8L15.2 15.6V28H11Z"
          fill="#171719"
        />
        <circle cx="29" cy="12" r="3.2" fill="#F2EADD" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1.12rem] font-extrabold tracking-[0.06em] uppercase text-[#F2EADD]">
          Nexa<span className="text-[#FF552E]">.</span>
        </span>
        {showTagline ? (
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] mt-1 text-[#C8BCA8]">
            Digital Solutions
          </span>
        ) : (
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] mt-0.5 text-[#FF7856]">
            Digital Solutions
          </span>
        )}
      </span>
    </span>
  );
}
