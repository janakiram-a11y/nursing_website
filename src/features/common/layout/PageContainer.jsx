// src/features/common/layout/PageSection.jsx
import React from "react";

const LIGHT_BG_PATTERNS = [
  "white", "FFF", "fff", "ffffff", "EEF2F7", "eef2f7", "F9FAFB", "f9fafb",
  "F3F4F6", "f3f4f6", "F7F9FC", "f7f9fc", "D8DFEF", "e3e8f0"
];
const isLightBg = (bg = "", bgColor = "") => {
  const combined = `${bg} ${bgColor}`.toLowerCase();
  return LIGHT_BG_PATTERNS.some(p => combined.includes(p.toLowerCase()));
};

export default function PageSection({
  id,
  children,
  className = "",
  bg = "bg-white",
  bgColor,
  sectionClassName = "",
  paddingClass = "",   // ⭐ No default padding
}) {
  const sectionBgIsLight = isLightBg(bg, bgColor);
  return (
    <section
      id={id}
      className={`w-full ${bg} ${sectionClassName} asram-font ${sectionBgIsLight ? "theme-aware-section" : ""}`}
      style={bgColor ? { backgroundColor: bgColor } : undefined}
    >
      <div
        className={`
          w-full
           max-w-[1440px]
          mx-auto
          px-5     
          sm:px-6
          md:px-10
          lg:px-[120px]

          ${paddingClass}   /* ⭐ Only added if passed by component */
          ${className}
        `}
      >
        {children}
      </div>
    </section>
  );
}
