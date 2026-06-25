import React from "react";
import ContentImageSection from "@/components/common/ContentImageSection";

const ConferenceImg = "/assets/departments/conferences.png";

const ConferencesSectionGeneric = ({ departmentName, image = ConferenceImg, description, description2 }) => {
    return (
        <ContentImageSection
            title="Conferences & Workshops"
            description={description || `The Department of ${departmentName} hosts regular CMEs and conferences.`}
            description2={description2}
            image={image}
            showButton={false}
            reverse={false}
            gapClass="gap-[40px] lg:gap-[77px]"
            bg="bg-white"
            paddingClass="py-[40px] md:pt-[80px] md:pb-[40px]"
            imageClassName="!border-none !shadow-none !bg-transparent rounded-[12px]"
        />
    );
};

export default ConferencesSectionGeneric;
