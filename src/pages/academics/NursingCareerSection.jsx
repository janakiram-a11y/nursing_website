// src/sections/academics/NursingCareerSection.jsx
import React from "react";
import { T } from "@/theme";

import PageSection from "@/features/common/layout/PageContainer";

const nursingcareer = "/assets/academics/nursingcareer.png";
const IconExcellence = "/assets/icons/IconExcellence.svg";
const IconActiveStudents = "/assets/icons/IconActiveStudents.svg";
const IconPlacementSuccess = "/assets/icons/IconPlacementSuccess.svg";
const IconApprovedPrograms = "/assets/icons/IconApprovedPrograms.svg";

export default function NursingCareerSection({ theme, stats, title }) {
  const secondaryColor = theme?.secondary || "#223F7F"; // Default Blue

  const defaultStats = [
    {
      icon: IconExcellence,
      value: "30+",
      label: "Years of Excellence"
    },
    {
      icon: IconActiveStudents,
      value: "377+",
      label: "Active Students"
    },
    {
      icon: IconPlacementSuccess,
      value: "95%",
      label: "Placement Success"
    },
    {
      icon: IconApprovedPrograms,
      value: "NMC",
      label: "Approved Programs"
    }
  ];

  const displayStats = stats || defaultStats;

  return (
    <PageSection bg={T.bg.sectionCard} sectionClassName="py-[60px] md:py-[80px]">
      {/* SECTION TITLE */}
      <h2
        className={`
          ${T.font.family}
          ${T.font.weight.bold}
          text-[2rem] leading-[2.5rem]
          sm:text-[2.375rem] sm:leading-[2.75rem]
          md:text-[2.625rem] md:leading-[2.875rem]
          mb-[40px]
        `}
        style={{ color: secondaryColor }}
      >
        {title || "Shape Your Career in Medicine"}
      </h2>

      {/* MAIN LAYOUT */}
      <div className="w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-5">

        {/* LEFT IMAGE */}
        <div
          className="
            w-full lg:flex-1
            h-[367px]
            rounded-[8px]
            overflow-hidden
          "
        >
          <img
            src={nursingcareer}
            alt="Nursing Career"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT GRID */}
        <div
          className="
            w-full lg:flex-1
            grid
            grid-cols-1 sm:grid-cols-2
            gap-5
          "
        >
          {displayStats.map((stat, index) => (
            <div
              key={index}
              className="bg-white flex flex-col items-center justify-start border border-transparent transition-shadow w-full h-[171.7px] rounded-[9.9px] pt-[23.7px] pr-[23.6px] pb-[41.1px] pl-[23.7px]"
            >
              <img src={stat.icon} className="w-[32px] h-[32px] mb-[15px]" alt="" style={theme?.iconFilter ? { filter: theme.iconFilter } : {}} />
              <span
                className="font-bold font-montserrat text-center"
                style={{
                  fontSize: "29.6px",
                  lineHeight: "1.2",
                  color: secondaryColor,
                }}
              >
                {stat.value}
              </span>
              <span
                className="mt-[5px] text-center font-montserrat font-medium"
                style={{ fontSize: "14px", color: "#555555" }}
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
