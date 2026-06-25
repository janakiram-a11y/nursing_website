import React from "react";

// ICONS
import { T } from "@/theme";
import InfoCard from "@/features/common/cards/InfoCard";
import PageSection from "@/features/common/layout/PageContainer";
import WhyChooseSection from "./WhyChooseNursing";

const IconHospitalIntegration = "/assets/icons/IconHospitalIntegration.svg";
const IconRobustInfra = "/assets/icons/IconRobustInfra.svg";
const IconRecognizedAffiliations = "/assets/icons/IconRecognizedAffiliations.svg";
const IconClearPathways = "/assets/icons/IconClearPathways.svg";
const IconStudentCentered = "/assets/icons/IconStudentCentered.svg";
const IconOrientation = "/assets/icons/IconOrientation.svg";

export default function KeyStrengthsSection({
  heading = "Key Strengths",
  data,
  iconConfig = {},
  cardConfig = {},
  whyChooseConfig = {},
  bgColor = "bg-[#EEF2F7]",
  paddingClass = "py-[80px]",
  showWhyChoose = true
}) {
  const defaultStrengths = [
    {
      icon: (
        <img src={IconHospitalIntegration} className="w-[28px] h-[28px]" alt="" />
      ),
      title: "Hospital Integration",
      description:
        "Comprehensive multispecialty hospital providing real-time clinical exposure and practical training",
    },
    {
      icon: (
        <img src={IconRobustInfra} className="w-[28px] h-[28px]" alt="" />
      ),
      title: "Robust Infrastructure",
      description:
        "State-of-the-art labs, simulation centers, library, hostels, and sports facilities",
    },
    {
      icon: (
        <img src={IconRecognizedAffiliations} className="w-[28px] h-[28px]" alt="" />
      ), title: "Recognized Affiliations",
      description:
        "INC approval and NTRUHS affiliation lending credibility and national recognition",
    },
    {
      icon: (
        <img src={IconClearPathways} className="w-[28px] h-[28px]" alt="" />
      ), title: "Clear Pathways",
      description:
        "Structured progression from undergraduate to postgraduate levels within the institution",
    },
    {
      icon: (
        <img src={IconStudentCentered} className="w-[28px] h-[28px]" alt="" />
      ), title: "Student-Centered Environment",
      description:
        "Strong mentoring, favorable faculty ratio, and personalized attention for holistic growth",
    },
    {
      icon: (
        <img src={IconOrientation} className="w-[28px] h-[28px]" alt="" />
      ), title: "Practical Orientation",
      description:
        "Emphasis on hands-on training, simulation, and clinical rotations over theoretical learning alone",
    },
  ];

  const strengths = data || defaultStrengths;

  return (
    <PageSection bg={bgColor} paddingClass={paddingClass}>
      <div className="flex flex-col gap-[50px]">
        {/* TITLE */}
        <h2
          className={`
            ${T.font.family}
            ${T.font.weight.bold}
            text-[1.75rem] md:text-[2rem] lg:text-[2.25rem]
            leading-[2.25rem] md:leading-[2.75rem] lg:leading-[3rem]
          `}
          style={{ color: T.color.text.secondary }}
        >
          {heading}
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
          "
        >
          {strengths.map((item, index) => (
            <InfoCard
              key={index}
              variant="keystrength"
              icon={item.icon}
              title={item.title}
              description={item.description}
              iconBg={iconConfig.bg}
              iconContainerClassName={iconConfig.className}
              cardBg={cardConfig.bg}
              cardBorder={cardConfig.border}
              borderColor={cardConfig.borderColor}
            />
          ))}
        </div>

      </div>


      {
        showWhyChoose && (
          <WhyChooseSection
            title={whyChooseConfig?.title}
            columns={whyChooseConfig?.columns}
            CheckIcon={whyChooseConfig?.CheckIcon}
          />
        )
      }
    </PageSection >
  );
}
