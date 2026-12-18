import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "dark",
}: SectionHeadingProps) {
  const isLightSurface = theme === "light";
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : "text-left"} mb-12 lg:mb-14`}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] mb-4 backdrop-blur-md ${
          isLightSurface
            ? "bg-[#FF552E]/12 text-[#C43616] border border-[#FF552E]/25"
            : "bg-[#FF552E]/12 text-[#FF7856] border border-[#FF552E]/30"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF552E]" />
        {eyebrow}
      </span>
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] ${
          isLightSurface ? "text-[#171719]" : "text-[#F2EADD]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isLightSurface ? "text-[#4D473F]" : "text-[#C8BCA8]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
