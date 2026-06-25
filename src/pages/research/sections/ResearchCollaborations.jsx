import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
const IconArrowRight = "/assets/icons/IconArrowRight.svg";
const IconBuilding = "/assets/icons/IconBuilding.svg";
const IconGlobe = "/assets/icons/IconGlobe.svg";
const IconHandshake = "/assets/icons/IconHandshake.svg";
import AnimatedStatValue from "@/features/common/ui/AnimatedStatValue";
import IconArrowRightWhite from "@/assets/icons/IconArrowRightWhite";

const stats = [
    {
        value: "25+",
        label: "National Institutions",
        icon: <img src={IconBuilding} className="w-[32px] h-[32px]" alt="" /> // Building
    },
    {
        value: "12",
        label: "International Partners",
        icon: <img src={IconGlobe} className="w-[32px] h-[32px]" alt="" /> // Globe
    },
    {
        value: "18",
        label: "Industry Collaborations",
        icon: <img src={IconHandshake} className="w-[32px] h-[32px]" alt="" /> // Handshake
    }
];

const nationalCollabs = [
    { name: "IIT Madras", projects: "3 Projects" },
    { name: "AIIMS Delhi", projects: "5 Projects" },
    { name: "CSIR-IGIB", projects: "2 Projects" },
    { name: "CMC Vellore", projects: "4 Projects" },
];

const internationalCollabs = [
    { name: "Stanford University, USA", focus: "Cardiovascular Research" },
    { name: "Johns Hopkins University, USA", focus: "Nursing Education & Research" },
    { name: "University of Oxford, UK", focus: "Clinical Trials" },
    { name: "National University of Singapore", focus: "Digital Health" },
];

const hasT = (v) => typeof v === "string" && v.trim().length > 0;
const filterNational = (x) => hasT(x?.name) || hasT(x?.projects);
const filterInternational = (x) => hasT(x?.name) || hasT(x?.focus);

const ResearchCollaborations = ({
    iconConfig = { bg: "#008C8C", iconFilter: "brightness(0) invert(1)" },
    buttonConfig = { bg: "#008C8C" },
    accentColor = "#008C8C",
    statsData: _statsData,
    nationalCollabsData,
    internationalCollabsData,
}) => {
    const nationalBase =
        Array.isArray(nationalCollabsData) && nationalCollabsData.length > 0 ? nationalCollabsData : nationalCollabs;
    const internationalBase =
        Array.isArray(internationalCollabsData) && internationalCollabsData.length > 0
            ? internationalCollabsData
            : internationalCollabs;

    const nationalToRender = nationalBase.filter(filterNational);
    const internationalToRender = internationalBase.filter(filterInternational);

    if (nationalToRender.length === 0 && internationalToRender.length === 0) {
        return null;
    }

    const gridCols =
        nationalToRender.length > 0 && internationalToRender.length > 0 ? "md:grid-cols-2" : "md:grid-cols-1";

    return (
        <PageSection bgColor="#EEF2F7" paddingClass="py-[80px]">
            <h2 className={`${T.font.family} font-bold text-[2.5rem] text-[#223F7F] mb-10`}>
                Collaborations & MoUs
            </h2>

            {/* 1. Stats Row */}
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                {statsToRender.map((stat, index) => (
                    <div style={{ border: "1px solid #07070733" }} key={index} className="bg-white rounded-[12px] p-[24px] md:p-[30px] flex flex-col items-center text-center shadow-sm">
                        <div
                            className={`${iconConfig.sizeClass || "w-[56px] h-[56px]"} mb-4 ${iconConfig.radiusClass || "rounded-[8px]"} text-[#FFF] flex items-center justify-center`}
                            style={{ backgroundColor: iconConfig.bg }}
                        >
                            {React.cloneElement(stat.icon, {
                                style: { filter: iconConfig.iconFilter },
                                className: iconConfig.iconSizeClass || stat.icon.props.className
                            })}
                        </div>
                        <AnimatedStatValue
                            value={stat.value}
                            className={`${T.font.family} font-bold text-[1.75rem] text-[#223F7F] mb-1`}
                        />
                        <p className={`${T.font.family} font-regular text-[1.125rem] leading-[1.625rem] text-[#191919BF]`}>
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div> */}

            {/* 2. Detailed Lists Row */}
            <div className={`grid grid-cols-1 ${gridCols} gap-5 mb-12`}>

                {/* National */}
                {nationalToRender.length > 0 ? (
                <div style={{ border: "1px solid #07070733" }} className="bg-white rounded-[10px] p-[24px] md:p-[40px] shadow-sm flex flex-col">
                    <h3 className={`${T.font.family} font-semibold text-[1.5rem] text-[#223F7F] mb-8`}>
                        National Collaborations
                    </h3>

                    <div className="flex flex-col gap-6 mb-8 flex-grow">
                        {nationalToRender.map((item, index) => (
                            <div key={index} className="flex justify-between items-center border-b border-[#E5E7EB] pb-2 last:border-0 last:pb-0">
                                <span className={`${T.font.family} font-medium text-[0.875rem] text-[#191919]`}>
                                    {item.name}
                                </span>
                                <span
                                    className={`${T.font.family} text-[0.875rem] leading-[1.25rem] font-regular`}
                                    style={{ color: "#223F7F" }}
                                >
                                    {item.projects}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* <button className="flex items-center gap-2 text-[#223F7F] leading-[1.5rem] font-regular text-[0.9375rem] hover:text-[#1E3A8A] transition-colors mt-auto pt-4">
                        View All National Partners
                        <span><img src={IconArrowRight} className="w-[16px] h-[16px] sm:w-[20px] sm:h-[20px]" alt="" /></span>
                    </button> */}
                </div>
                ) : null}

                {/* International */}
                {internationalToRender.length > 0 ? (
                <div style={{ border: "1px solid #07070733" }} className="bg-white rounded-[10px] p-[24px] md:p-[40px] shadow-sm flex flex-col">
                    <h3 className={`${T.font.family} font-semibold text-[1.5rem] text-[#223F7F] mb-8`}>
                        International Collaborations
                    </h3>

                    <div className="flex flex-col gap-6 mb-8 flex-grow">
                        {internationalToRender.map((item, index) => (
                            <div key={index} className="border-b border-[#E5E7EB] pb-2 last:border-0 last:pb-0">
                                <h4 className={`${T.font.family} font-medium text-[1.125rem] text-[#191919] mb-1`}>
                                    {item.name}
                                </h4>
                                <span className={`${T.font.family} leading-[1.25rem] text-[0.875rem] text-[#191919BF]`}>
                                    {item.focus}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* <button className="flex items-center gap-2 text-[#223F7F] leading-[1.5rem] font-regular text-[0.9375rem] hover:text-[#1E3A8A] transition-colors mt-auto pt-4">
                        View All International Partners
                        <span><img src={IconArrowRight} className="w-[16px] h-[16px] sm:w-[20px] sm:h-[20px]" alt="" /></span>
                    </button> */}
                </div>
                ) : null}

            </div>

            {/* Footer Button */}
            {/* <div className="flex justify-center">
                <button
                    className="hover:opacity-90 text-white px-8 py-3 rounded-[6px] font-medium text-[1.125rem] flex items-center gap-2 transition-colors"
                    style={{ backgroundColor: "#223F7F" }}
                >
                    Explore All Collaborations & MoUs
                    <span><img src={IconArrowRight} className="w-[21px] h-[21px] invert brightness-0" alt="" /></span>
                </button>
            </div> */}

        </PageSection>
    );
};

export default ResearchCollaborations;
