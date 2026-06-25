import React from "react";
import { Link } from "react-router-dom";
import { T } from "@/theme";
import PageSection from "@/features/common/layout/PageContainer";

const ContentImageSection = ({
    title,
    description,
    description2,
    image,
    buttonText,
    buttonLink = "#",
    showButton = false,
    reverse = false,
    imageClassName = "",
    className = "",
    bg = "bg-white",
    gapClass = "gap-[24px] md:gap-[40px] lg:gap-[56px]",
    paddingClass = "py-[40px] md:py-[60px] lg:py-[80px]",
    allowHover = true,
    bodyTextAlignClass = "text-justify"
}) => {
    return (
        <PageSection bg={bg} paddingClass={paddingClass}>
            <div
                className={`
          w-full
          flex
          flex-col-reverse
          ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"}
          items-start lg:items-center
          justify-between
          ${gapClass}
          ${className}
        `}
            >
                {/* TEXT CONTENT */}
                <div className="w-full flex-1 flex flex-col h-full items-start gap-[20px]">
                    <h2
                        className={`
              font-bold
              text-[#223F7F]
              text-[1.75rem] leading-[2.25rem]
              sm:text-[1.875rem] sm:leading-[2.375rem]
              md:text-[2rem] md:leading-[2.4375rem]
              font-montserrat
            `}
                    >
                        {title}
                    </h2>

                    <div className="flex flex-col gap-[20px]">
                        <p className={`${T.typography.sectionBody} ${bodyTextAlignClass}`}>
                            {description}
                        </p>
                        {description2 && (
                            <p className={`${T.typography.sectionBody} ${bodyTextAlignClass}`}>
                                {description2}
                            </p>
                        )}
                    </div>

                    {showButton && buttonText && (
                        <Link
                            to={buttonLink}
                            className={`
                w-full
                sm:w-[260px]
                md:w-[301px]
                h-[46px]
                flex items-center justify-center
                rounded-[8px]
                text-white
                font-medium
                text-[0.9375rem]
                md:text-[1.125rem]
                bg-[#223F7F]
                ${allowHover ? "hover:bg-[#1a3163] transition-colors" : ""}
                font-montserrat
              `}
                        >
                            {buttonText}
                        </Link>
                    )}
                </div>

                {/* IMAGE */}
                <div
                    className={`
            w-full
            lg:flex-1
            rounded-[12px]
            overflow-hidden
            bg-gray-200
            flex-shrink-0
            border border-[rgba(7,7,7,0.2)]
            shadow-[0_2px_4px_rgba(0,0,0,0.08),0_6px_6px_rgba(0,0,0,0.02)]
            ${imageClassName}
          `}
                >
                    <img
                        loading="lazy"
                        decoding="async"
                        src={image}
                        alt={title}
                        className="block w-full h-auto max-w-full object-contain"
                    />
                </div>
            </div>
        </PageSection>
    );
};

export default ContentImageSection;
