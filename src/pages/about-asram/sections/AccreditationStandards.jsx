import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";

const IconMedalBlue = "/assets/icons/IconMedalBlue.svg";
const IconShieldBlue = "/assets/icons/IconShieldBlue.svg";
const IconStarBlue = "/assets/icons/IconStarBlue.svg";
const IconCheckCircleBlue = "/assets/icons/IconCheckCircleBlue.svg";
const IconTrophyBlue = "/assets/icons/IconTrophyBlue.svg";
const AccreditationStandards = () => {
    const accreditations = [
        {
            title: "Indian Nursing Council",
            sub: "Approved by the Indian Nursing Council for all nursing programmes offered",
            icon: IconMedalBlue
        },
        {
            title: "Government of AP",
            sub: "Recognized by the Government of Andhra Pradesh and Andhra Pradesh Nurses and Midwives Council",
            icon: IconShieldBlue
        },
        {
            title: "NTRUHS Affiliation",
            sub: "Affiliated to Dr. NTR University of Health Sciences, Vijayawada",
            icon: IconStarBlue
        },
        {
            title: "APNMC Approved",
            sub: "Recognised by the Andhra Pradesh Nurses and Midwives Council, the state regulatory authority for nursing practice and education",
            icon: IconCheckCircleBlue
        },
    ];

    const awards = ["Best Medical College Award 2023", "Excellence in Healthcare Education", "Top 50 Medical Institutions in India", "Outstanding Research Contribution Award", "Best Hospital Infrastructure Award", "Patient Safety Excellence Recognition"];


    return (
        <PageSection bg="bg-white" paddingClass="py-8 sm:py-12 md:py-[60px] lg:py-[80px]">
            {/* Accreditation Section */}
            <div className="mb-6 sm:mb-8 md:mb-[40px]">
                <h1 className={`${T.font.family} font-bold text-[1.375rem] sm:text-[1.75rem] md:text-[2.625rem] text-[#223F7F] mb-6 sm:mb-[40px] text-center`}>
                    {"Accreditation Standards"}
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-[24px]">
                    {accreditations.map((item, index) => (
                        <div
                            key={index}
                            className="bg-[#EEF2F7] p-4 sm:p-[20px] rounded-[10px] sm:rounded-[12px] flex flex-col items-center text-center border border-[#E5E5E5] h-full min-h-0 sm:min-h-[220px] justify-center shadow-sm"
                        >
                            <div className="w-[56px] h-[56px] sm:w-[63px] sm:h-[63px] bg-[#008C8C1A] rounded-[8px] flex items-center justify-center mb-3 sm:mb-4 shrink-0">
                                <img src={item.icon} className="w-[28px] h-[28px] sm:w-[32px] sm:h-[32px]" alt="" />
                            </div>
                            <h3 className={`${T.font.family} font-medium text-[1rem] sm:text-[1.125rem] text-[#223F7F] mb-1 sm:mb-2`}>
                                {item.title}
                            </h3>
                            <p className={`${T.font.family} text-[0.8125rem] sm:text-[0.875rem] text-[#4B5563] font-regular leading-[1.25rem]`}>
                                {item.sub}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Awards Section */}
            {/* <div className="bg-[#EEF2F7] rounded-[12px] sm:rounded-[16px] p-6 sm:p-8 md:p-[40px] border border-[#E5E5E5] shadow-sm">
                <h4 className={`${T.font.family} font-bold text-[1.375rem] sm:text-[1.75rem] md:text-[2rem] text-[#223F7F] mb-2 text-center`}>
                    {"Awards & Achievements"}
                </h4>
                <p className={`${T.font.family} font-regular leading-[1.5rem] sm:leading-[1.625rem] text-[1rem] sm:text-[1.125rem] text-[#4B5563] mb-6 sm:mb-8 md:mb-[32px] text-center`}>
                    {"Celebrating milestones in healthcare excellence"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-[20px]">
                    {awards.map((award, index) => (
                        <div key={index} className="bg-white py-3 px-4 sm:py-[12px] sm:px-[20px] rounded-[8px] sm:rounded-[10px] border border-[#E5E5E5] flex items-center justify-center sm:justify-start gap-2 sm:gap-[12px] min-h-[56px] sm:h-[60px] shadow-sm">
                            <div className="flex-shrink-0">
                                <img src={IconTrophyBlue} className="w-[20px] h-[20px]" alt="" />
                            </div>
                            <span className={`${T.font.family} font-medium text-[0.8125rem] sm:text-[0.875rem] md:text-[0.9375rem] text-[#223F7F] leading-tight text-center sm:text-left`}>
                                {award}
                            </span>
                        </div>
                    ))}
                </div>
            </div> */}
        </PageSection>
    );
};

export default AccreditationStandards;
