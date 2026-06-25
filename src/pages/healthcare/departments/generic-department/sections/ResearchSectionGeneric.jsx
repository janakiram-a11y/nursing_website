import React, { useState } from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import AnimatedStatValue from "@/features/common/ui/AnimatedStatValue";

const ResearchSectionGeneric = ({ stats = [], researchItems = [] }) => {
    const [activeTab, setActiveTab] = useState("Ongoing Research");
    const displayStats = Array.isArray(stats) ? stats : [];
    const displayItems = Array.isArray(researchItems) ? researchItems : [];

    if (displayStats.length === 0 && displayItems.length === 0) return null;

    return (
        <PageSection bg="bg-white" paddingClass="py-[40px] md:py-[80px]">
            <div className="flex flex-col gap-6 md:gap-[30px] lg:gap-[40px] w-full min-w-0">
                <h2 className={`${T.font.family} font-bold text-[1.5rem] md:text-[2.625rem] text-[#223F7F] md:text-left`}>
                    Research & Publications
                </h2>

                {displayStats.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[20px] lg:gap-[22.5px] w-full [&>*]:min-w-0">
                        {displayStats.map((stat, index) => (
                            <div key={index} className="bg-[#EEF2F7] rounded-[11.3px] p-4 md:p-[20px] flex flex-col items-start justify-center gap-2 md:gap-[12px] min-h-[7.5rem] md:min-h-[120px]">
                                <AnimatedStatValue
                                    value={stat.value}
                                    className="text-[#223F7F] font-semibold text-[1.5rem] md:text-[1.75rem] font-montserrat leading-none"
                                />
                                <p className="text-[#191919] text-[0.875rem] font-normal leading-[1.4] text-left">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                )}

                {displayItems.length > 0 && (
                    <>
                        <div className="flex gap-3 md:gap-[15px] border-b border-[#E0E0E0] overflow-x-auto scrollbar-none pb-2 md:pb-0 min-w-0">
                            {["Ongoing Research", "Recent Publications"].map((tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setActiveTab(tab)}
                                    className={`pt-2 pr-4 pb-3 pl-4 md:pt-[11.3px] md:pr-[21.7px] md:pb-[12.7px] md:pl-[22.5px] text-[0.9375rem] font-normal font-montserrat outline-none focus:outline-none border-b-[1.9px] whitespace-nowrap ${activeTab === tab ? "text-[#223F7F] border-[#223F7F]" : "text-[#191919C0] border-transparent"}`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-col gap-4 md:gap-[20px] min-w-0">
                            {displayItems.map((item, index) => (
                                <div key={index} className="bg-[#EEF2F7] rounded-[11.3px] p-5 md:p-[30px] flex flex-col gap-3 md:gap-[15px] min-w-0">
                                    <div className="flex flex-col md:flex-row justify-between items-start gap-4 min-w-0">
                                        <h3 className="text-[#223F7F] font-medium text-[1rem] md:text-[1.125rem] font-montserrat max-w-full md:max-w-[800px] min-w-0">{item.title}</h3>
                                        <span className="bg-white px-3 py-1 md:px-[12px] md:py-[4px] rounded-[12px] text-[0.8188rem] font-normal text-[#223F7F] shadow-sm border border-[#E0E0E0] whitespace-nowrap flex-shrink-0">{item.status}</span>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-6 md:gap-y-[12px] md:gap-x-[40px] min-w-0">
                                        <p className="text-[#191919] text-[0.875rem] font-montserrat min-w-0"><span className="font-medium">Principal Investigators:</span> <span className="text-[#191919BF] ml-[8px]">{item.pi}</span></p>
                                        <p className="text-[#191919] text-[0.875rem] font-montserrat min-w-0"><span className="font-medium">Funding:</span> <span className="text-[#191919BF] ml-[8px]">{item.funding}</span></p>
                                        <p className="text-[#191919] text-[0.875rem] font-montserrat min-w-0"><span className="font-medium">Duration:</span> <span className="text-[#191919BF] ml-[8px]">{item.duration}</span></p>
                                        <p className="text-[#191919] text-[0.875rem] font-montserrat min-w-0"><span className="font-medium">Study Status:</span> <span className="text-[#191919BF] ml-[8px]">{item.studyStatus}</span></p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </PageSection>
    );
};

export default ResearchSectionGeneric;
