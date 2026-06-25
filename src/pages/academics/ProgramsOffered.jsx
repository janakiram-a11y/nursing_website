// src/sections/academics/ProgramsOffered.jsx
import React from "react";
import { Link } from "react-router-dom";
import { T } from "@/theme";

import PageSection from "@/features/common/layout/PageContainer";
import IconTimePeriod from "@/assets/icons/IconTimePeriod";
import IconCheckMark from "@/assets/icons/IconCheckMark";
import { nursingPrograms } from "@/data/nursingPrograms";

const ArrowRight = "/assets/academics/rightbluearrow.svg";
const seatsicon = "/assets/academics/seatsicon.svg";
const IconFullArrow = "/assets/icons/IconFullArrow.svg";

const defaultPrograms = nursingPrograms.map((program) => ({
  ...program,
  path: `/nursing-academics/${program.slug}`,
}));

export default function ProgramsOffered({ theme, programs }) {
  const primaryColor = theme?.primary || T.color.primary; // Default Teal
  const secondaryColor = theme?.secondary || T.color.secondary; // Default Blue
  const primaryTransparent = theme?.primaryTransparent || "#008C8C33"; // Default Teal Transparent
  const textMuted = theme?.textMuted || T.color.text.muted;

  const displayPrograms = programs || defaultPrograms;

  return (
    <PageSection bg={T.bg.white} paddingClass="py-[80px]">
      {/* TITLE */}
      <h2
        className={`
          ${T.font.family}
          ${T.font.weight.bold}
          text-[2.625rem]
          leading-[2.625rem]
          mb-[40px]
        `}
        style={{ color: secondaryColor }}
      >
        Programs Offered
      </h2>

      {/* PROGRAMS GRID */}
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-[20px]
          w-full
        "
      >
        {displayPrograms.map((program, idx) => {
          const rowKey = program.id || program.path || `${program.title}-${idx}`;
          const learnMorePath = program.path || null;
          const learnMoreTo =
            learnMorePath && program.id
              ? { pathname: learnMorePath, search: `?id=${encodeURIComponent(program.id)}` }
              : learnMorePath;
          const learnMoreClass = `
                  mt-[24px]
                  flex items-center gap-[6px]
                  ${T.font.family}
                  ${T.font.weight.medium}
                  text-[1.125rem]
                  group
                  ${learnMorePath ? "cursor-pointer" : "opacity-50 cursor-default"}
                `;

          return (
          <div
            key={rowKey}
            className={`
              content-card
              w-full
              h-full
              ${T.radius.lg}
              overflow-hidden
              ${T.bg.white}
              flex flex-col
              border border-[#1A18181A]
            `}
          >
            {/* TOP SECTION */}
            <div
              className="
                min-h-[206px]
                h-auto
                p-[24px]
                flex flex-col
              "
              style={{ backgroundColor: primaryTransparent }}
            >
              {/* TAG */}
              <span
                className={`
                  inline-flex items-center justify-center
                  w-[130px] h-[28px]
                  ${T.radius.sm}
                  ${T.font.family}
                  ${T.font.weight.regular}
                  text-[0.875rem]
                `}
                style={{
                  backgroundColor: "rgba(25, 25, 25, 0.10)",
                  color: T.color.dark,
                }}
              >
                {program.tag}
              </span>

              {/* TITLE */}
              <div className="mt-[10px] min-h-[64px] h-auto overflow-hidden flex-1 mb-2">
                <h3
                  className={`
                    ${T.font.family}
                    ${T.font.weight.semibold}
                    text-[1.5rem]
                    leading-[2rem]
                  `}
                  style={{ color: secondaryColor }}
                >
                  {program.title}
                </h3>
              </div>

              {/* YEARS + SEATS */}
              <div
                className="mt-auto flex gap-[18px] items-center text-[0.875rem]"
                style={{ color: T.color.text.muted }}
              >
                <div className="flex items-center gap-[6px] leading-none">
                  <IconTimePeriod
                    size={16}
                    className="flex-shrink-0 align-middle"
                  />
                  <span
                    className={`${T.font.family} flex items-center`}
                    style={{
                      color: "#191919BF",
                      lineHeight: "16px", // match icon size
                    }}
                  >
                    {program.years}
                  </span>
                </div>


                {/* <div className="flex items-center gap-[6px]">
                  <img loading="lazy" decoding="async" src={seatsicon} className="w-[16px] h-[16px]" />
                  <span
                    className={`${T.font.family}`}
                    style={{ color: T.color.dark + "BF" }}
                  >
                    {program.seats}
                  </span>
                </div> */}
              </div>
            </div>

            {/* BOTTOM SECTION */}
            <div
              className={`
                flex-1
                h-full
                ${T.bg.sectionCard}
                p-[30px]
                flex flex-col
              `}
            >
              {/* DESCRIPTION */}
              <div className="mb-4 flex-1">
                <p
                  className={`
                    ${T.font.family}
                    font-regular
                    text-[1.125rem]
                    text-[#6B7280]
                    leading-[1.625rem]
                    w-full
                    text-left
                  `}
                  style={{ color: textMuted }}
                >
                  {program.description}
                </p>
              </div>

              {/* HIGHLIGHTS */}
              <div className="mt-auto flex flex-col gap-[16px]">
                <h4
                  className={`
                    ${T.font.family}
                    ${T.font.weight.semibold}
                    text-[1.125rem]
                  `}
                  style={{ color: secondaryColor }}
                >
                  Program Highlights
                </h4>

                <ul className="flex flex-col gap-[10px]">
                  {(program.highlights || []).map((item, i) => (
                    <li
                      key={i}
                      className="
      flex items-start gap-[10px]
      text-[0.8125rem]
      text-left
    "
                      style={{ color: "#191919BF" }}
                    >
                      <IconCheckMark size={11} className="shrink-0 mt-[2px]" color={primaryColor} />
                      <span className={`${T.font.family} leading-[1.125rem]`}>
                        {item}
                      </span>
                    </li>
                  ))}

                </ul>
              </div>

              {/* BUTTON */}
              {learnMorePath ? (
                <Link to={learnMoreTo} className={learnMoreClass} style={{ color: secondaryColor }}>
                  <div className="relative">
                    Learn More
                    <div
                      className="absolute -bottom-1 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                      style={{ backgroundColor: primaryColor }}
                    />
                  </div>
                  <img
                    src={IconFullArrow}
                    className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] transition-transform duration-300 group-hover:translate-x-1"
                    alt=""
                  />
                </Link>
              ) : (
                <span className={learnMoreClass} style={{ color: secondaryColor }} aria-disabled="true">
                  <div className="relative">
                    Learn More
                    <div
                      className="absolute -bottom-1 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                      style={{ backgroundColor: primaryColor }}
                    />
                  </div>
                  <img
                    src={IconFullArrow}
                    className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] transition-transform duration-300 group-hover:translate-x-1"
                    alt=""
                  />
                </span>
              )}
            </div>
          </div>
          );
        })}
      </div>
    </PageSection>
  );
}
