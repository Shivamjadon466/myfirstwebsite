import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "teal" | "navy" | "slate" | "glass";
  className?: string;
}

export function Badge({ children, variant = "teal", className = "" }: BadgeProps) {
  const styles = {
    teal: "bg-[#FF552E]/15 text-[#FF7856] border border-[#FF552E]/35 backdrop-blur-md",
    navy: "bg-[#171719]/80 text-[#F2EADD] border border-[#F2EADD]/20 backdrop-blur-md",
    slate: "bg-[#F2EADD]/10 text-[#E5DAC8] border border-[#F2EADD]/15 backdrop-blur-md",
    glass: "bg-[#171719]/65 text-[#F2EADD] border border-[#F2EADD]/20 backdrop-blur-md",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
