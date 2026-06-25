import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import IconArrowRightWhite from "@/assets/icons/IconArrowRightWhite";

const IconVision = "/assets/icons/IconVision.svg";
const IconMission = "/assets/icons/IconMission.svg";


const ResearchOverview = ({
  iconConfig = { bg: "#008C8C", iconFilter: "brightness(0) invert(1)" },
  buttonConfig = { bg: "#008C8C" },
  accentColor = "#008C8C",
  visionText,
  missionText,
  deanMessage,
  deanName,
  deanTitle
}) => {
  return (
    <PageSection bg={T.bg.white} paddingClass="py-[80px]">
      {/* Section Heading */}
      <h2
        className={`${T.font.family} font-bold text-[2rem] sm:text-[2.25rem] md:text-[2.625rem] mb-10`}
        style={{ color: T.color.text.secondary }}
      >
        Research Overview
      </h2>

      <div className="flex flex-col gap-5">
        {/* Row 1: Vision & Mission */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Vision Card */}
          <div
            className="content-card p-[30px] sm:p-[40px] rounded-[8px]"
            style={{ background: "#EEF2F7", border: "1px solid rgba(7, 7, 7, 0.2)" }}
          >
            {/* Icon */}
            <div
              className={`
    ${iconConfig.sizeClass || "w-[58px] h-[58px] sm:w-[60px] sm:h-[60px]"}
    ${iconConfig.radiusClass || "rounded-[12px]"}
    flex items-center justify-center
    mb-5 sm:mb-6
  `}
              style={{ backgroundColor: iconConfig.bg }}
            >
              <img src={IconVision} className={iconConfig.iconSizeClass || "w-[30px] h-[30px]"} alt="" style={{ filter: iconConfig.iconFilter }} />



            </div>


            <h3 className={`${T.font.family} font-bold text-[1.75rem] sm:text-[2rem] text-[#223F7F] mb-4`}>
              Vision
            </h3>

            <p className={T.typography.sectionBody}>
              {visionText || "ASRAM College of Nursing promotes research-oriented learning, evidence-based nursing practice, and academic research activities that strengthen nursing education and healthcare services."}
            </p>
          </div>

          {/* Mission Card */}
          <div
            className="content-card p-[30px] sm:p-[40px] rounded-[8px]"
            style={{ background: "#EEF2F7", border: "1px solid rgba(7, 7, 7, 0.2)" }}
          >
            {/* Icon */}
            <div
              className={`
    ${iconConfig.sizeClass || "w-[58px] h-[58px] sm:w-[60px] sm:h-[60px]"}
    ${iconConfig.radiusClass || "rounded-[12px]"}
    flex items-center justify-center
    mb-5 sm:mb-6
  `}
              style={{ backgroundColor: iconConfig.bg }}
            >
              <img src={IconMission} className={iconConfig.iconSizeClass || "w-[30px] h-[30px]"} alt="" style={{ filter: iconConfig.iconFilter }} />

            </div>


            <h3 className={`${T.font.family} font-bold text-[1.75rem] sm:text-[2rem] text-[#223F7F] mb-4`}>
              Mission
            </h3>

            <p className={T.typography.sectionBody}>
              {missionText || "To encourage analytical thinking, scientific inquiry, and research aptitude among faculty and students through dissertation work, nursing research projects, community health research, and evidence-based nursing practice studies."}
            </p>
          </div>
        </div>

        {/* Row 2: Dean Message */}
        <div
          className="p-[30px] sm:p-[40px] rounded-[10px]"
          style={{ background: "#EEF2F7", border: "1px solid rgba(7, 7, 7, 0.2)" }}

        >
          <h3 className={`${T.font.family} font-bold text-[1.75rem] sm:text-[2rem] text-[#223F7F] mb-6`}>
            Message from Director of Research
          </h3>

          <div className={`${T.typography.sectionBody} space-y-4 mb-10`}>
            {deanMessage ? (
              <p>{deanMessage}</p>
            ) : (
              <>
                <p>
                  Welcome to the Research & Innovation wing of ASRAM. Our institution has a proud legacy of
                  contributing to medical science through rigorous research, innovative practices, and a commitment to improving healthcare delivery.
                </p>
                <p>
                  We provide comprehensive support to our faculty and students through world-class research
                  infrastructure, funding opportunities, ethical guidance, and mentorship programs...
                </p>
              </>
            )}
          </div>

          {/* Bottom Row */}
          <div
            className="h-auto sm:h-[78px] flex flex-col sm:flex-row justify-between items-start sm:items-center border-t border-solid pt-6 sm:pt-0"
            style={{ borderColor: "#ABABAB" }}
          >
            <div className="mb-6 sm:mb-0">
              <h4 className="font-medium text-[1.125rem] text-[#191919]">{deanName || "Dr. S. Kanakalakshmi"}</h4>
              <p className="text-[0.875rem] font-medium" style={{ color: " #223F7F" }}>
                {deanTitle || "Dean, ASRAM College of Nursing"}
              </p>
            </div>

            {/* Button */}
            {/* <button
              className="
                text-white
                flex items-center justify-center
                gap-[4px]
                px-[24px]
                py-[12px]
                h-[46px]
                rounded-[10px]
                font-medium
                text-[1.125rem]
                leading-normal
                w-full sm:w-[243px]
                transition-colors
                hover:opacity-90
              "
              style={{ backgroundColor: "#223F7F" }}
            >
              Read Full Message
              <IconArrowRightWhite size={19} />

            </button> */}
          </div>
        </div>
      </div>
    </PageSection>
  );
};

export default ResearchOverview;
