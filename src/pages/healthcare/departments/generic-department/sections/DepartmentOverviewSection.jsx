import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { LEGACY_DEPARTMENT_OVERVIEW_IMAGE } from "@/data/departmentsList";

const DepartmentOverviewSection = ({ title = "Department Overview", description = "", image, imageAlt }) => {
    const text = typeof description === "string" ? description.trim() : "";
    const hasText = text.length > 0;
    const hasImage = typeof image === "string" && image.trim().length > 0;

    if (!hasText && !hasImage) return null;

    const titleClass = `${T.font.family} font-bold text-[1.5rem] md:text-[2rem] text-[#223F7F] mb-4 md:mb-6 leading-[1.2] md:leading-[2.4375rem]`;

    return (
        <PageSection paddingClass="py-6 sm:py-10 md:py-[40px] lg:py-[80px]">
            <div className="flex flex-col lg:flex-row gap-6 md:gap-10 lg:gap-[40px] items-start justify-between w-full min-w-0">
                {hasText && (
                    <div className="w-full min-w-0 flex-1 lg:max-w-[34rem]">
                        <h2 className={titleClass}>{title}</h2>
                        <div className="space-y-4 md:space-y-5 text-[#191919BF] text-[1.125rem] leading-[1.625rem] font-normal text-justify">
                            <p>{text}</p>
                        </div>
                    </div>
                )}
                {!hasText && hasImage && (
                    <div className="w-full min-w-0 flex-1 lg:max-w-[34rem]">
                        <h2 className={titleClass}>{title}</h2>
                    </div>
                )}
                {hasImage && (
                    <div className="w-full min-w-0 flex-1 lg:max-w-[36rem] p-2 md:p-[10px] rounded-[12px] flex-shrink-0">
                        <img
                            src={image}
                            alt={imageAlt || "Department Overview"}
                            className="w-full h-auto rounded-[12px] object-cover max-w-full"
                            onError={(e) => {
                                e.target.src = LEGACY_DEPARTMENT_OVERVIEW_IMAGE;
                            }}
                        />
                    </div>
                )}
            </div>
        </PageSection>
    );
};

export default DepartmentOverviewSection;
