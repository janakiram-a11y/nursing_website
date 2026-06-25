import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { ABOUT } from "@/data/nursingWebsiteContent";

const IconHeartBlue = "/assets/icons/IconHeartBlue.svg";
const IconShieldCheckBlue = "/assets/icons/IconShieldCheckBlue.svg";
const IconTargetBlue = "/assets/icons/IconTargetBlue.svg";
const IconEyeBlue = "/assets/icons/IconEyeBlue.svg";
const OurCoreValues = () => {
    const values = [
        {
            title: "Compassion",
            description: "Treating every patient and student with empathy, respect, and dignity.",
            icon: IconHeartBlue
        },
        {
            title: "Integrity",
            description: "Upholding professional ethics, accountability, and honesty in every learning and care setting.",
            icon: IconShieldCheckBlue
        },
        {
            title: "Excellence",
            description: "Striving for high standards in nursing education, clinical skill development, and service.",
            icon: IconTargetBlue
        },
        {
            title: "Innovation",
            description: "Embracing modern teaching methods, simulation, and evidence-based nursing practice.",
            icon: IconEyeBlue
        }
    ];


    return (
        <PageSection bg="bg-[#eef2f7]" paddingClass="py-8 sm:py-12 md:py-[60px] lg:py-[80px]">
            {/* Header */}
            <h1 className={`${T.font.family} font-bold text-[1.375rem] sm:text-[1.75rem] md:text-[2.625rem] text-[#223F7F] mb-6 sm:mb-[40px]`}>
                {"Our Core Values"}
            </h1>

            {/* Grid of 4 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] sm:gap-[20px] md:gap-[32px] mb-6 sm:mb-[40px]">
                {values.map((item, index) => (
                    <div
                        key={index}
                        className="content-card bg-white p-4 sm:p-[20px] rounded-[10px] sm:rounded-[12px] border border-[#e5e5e5] flex flex-col items-start gap-2 sm:gap-[12px] h-full min-h-0 sm:min-h-[225px]"
                    >
                        <div className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] bg-[#008C8C1A] rounded-[7px] flex items-center justify-center shrink-0">
                            <img src={item.icon} className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]" alt="" />
                        </div>
                        <h6 className={`${T.font.family} font-medium text-[1.125rem] sm:text-[1.375rem] text-[#223F7F]`}>
                            {item.title}
                        </h6>
                        <p className={T.typography.sectionBody}>
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px] sm:gap-[20px] md:gap-[32px]">
                {/* Mission */}
                <div className="content-card bg-white p-5 sm:p-[30px] rounded-[10px] sm:rounded-[12px] border border-[#e5e5e5] h-full min-h-0 sm:min-h-[272px] flex flex-col justify-start gap-2 sm:gap-[12px]">
                    <div className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] bg-[#008C8C1A] rounded-[7px] flex items-center justify-center shrink-0">
                        <img src={IconTargetBlue} className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]" alt="" />
                    </div>
                    <h5 className={`${T.font.family} font-medium leading-[1.75rem] sm:leading-[2rem] text-[1.25rem] sm:text-[1.5rem] text-[#223F7F]`}>
                        {"Our Mission"}
                    </h5>
                    <p className={`${T.typography.sectionBody} mb-3`}>
                        {ABOUT.missionStatement}
                    </p>
                    <ul className={T.typography.sectionBodyList}>
                        {ABOUT.missionCommitments.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </div>

                {/* Vision */}
                <div className="content-card bg-white p-5 sm:p-[30px] rounded-[10px] sm:rounded-[12px] border border-[#e5e5e5] h-full min-h-0 sm:min-h-[272px] flex flex-col justify-start gap-2 sm:gap-[12px]">
                    <div className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] bg-[#008C8C1A] rounded-[7px] flex items-center justify-center shrink-0">
                        <img src={IconEyeBlue} className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]" alt="" />
                    </div>
                    <h5 className={`${T.font.family} font-medium leading-[1.75rem] sm:leading-[2rem] text-[1.25rem] sm:text-[1.5rem] text-[#223F7F]`}>
                        {"Our Vision"}
                    </h5>
                    <p className={T.typography.sectionBody}>
                        {ABOUT.vision}
                    </p>
                </div>
            </div>
        </PageSection>
    );
};

export default OurCoreValues;
