import React, { useEffect, useRef, useState } from "react";
import { T } from "@/theme";

import PageSection from "@/features/common/layout/PageContainer";

import Button from "@/components/ui/button";

const IconFullArrow = "/assets/icons/IconFullArrow.svg";
const IconLocationWhite = "/assets/icons/IconLocationWhite.svg";
const IconPhoneWhite = "/assets/icons/IconPhoneWhite.svg";
const IconEmailWhite = "/assets/icons/IconEmailWhite.svg";



/* ICONS REMOVED - NOW USING PUBLIC SVG PATHS */



export default function JoinOurNursingCommunity({ theme, title = "Join Our Nursing Community", titleClassName = "", stats }) {
  const primaryColor = theme?.primary || T.color.primary;
  const secondaryColor = theme?.secondary || T.color.secondary;
  const ctaButtonBg = theme?.ctaButtonBg || primaryColor;

  const defaultStats = [
    { count: "2005", label: "Established" },
    { count: "335", label: "Total Annual Intake" },
    { count: "1300", label: "Bed Teaching Hospital" },
    { count: "INC", label: "Approved" }
  ];

  const displayStats = stats || defaultStats;

  return (
    <PageSection
      bg={T.bg.white}
      paddingClass="py-[80px]"
      className="flex flex-col gap-[40px]"
    >
      {/* ---------------- HEADING ---------------- */}
      <h2
        className={`
          ${T.font.family}
          ${T.font.weight.bold}
          text-[2.625rem]
          leading-[3.25rem]
          text-center w-full
          ${titleClassName}
        `}
        style={{ color: secondaryColor }}
      >
        {title}
      </h2>

      {/* ---------------- BUTTONS ---------------- */}
      <div className="flex flex-wrap justify-center gap-[16px]">
        <Button
          customPadding="px-[39px] py-[18px]"
          bg={ctaButtonBg}
          color="white"
          rounded="9.87px"
          textSize="text-[0.9869rem]"
          leading="leading-[1.48rem]"
          height="60px"
          icon={<img
            src={IconFullArrow}
            className="w-[19px] h-[19px]"
            style={{ filter: "brightness(0) invert(1)" }}
            alt=""
          />}
        >
          Start Your Application
        </Button>

        <Button
          customPadding="px-[39.47px] py-[15.79px]"
          bg="#EEF2F7"
          color={secondaryColor}
          rounded="9.87px"
          // borderColor={T.color.extra.dark10}
          // borderWidth="2px"
          textSize="text-[0.9869rem]"
          leading="leading-[1.48rem]"
          height="59.21px"
        >
          Visit Website
        </Button>
      </div>

      {/* ---------------- CONTACT CARDS ---------------- */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-[20px]
          place-items-center
        "
      >
        <ContactCard
          icon={<img src={IconLocationWhite} className="w-[24px] h-[24px]" alt="" />}
          title="Visit Campus"
          subtitle1="ASRAM Campus"
          subtitle2="Eluru, Andhra Pradesh"
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />

        <ContactCard
          icon={<img src={IconPhoneWhite} className="w-[24px] h-[24px]" alt="" />}
          title="Call Us"
          subtitle1="Admissions Office"
          subtitle2="Contact via asram.edu.in"
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />

        <ContactCard
          icon={<img src={IconEmailWhite} className="w-[24px] h-[24px]" alt="" />}
          title="Email Us"
          subtitle1="For admission inquiries"
          subtitle2="See official website"
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
        />

      </div>

      {/* LINE DIVIDER */}
      {/* <div className="w-full" style={{ border: "1px solid #19191933" }} /> */}

      {/* ---------------- STATISTICS (EXACT SPACING) ---------------- */}
      {/* <div
        className="
          grid
          grid-cols-4
          text-center
          gap-[20px]
          place-items-center
        "
      >
        {displayStats.map((item, index) => (
          <StatBlock key={index} count={item.count} label={item.label} color={secondaryColor} />
        ))}
      </div> */}
    </PageSection>
  );
}

/* =========================================================
   CONTACT CARD EXACT FIGMA STYLE
========================================================= */
function ContactCard({ icon, title, subtitle1, subtitle2, primaryColor = T.color.primary, secondaryColor = T.color.secondary }) {
  return (
    <div
      className="
        flex flex-col
        items-center justify-center
        text-center
        rounded-[8px]
        p-[24px]
        gap-[12px]
        w-full
        min-h-[196px]
      "
      style={{
        backgroundColor: "#F7F9FC",
        border: "0.99px solid rgba(7, 7, 7, 0.2)"
      }}
    >
      <div
        className="
          w-[56px] h-[56px]
          rounded-full
          flex items-center justify-center
          shrink-0
        "
        style={{ backgroundColor: primaryColor }}
      >
        {icon}      </div>

      <h3
        className={`
          ${T.font.family}
          ${T.font.weight.semibold}
          text-[1.2337rem]
          leading-[1.8506rem]
        `}
        style={{ color: secondaryColor }}
      >
        {title}
      </h3>

      <div className="flex flex-col gap-[2px]">
        <p
          className="text-[0.875rem] leading-[1.25rem]"
          style={{ color: "#191919BF" }}
        >
          {subtitle1}
        </p>
        <p
          className="text-[0.875rem] leading-[1.25rem]"
          style={{ color: "#191919BF" }}
        >
          {subtitle2}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   STAT BLOCK — EXACT FIGMA POSITIONING
========================================================= */
/* =========================================================
   STAT BLOCK — FIGMA LAYOUT + ORIGINAL ANIMATION RESTORED
========================================================= */
function StatBlock({ count, label, color = T.color.secondary }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span
        className={`
          ${T.font.family}
          ${T.font.weight.bold}
          text-[2.2206rem]
          leading-[2.4669rem]
          mb-[10px]
        `}
        style={{ color: color }}
      >
        {count}
      </span>

      <span
        className={`
          ${T.font.family}
          text-[0.9869rem]
          leading-[1.48rem]
          font-regular
        `}
        style={{ color: "#191919BF" }}
      >
        {label}
      </span>
    </div>
  );
}

