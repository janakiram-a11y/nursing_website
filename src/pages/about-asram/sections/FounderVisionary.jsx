import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";

const MemberImage = "/assets/society/societlead1.png";

const FounderVisionary = () => {
    return (
        <PageSection bg="bg-[#EEF2F7]" paddingClass="py-8 sm:py-10 md:py-12 lg:py-16 xl:py-[80px]">
            <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 md:gap-[40px] items-center lg:items-center justify-center">
                {/* Left: Image */}
                <div className="w-full max-w-full sm:max-w-[380px] lg:max-w-[420px] flex justify-center lg:justify-start shrink-0">
                    <div className="w-full max-w-[320px] sm:max-w-[380px] lg:w-[420px] lg:h-[525px] aspect-[3/4] sm:aspect-auto sm:h-[360px] md:h-[450px] rounded-[12px] sm:rounded-[20px] overflow-hidden bg-white">
                        <img
                            src={MemberImage}
                            alt="Gokaraju Ganga Raju"
                            className="w-full h-full object-contain sm:object-cover object-center block rounded-[12px] sm:rounded-[20px]"
                        />
                    </div>
                </div>

                {/* Right: Content */}
                <div className="flex flex-col mt-2 sm:mt-4 lg:mt-0 w-full max-w-[528px] shrink-0">
                    <div>
                        <h2
                            className={`${T.font.family} font-bold text-[1.75rem] sm:text-[2.25rem] md:text-[2.625rem] lg:text-[3rem] text-[#223F7F] leading-[1.25] mb-0`}
                        >
                            Gokaraju Ganga Raju
                        </h2>
                        <p
                            className={`${T.font.family} font-medium text-[1rem] sm:text-[1.125rem] md:text-[1.25rem] text-[#223F7F] leading-[1.33] mt-2 sm:mt-[10px]`}
                        >
                            Founder &amp; Visionary Leader, ASRAM Society
                        </p>
                        {/* Underline */}
                        <div className="w-[72px] sm:w-[96px] h-[3px] sm:h-[4px] bg-[#223F7F] mt-[20px] mb-4 sm:mb-[24px]"></div>
                    </div>

                    <div className={`${T.typography.sectionBody} text-[#364153] max-w-[528px] w-full`}>
                        <p>
                            Sri Gokaraju Gangaraju is a visionary educationist and
                            philanthropist who founded institutions dedicated to
                            academic excellence, ethical values, and social service. As
                            Chairman of ASRAM Medical College, his leadership has
                            strengthened healthcare and professional education in
                            Andhra Pradesh, inspiring generations to serve society
                            with knowledge, integrity, and compassion.
                        </p>
                    </div>
                </div>
            </div>
        </PageSection>
    );
};

export default FounderVisionary;
