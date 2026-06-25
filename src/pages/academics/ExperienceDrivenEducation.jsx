// src/sections/academics/ExperienceDrivenEducation.jsx
import React, { useEffect, useRef, useState } from "react";
import { T } from "@/theme";

import PageSection from "@/features/common/layout/PageContainer";

const defaultContent = {
  title: "Experience-Driven Education",
  paragraph:
    "At ASRAM, we believe in learning by doing. Our students don't just read about nursing—they practice in real clinical settings, work with actual patients, and develop skills that translate immediately to professional practice.",
  bullets: [
    "20+ years of educational excellence in nursing",
    "Graduates serving in top hospitals across India",
    "Strong alumni network and mentorship programs",
  ],
  stats: [
    { value: "100+", label: "B.Sc Seats" },
    { value: "60+", label: "GNM Seats" },
    { value: "30+", label: "M.Sc Seats" },
    { value: "56+", label: "Faculty Members" },
  ],
};

export default function ExperienceDrivenEducation({ theme, content, paddingClass }) {
  const primaryColor = theme?.primary || T.color.secondary; // Default was secondary for bullets? No, bullets were using secondary.
  const secondaryColor = theme?.secondary || "#223F7F"; // Default Blue

  // Note: Original code used T.color.secondary for bullets and title.
  // In Medical, we probably want bullets to be Red (primary)? 
  // User said "icon colors and wherever colors ... make those changes".
  // Let's assume bullets should match the primary theme color (Red).

  const displayContent = content || defaultContent;

  return (
    <PageSection
      bg="transparent"
      sectionClassName="flex justify-center asram-content-wrapper"
      paddingClass={paddingClass || "pt-0 pb-[80px]"}
    >


      {/* ⭐ MAIN CARD */}
      <div
        className="
          bg-[#EEF2F7]
          rounded-[16.2px]
          flex flex-col xl:flex-row
          items-center xl:items-start
          justify-between
          w-full
          p-[24px] md:p-[40px]
          gap-[40px]
          min-h-[365px]
        "
      >
        {/* LEFT CONTENT */}
        <div className="flex flex-col w-full xl:flex-1 max-w-[544px]">
          {/* TITLE */}
          <h3
            className={`
              ${T.font.family}
              ${T.font.weight.semibold}
              text-[1.5rem] md:text-[1.85rem]
              leading-[2rem] md:leading-[2.5938rem]
              mb-[16px]
            `}
            style={{ color: secondaryColor }}
          >
            {displayContent.title}
          </h3>

          {/* PARAGRAPH */}
          <p
            className={`
              ${T.font.family}
              text-[0.875rem] md:text-[0.9875rem]
              leading-[1.375rem] md:leading-[1.725rem]
              text-[rgba(25,25,25,0.75)]
              mb-[16px]
            `}
          >
            {displayContent.paragraph}
          </p>

          {/* BULLETS */}
          <ul className="flex flex-col gap-[12px]">
            {displayContent.bullets.map((item, index) => (
              <li
                key={index}
                className={`flex items-center gap-[10px] ${T.font.family} text-[0.8625rem] leading-[1.2313rem] text-[rgba(25,25,25,0.75)]`}
              >
                <span
                  className="w-[6px] h-[6px] rounded-full shrink-0"
                  style={{ backgroundColor: theme?.primary || T.color.secondary }}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT GRID */}
        <div
          className="
            grid 
            grid-cols-1 sm:grid-cols-2 
            gap-5
            w-full
            xl:flex-1
            max-w-[544px]
            my-auto
          "
        >
          {displayContent.stats.map((stat, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-[8px]
                flex flex-col items-center justify-center
                p-[20px]
                gap-[12px]
                w-full xl:flex-1 
                h-auto
              "
            >
              <AnimatedStatValue
                value={stat.value}
                className={`
                  ${T.font.family}
                  ${T.font.weight.bold}
                  text-[1.5rem] md:text-[2rem]
                  leading-[1.2]
                `}
                style={{ color: secondaryColor }}
              />

              <span
                className={`
                  ${T.font.family}
                  text-[0.875rem] md:text-[1.125rem]
                  leading-[1.4]
                  text-[rgba(25,25,25,0.75)]
                  font-normal
                `}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}

/* ------------------------------------------
    ANIMATED STAT VALUE COMPONENT
------------------------------------------- */
function AnimatedStatValue({ value, className, style }) {
  return (
    <span className={className} style={style}>
      {value}
    </span>
  );
}
