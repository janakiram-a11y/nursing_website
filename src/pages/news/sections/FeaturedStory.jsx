import React from "react";
import { Link } from "react-router-dom";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { mockNews } from "../newsData";

const IconArrowRight = "/assets/icons/IconArrowRight.svg";

/** Featured hero on /news — must match `mockNews` entry for deep link */
const FEATURED_ARTICLE_ID = 5;

const FeaturedStory = () => {
    const article =
        mockNews.find((a) => a.id === FEATURED_ARTICLE_ID) ?? mockNews[0];
    const tagPills = (article.tags ?? []).slice(0, 2);
    const articlePath = `/news/${article.id}`;

    return (
        <PageSection bg="bg-white" paddingClass="py-[40px] md:py-[60px] lg:py-[80px]" sectionClassName="border-b border-[rgba(7,7,7,0.2)]">
            {/* Section Heading */}
            <h2 className={`${T.font.family} font-bold text-[1.75rem] md:text-[2rem] lg:text-[2.625rem] text-[#223F7F] mb-6 md:mb-10`}>
                {"Featured Story"}
            </h2>

            {/* Card Container */}
            <div className="flex flex-col lg:flex-row shadow-sm rounded-[8px] overflow-hidden border border-[rgba(7,7,7,0.2)]">

                {/* Image Side - Left */}
                <div className="w-full lg:flex-1 relative bg-gray-200 min-h-[300px] lg:min-h-full">
                    <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover absolute inset-0"
                    />
                </div>

                {/* Content Side - Right */}
                <div className="w-full lg:w-[730.6px] bg-[#EEF2F7] p-[24px] sm:p-[30px] flex flex-col justify-between lg:border-l border-[rgba(7,7,7,0.2)] lg:min-h-[377.9px]">
                    <div className="flex-1 flex flex-col justify-start">
                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                            {tagPills.map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-[#223F7F1A] text-[#223F7F] text-[0.75rem] sm:text-[0.875rem] leading-[1.25rem] font-regular px-3 sm:px-4 py-1 sm:py-1.5 rounded-full"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Title */}
                        <h3 className={`${T.font.family} font-semibold text-[1.25rem] sm:text-[1.75rem] lg:text-[2rem] text-[#223F7F] mb-3 sm:mb-4 leading-tight`}>
                            {article.title}
                        </h3>

                        {/* Description */}
                        <p className={`${T.font.family} text-[0.9375rem] sm:text-[1.125rem] text-[#191919BF] mb-6 sm:mb-0 leading-[1.375rem] sm:leading-[1.625rem] font-regular line-clamp-4 lg:line-clamp-3`}>
                            {article.desc}
                        </p>
                    </div>

                    {/* Footer Row */}
                    <div className="pt-5 border-t-[0.9px] border-[rgba(7,7,7,0.2)] flex flex-col sm:flex-row items-center justify-end gap-4 mt-auto">
                        <Link
                            to={articlePath}
                            className={`${T.font.family} w-full sm:w-fit bg-[#223F7F] hover:bg-[#1a3163] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-[8px] font-regular text-[0.9375rem] sm:text-[1.125rem] transition-colors flex items-center justify-center leading-[1.625rem] gap-2`}
                        >
                            {"Read More"}
                            <img src={IconArrowRight} className="w-[18px] h-[18px] invert brightness-0" alt="" />
                        </Link>
                    </div>
                </div>
            </div>
        </PageSection>
    );
};

export default FeaturedStory;
