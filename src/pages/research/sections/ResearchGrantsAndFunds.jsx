import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { IconArrowRight } from "@/assets/icons"; // Ensure this is imported

const IconMoney = "/assets/icons/IconMoney.svg";
const IconTrendUp = "/assets/icons/IconTrendUp.svg";
const IconDocGrants = "/assets/icons/IconDocGrants.svg";
import AnimatedStatValue from "@/features/common/ui/AnimatedStatValue";

const stats = [
    {
        value: "₹11 Cr+",
        label: "Total Extramural Funding",
        icon: <img src={IconMoney} className="w-[50px] h-[50px]" alt="" />
    },
    {
        value: "26",
        label: "Active Funded Projects",
        icon: <img src={IconTrendUp} className="w-[50px] h-[50px]" alt="" /> // Trend up
    },
    {
        value: "₹2.5 Cr",
        label: "Internal Research Fund",
        icon: <img src={IconDocGrants} className="w-[50px] h-[50px]" alt="" /> // Document
    }
];

const extramuralFunding = [
    { agency: "ICMR", projects: "8 Active Projects", amount: "₹2.4 Cr" },
    { agency: "DBT", projects: "5 Active Projects", amount: "₹1.8 Cr" },
    { agency: "DST", projects: "6 Active Projects", amount: "₹2.1 Cr" },
    { agency: "WHO", projects: "3 Active Projects", amount: "₹1.2 Cr" },
];

const internalSchemes = [
    { title: "Seed Grant for New Faculty", grant: "Up to ₹5 lakhs" },
    { title: "Student Research Grant", grant: "Up to ₹50,000" },
    { title: "Intramural Research Fund", grant: "Up to ₹10 lakhs" },
    { title: "Conference Travel Grant", grant: "Up to ₹1 lakh" },
];

const hasT = (v) => typeof v === "string" && v.trim().length > 0;
const filterExtramural = (x) => hasT(x?.agency) || hasT(x?.projects) || hasT(x?.amount);
const filterInternal = (x) => hasT(x?.title) || hasT(x?.grant);

const ResearchGrantsAndFunds = ({
    iconConfig = { bg: "#EEF2F7", iconFilter: "inherit", isBoxed: false }, // Default no box
    buttonConfig = { bg: "#008C8C" },
    accentColor = "#223F7F",
    statsData: _statsData,
    extramuralFundingData,
    internalSchemesData,
}) => {
    const extramuralBase =
        Array.isArray(extramuralFundingData) && extramuralFundingData.length > 0 ? extramuralFundingData : extramuralFunding;
    const internalBase =
        Array.isArray(internalSchemesData) && internalSchemesData.length > 0 ? internalSchemesData : internalSchemes;

    const extramuralToRender = extramuralBase.filter(filterExtramural);
    const internalToRender = internalBase.filter(filterInternal);

    if (extramuralToRender.length === 0 && internalToRender.length === 0) {
        return null;
    }

    const gridCols = extramuralToRender.length > 0 && internalToRender.length > 0 ? "md:grid-cols-2" : "md:grid-cols-1";

    return (
        <PageSection bg={T.bg.white} paddingClass="py-[80px]">
            <h2 className={`${T.font.family} font-bold text-[2.625rem] text-[#223F7F] mb-10`}>
                Grants & Funding
            </h2>

            {/* 1. Stats Row */}
       

            {/* 2. Detailed Lists Row */}
            <div className={`grid grid-cols-1 ${gridCols} gap-5 mb-12`}>

                {/* Extramural Funding */}
                {extramuralToRender.length > 0 ? (
                <div style={{ border: "1px solid #07070733" }} className="bg-[#EEF2F7] rounded-[8px] p-[24px] md:p-[40px]">
                    <h3 className={`${T.font.family} font-semibold text-[1.5rem] text-[#223F7F] mb-8`}>
                        Extramural Funding
                    </h3>

                    <div className="flex flex-col gap-6 mb-8">
                        {extramuralToRender.map((item, index) => (
                            <div key={index} className="flex justify-between items-start border-b border-[#e5e7eb] pb-4 last:border-0 last:pb-0 border-opacity-50">
                                <div>
                                    <h4 className={`${T.font.family} font-medium text-[1.125rem] text-[#191919]`}>
                                        {item.agency}
                                    </h4>
                                    <p className={`${T.font.family} font-medium text-[0.875rem] text-[#191919BF]`}>
                                        {item.projects}
                                    </p>
                                </div>
                                <span
                                    className={`${T.font.family} font-medium text-[1.25rem]`}
                                    style={{ color: accentColor }}
                                >
                                    {item.amount}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* <button className="flex items-center gap-2 text-[#223F7F] font-regular text-[1.0419rem] hover:text-[#1E3A8A] transition-colors">
                        View All Funding Sources
                        <span><IconArrowRight size={20} stroke="#223F7F" /></span>
                    </button> */}
                </div>
                ) : null}

                {/* Internal Funding Schemes */}
                {internalToRender.length > 0 ? (
                <div style={{ border: "1px solid #07070733" }} className="bg-[#EEF2F7] rounded-[8px] p-[24px] md:p-[40px]">
                    <h3 className={`${T.font.family} font-bold text-[1.375rem] text-[#1E3A8A] mb-8`}>
                        Internal Funding Schemes
                    </h3>

                    <div className="flex flex-col gap-6 mb-8">
                        {internalToRender.map((item, index) => (
                            <div key={index} className="border-b border-[#cbd5e1] pb-4 last:border-0 last:pb-0 border-opacity-50">
                                <h4 className={`${T.font.family} font-medium text-[1.125rem] text-[#333] mb-1`}>
                                    {item.title}
                                </h4>
                                <span
                                    className={`${T.font.family} text-[0.875rem] font-medium`}
                                    style={{ color: accentColor }}
                                >
                                    {item.grant}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* <button className="flex items-center gap-2 text-[#223F7F] font-regular text-[1.0419rem] hover:text-[#1E3A8A] transition-colors">
                        Apply for Internal Funding
                        <span><IconArrowRight size={20} stroke="#223F7F" /></span>
                    </button> */}
                </div>
                ) : null}

            </div>

            {/* Footer Button */}
            {/* <div className="flex justify-center">
                <button
                    className="hover:opacity-90 text-white px-8 py-3 rounded-[6px] font-medium text-[1.125rem] flex items-center gap-2 transition-colors"
                    style={{ backgroundColor: buttonConfig.bg }}
                >
                    View Funding Guidelines & Application Process
                    <span><IconArrowRight size={21} stroke="#FFFFFF" /></span>
                </button>
            </div> */}

        </PageSection>
    );
};

export default ResearchGrantsAndFunds;
