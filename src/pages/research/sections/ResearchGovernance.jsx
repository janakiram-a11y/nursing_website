import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import IconArrowRightWhite from "@/assets/icons/IconArrowRightWhite";
const IconArrowRight = "/assets/icons/IconArrowRight.svg";
const IconBookGovernance = "/assets/icons/IconBookGovernance.svg";
const IconUsersGovernance = "/assets/icons/IconUsersGovernance.svg";
const IconShieldGovernance = "/assets/icons/IconShieldGovernance.svg";

/* =====================================================
   ICONS
===================================================== */





/* =====================================================
   DATA
===================================================== */

const defaultGovernanceData = [
  {
    title: "Institutional Research Committee",
    acronym: "(IRC)",
    desc: "Oversees all research activities, ensures compliance with institutional policies, and monitors ongoing projects for quality and adherence to ethical standards.",
    members: "5 Members",
    icon: <img src={IconBookGovernance} className="w-[25px] h-[25px]" alt="" />,
  },
  {
    title: "Scientific & Academic Research Committee",
    acronym: "(SARC)",
    desc: "Provides scientific and technical guidance for research initiatives, evaluates methodologies, and promotes research excellence across departments.",
    members: "5 Members",
    icon: <img src={IconUsersGovernance} className="w-[25px] h-[25px]" alt="" />,
  },
  {
    title: "Institutional Ethics Committee",
    acronym: "(IEC)",
    desc: "Ensures all research involving human participants adheres to ethical guidelines and maintains compliance with ICMR and international ethical standards.",
    members: "6 Members",
    icon: <img src={IconShieldGovernance} className="w-[25px] h-[25px]" alt="" />,
  },
];

/* =====================================================
   COMPONENT
===================================================== */

const ResearchGovernance = ({
  iconConfig = { bg: "#008C8C", iconFilter: "brightness(0) invert(1)" },
  headerBg = "#008C8C33",
  accentColor = "#008C8C",
  buttonConfig = { bg: "#008C8C" },
  governanceData,
  gridGap = "gap-5",
  title = "Research Governance"
}) => {
  const dataToRender = governanceData || defaultGovernanceData;

  return (
    <PageSection bg={T.bg.white} paddingClass="py-[80px]">
      <h2 className={`${T.font.family} font-bold text-[2.625rem] text-[#223f7f] mb-10`}>
        {title}
      </h2>

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${gridGap} mb-12`}>
        {dataToRender.map((item, index) => (
          <div
            key={index}
            className="flex flex-col rounded-[10.4px] overflow-hidden transition-shadow"
            style={{ border: "1px solid rgba(7, 7, 7, 0.2)" }}
          >
            {/* Header */}
            <div className="p-[24px] md:p-[30px] pb-6" style={{ background: headerBg }}>
              <div
                className={`${iconConfig.sizeClass || "w-[48px] h-[48px]"} ${iconConfig.radiusClass || "rounded-[8px]"} flex items-center justify-center mb-5`}
                style={{ backgroundColor: iconConfig.bg }}
              >
                {React.cloneElement(item.icon, {
                  style: { filter: iconConfig.iconFilter },
                  className: iconConfig.iconSizeClass || item.icon.props.className
                })}
              </div>

              <h3 className="text-[1.25rem] text-[#223F7F] font-semibold min-h-[56px]">
                {item.title}
              </h3>

              <span className="text-[#191919BF] font-regular text-[0.9113rem] font-medium block mt-1">
                {item.acronym}
              </span>
            </div>

            {/* Body */}
            <div className="bg-[#EEF2F7] p-[24px] md:p-[30px] flex flex-col flex-grow">
              <p className="text-[0.9375rem] text-gray-600 leading-relaxed mb-8 flex-grow">
                {item.desc}
              </p>

              <div className="mt-auto pt-[17.7px]">
                <p className="text-[0.875rem] text-[rgba(25,25,25,0.75)] mb-1">
                  Committee Size
                </p>
                <p
                  className="text-[1rem] mb-6 font-medium"
                  style={{ color: accentColor }}
                >
                  {item.members}
                </p>

                {/* <button style={{ border: "1px solid #07070733" }} className="w-full py-3 rounded-[6px] text-[#223F7F] font-medium text-[1.125rem] bg-[#FFFFFF] hover:bg-[#223F7F] hover:text-white transition-colors flex justify-center items-center gap-2">
                  View Members & SOPs
                  <img src={IconArrowRight} className="w-[18px] h-[18px]" alt="" />

                </button> */}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      {/* <div className="flex justify-center">
        <button
          className="text-white px-8 py-3 rounded-[6px] font-medium text-[1rem] flex items-center gap-2 transition-colors hover:opacity-90"
          style={{ backgroundColor: buttonConfig.bg }}
        >
          View Complete Governance Structure
          <IconArrowRightWhite size={19} />       </button>
      </div> */}
    </PageSection>
  );
};

export default ResearchGovernance;
