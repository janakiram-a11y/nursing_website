// src/sections/academics/WhyChooseNursingSchool.jsx
import React from "react";
import { T } from "@/theme";

import PageSection from "@/features/common/layout/PageContainer";

export const IconHospitalTraining = "/assets/icons/IconHospitalTraining.svg";
export const IconArtFacilities = "/assets/icons/IconArtFacilities.svg";
export const IconMentorship = "/assets/icons/IconMentorship.svg";
export const IconAccredited = "/assets/icons/IconAccredited.svg";
export const IconHolisticDev = "/assets/icons/IconHolisticDev.svg";
export const IconCareerReady = "/assets/icons/IconCareerReady.svg";

const defaultFeatures = [
  {
    icon: IconHospitalTraining,
    title: "Hospital Training",
    desc: "Comprehensive clinical training at ASRAM Medical College Hospital, a 1300-bedded multi and super speciality teaching hospital offering exposure across all major specialties.",
    tag: "1300-Bed Hospital",
  },
  {
    icon: IconArtFacilities,
    title: "State-of-the-Art Facilities",
    desc: "Smart classrooms, advanced nursing laboratories, high-fidelity simulation and skill laboratories, digital library, and e-learning resources on a 100-acre campus.",
    tag: "100-Acre Campus",
  },
  {
    icon: IconMentorship,
    title: "Experienced Faculty",
    desc: "Highly qualified and experienced teaching faculty providing student-centered teaching-learning practices, mentoring, and academic counseling.",
    tag: "Expert Faculty",
  },
  {
    icon: IconAccredited,
    title: "Accredited Excellence",
    desc: "Approved by Indian Nursing Council, Andhra Pradesh Nurses and Midwives Council, Government of Andhra Pradesh, and affiliated to Dr. NTR University of Health Sciences.",
    tag: "INC Approved",
  },
  {
    icon: IconHolisticDev,
    title: "Holistic Development",
    desc: "Sports and recreation facilities, community health outreach, cultural activities, and leadership development programmes for well-rounded professional growth.",
    tag: "Holistic Growth",
  },
  {
    icon: IconCareerReady,
    title: "Career-Ready Graduates",
    desc: "Dedicated Placement & Career Guidance Cell supporting career counseling, interview preparation, campus recruitment, and professional skill development.",
    tag: "Placement Support",
  },
];

export default function WhyChooseNursingSchool({ theme, features, title, paddingClass }) {
  const primaryColor = theme?.primary || T.color.primary;
  const secondaryColor = theme?.secondary || T.color.secondary;
  const tagTextColor = theme?.tagTextColor || primaryColor;

  const displayFeatures = features || defaultFeatures;

  return (
    <PageSection bg={T.bg.white} paddingClass={paddingClass || "pt-[80px] pb-[40px]"}>

      {/* SECTION TITLE */}
      <h2
        className={`
          ${T.font.family}
          ${T.font.weight.bold}
          text-[2.625rem]
          leading-[2.875rem]
          mb-[40px]
        `}
        style={{ color: secondaryColor }}
      >
        {title || "Why Choose ASRAM College of Nursing"}
      </h2>

      {/* GRID */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-[20px]
          w-full
          max-w-[1200px]
          mx-auto
        "
      >
        {displayFeatures.map((item, i) => (
          <div
            key={i}
            className="
              w-full
              h-full
              bg-[#EEF2F7]
              rounded-[8px]
              p-[20px]
              flex
              flex-col
              justify-start
              items-start
              gap-[20px]
              border
              border-transparent
            "
          >
            {/* ICON */}
            <div
              className="
                w-[48px] h-[48px]
                flex items-center justify-center
                rounded-[7.5px]
                bg-white
              "
            >
              <img
                src={item.icon}
                className="w-[21px] h-[21px]"
                alt=""
                style={theme?.iconFilter ? { filter: theme.iconFilter } : {}}
              />

            </div>

            {/* TITLE */}
            <h3
              className={`
                ${T.font.family}
                ${T.font.weight.semibold}
                text-[1.5rem]
                leading-[1.75rem]
              `}
              style={{ color: secondaryColor }}
            >
              {item.title}
            </h3>

            {/* DESCRIPTION */}
            <p
              className={`
                ${T.font.family}
                font.regular
                text-[1.125rem]
                leading-[1.625rem]
              `}
              style={{ color: T.color.text.muted }}
            >
              {item.desc}
            </p>

            {/* TAG */}
            <div className="mt-auto w-full">
              <span
                className={`
                  inline-flex items-center justify-center
                  px-[16px] py-[6px]
                  w-fit min-w-[193px]
                  min-h-[48px] h-auto
                  rounded-[8px]
                  border
                  text-[0.875rem]
                  ${T.font.family}
                  ${T.font.weight.medium}
                `}
                style={{
                  border: "1px solid #07070733",
                  backgroundColor: T.color.background.white,
                  color: tagTextColor,
                }}
              >
                {item.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </PageSection>
  );
}
