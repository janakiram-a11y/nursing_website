import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { Link } from "react-router-dom";
import { societyMembers, hasSocietyMemberProfileContent } from "../societyMembersData";
const AsramSociety = () => {
    return (
        <PageSection bg="bg-[#FFF]" paddingClass="py-[60px] md:py-[80px]">
            <h1 className={`${T.font.family} font-bold text-[1.375rem] sm:text-[1.75rem] md:text-[2.625rem] text-[#223F7F] mb-6 sm:mb-[40px]`}>
                {"ASRAM Society"}
            </h1>

            {/* Society Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-x-[28px] md:gap-y-[28px]">
                {societyMembers.map((member) => (
                    <div key={member.slug} className="bg-white rounded-[10px] sm:rounded-[12px] border border-[#E5E5E5] overflow-hidden flex flex-col">
                        <div className="h-[260px] sm:h-[320px] md:h-[360px] lg:h-[419px] w-full bg-gray-200 self-stretch overflow-hidden">
                            <img
                                src={member.img}
                                className="w-full h-full object-cover"
                                alt={member.name}
                            />
                        </div>
                        <div className="min-h-[140px] sm:min-h-[163px] p-4 sm:p-[20px] flex flex-col justify-center items-stretch gap-2 sm:gap-[12px]">
                            <h4 className={`${T.font.family} font-semibold text-[1.125rem] sm:text-[1.375rem] text-[#223F7F] leading-normal`}>
                                {member.name}
                            </h4>
                            <p className={`${T.font.family} font-medium text-[0.9375rem] sm:text-[1.125rem] text-[#191919] leading-normal`}>
                                {member.role}
                            </p>

                            {hasSocietyMemberProfileContent(member) ? (
                                <Link
                                    to={`/society-member/${member.slug}`}
                                    className={`${T.font.family} font-normal text-[1.125rem] text-white text-center leading-[1.44] bg-[#223F7F] hover:bg-[#1a3163] transition-colors rounded-[8px] py-[12px] w-full flex items-center justify-center gap-[8px]`}
                                >
                                    View Profile{" "}
                                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <path d="M4.58423 11H17.4176" stroke="white" strokeWidth="1.83333" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M11 4.58594L17.4167 11.0026L11 17.4193" stroke="white" strokeWidth="1.83333" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            ) : (
                                <span
                                    className={`${T.font.family} font-normal text-[1.125rem] text-white/95 text-center leading-[1.44] bg-[#223F7F]/45 rounded-[8px] py-[12px] w-full flex items-center justify-center gap-[8px] cursor-not-allowed select-none`}
                                    aria-disabled="true"
                                >
                                    View Profile{" "}
                                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <path d="M4.58423 11H17.4176" stroke="white" strokeWidth="1.83333" strokeOpacity="0.85" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M11 4.58594L17.4167 11.0026L11 17.4193" stroke="white" strokeWidth="1.83333" strokeOpacity="0.85" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </PageSection>
    );
};

export default AsramSociety;
