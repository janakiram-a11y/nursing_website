import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import InfoCardGrid from "@/components/common/InfoCardGrid";

const defaultFacilities = [
    {
        title: "ICU Services",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="#223F7F" strokeWidth="1.5" />
            </svg>
        ),
        description: "Dedicated intensive care for critically ill patients."
    },
    {
        title: "Outpatient Services",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 21V10C16 8.89543 16.8954 8 18 8C19.1046 8 20 8.89543 20 10V21" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 21V10C4 8.89543 4.89543 8 6 8C7.10457 8 8 8.89543 8 10V21" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M12 21V5C12 3.89543 12.8954 3 14 3C15.1046 3 16 3.89543 16 5V21" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M8 21V5C8 3.89543 8.89543 3 10 3C11.1046 3 12 3.89543 12 5V21" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M2 21H22" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
        description: "Daily OPD services for consultations and follow-up care."
    },
    {
        title: "Specialty Clinics",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="3" stroke="#223F7F" strokeWidth="1.5" />
                <path d="M12 2V5" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M12 19V22" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M2 12H5" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M19 12H22" stroke="#223F7F" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
        ),
        description: "Specialty clinics for focused care and management."
    }
];

const FacilitiesSectionGeneric = ({ facilities }) => {
    const items = facilities || defaultFacilities;
    return (
        <PageSection bg="bg-[#EEF2F7]" paddingClass="py-[40px] md:py-[80px]">
            <h2 className={`${T.font.family} font-bold text-[1.5rem] md:text-[2rem] text-[#223F7F] mb-6 md:mb-[30px]`}>
                Facilities & Services Offered
            </h2>
            <InfoCardGrid
                items={items}
                gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-[12px] [&>*]:min-w-0"
                cardClassName="bg-white rounded-[12px] p-5 md:p-[30px] border-[0.9px] border-[#E0E0E0] min-h-[16rem] md:min-h-[18rem] flex flex-col items-start gap-3 md:gap-[12px] min-w-0"
                iconContainerClassName="w-10 h-10 md:w-[48px] md:h-[48px] bg-[#EEF2F7] rounded-[6.9px] flex items-center justify-center text-[#223F7F] flex-shrink-0"
                titleClassName="text-[#223F7F] font-medium text-[1.25rem] md:text-[1.375rem] font-montserrat tracking-normal"
                descriptionClassName="text-[#191919BF] text-[1rem] md:text-[1.125rem] leading-[1.44] font-montserrat"
            />
        </PageSection>
    );
};

export default FacilitiesSectionGeneric;
