import React, { useLayoutEffect } from "react";
import { useHero } from "@/context/HeroContext";
import { useParams } from "react-router-dom";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import ProfileHeroHeading from "./ProfileHeroHeading";
import { societyMembers } from "./societyMembersData";

const SocietyMemberPage = () => {
    const { hideHero } = useHero();
    const { slug } = useParams();

    useLayoutEffect(() => {
        hideHero();
        return () => hideHero();
    }, [hideHero]);

    const member = societyMembers.find((m) => m.slug === slug);
    const m = member || societyMembers[0];

    if (!m) {
        return (
            <div className="w-full bg-white flex items-center justify-center min-h-[400px]">
                <p className="font-montserrat text-[1.125rem] text-[#364153]">Member not found.</p>
            </div>
        );
    }

    return (
        <div className="w-full bg-white font-montserrat overflow-x-hidden">

            {/* ── Hero / Profile Section ── */}
            <PageSection paddingClass="py-8 px-4 sm:py-10 sm:px-6 md:py-12 md:px-8 lg:py-16 lg:px-12 xl:py-[80px] xl:px-[120px]">
                <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-[40px] items-start justify-start w-full">
                    <div className="shrink-0 w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] mx-auto lg:mx-0 lg:self-start">
                        <div className="w-full aspect-[3/4] lg:w-[420px] lg:h-[525px] lg:aspect-auto rounded-[12px] sm:rounded-[16px] lg:rounded-[20px] overflow-hidden bg-[#f0f0f0]">
                            <img
                                src={m.img}
                                alt={m.name}
                                className="w-full h-full object-cover object-center block"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col min-w-0 w-full max-w-[528px] text-left items-stretch">
                        <ProfileHeroHeading>{m.name}</ProfileHeroHeading>
                        <p className={`${T.font.family} w-full font-medium text-[1.125rem] sm:text-[1.25rem] lg:text-[1.5rem] leading-[1.33] lg:leading-[2rem] text-[#223F7F] tracking-[0] mt-2 sm:mt-[10px] text-left`}>
                            {m.role || m.subtitle}
                        </p>
                        <div className="w-[72px] sm:w-[96px] h-[3px] sm:h-[4px] bg-[#223F7F] mt-4 sm:mt-[20px] mb-4 sm:mb-[24px] shrink-0" aria-hidden="true" />
                        <div
                            className={`${T.font.family} flex flex-col gap-5 sm:gap-6 w-full max-w-full text-[#364153]`}
                        >
                            {m.introTop ? (
                                <p className="font-normal text-[0.9375rem] sm:text-[1rem] lg:text-[1.125rem] leading-[1.5] sm:leading-[1.55] tracking-[0] m-0 w-full text-justify hyphens-auto [text-wrap:pretty]">
                                    {m.introTop}
                                </p>
                            ) : null}
                                    {m.introMiddle ? (
                                        <p className="font-normal text-[0.9375rem] sm:text-[1rem] lg:text-[1.125rem] leading-[1.5] sm:leading-[1.55] tracking-[0] m-0 w-full text-justify hyphens-auto [text-wrap:pretty]">
                                            {m.introMiddle}
                                        </p>
                                    ) : null}
                            {m.intro || m.introBio ? (
                                <p className="font-normal text-[0.9375rem] sm:text-[1rem] lg:text-[1.125rem] leading-[1.5] sm:leading-[1.55] tracking-[0] m-0 w-full text-justify hyphens-auto [text-wrap:pretty]">
                                    {m.intro || m.introBio}
                                </p>
                            ) : null}
                            {/* {m.introTail ? (
                                <p className="font-normal text-[0.9375rem] sm:text-[1rem] lg:text-[1.125rem] leading-[1.5] sm:leading-[1.55] tracking-[0] m-0 w-full text-left">
                                    {m.introTail}
                                </p>
                            ) : null} */}
                        </div>
                    </div>
                </div>
            </PageSection>

            {/* ── About Section ── */}
            {/* <PageSection bg="bg-[#F8F9FA]" paddingClass="py-8 px-4 sm:py-10 sm:px-6 md:py-12 md:px-8 lg:py-16 lg:px-12 xl:py-[80px] xl:px-[120px]">
                <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-[60px] xl:gap-[80px] max-w-[1200px] mx-auto">
                    <div className="w-full lg:max-w-[635px] flex flex-col gap-4 sm:gap-6 lg:gap-[24px]">
                        <h2 className={`${T.font.family} font-bold text-[1.75rem] sm:text-[2.125rem] lg:text-[2.625rem] text-[#223F7F] leading-[1.2]`}>
                            About
                        </h2>
                        <div className={`${T.font.family} font-normal text-[0.9375rem] sm:text-[1rem] lg:text-[1.125rem] leading-[1.5] lg:leading-[1.625rem] tracking-[0] text-[#4A5565] flex flex-col gap-4 sm:gap-6 lg:gap-[24px]`}>
                            {m.bio.map((para, i) => (
                                <p key={i}>{para}</p>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-4 sm:gap-6 lg:gap-[24px] items-center w-full max-w-[400px] lg:max-w-none mx-auto">
                        {m.stats.map((stat, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-[10px] sm:rounded-[12px] p-6 sm:p-8 lg:p-[40px] shadow-[0_1px_3px_rgba(0,0,0,0.06)] flex flex-col items-center justify-center text-center min-h-[160px] sm:min-h-[180px] lg:min-h-[200px] w-full max-w-[400px]"
                            >
                                <h3 className={`${T.font.family} text-[1.375rem] sm:text-[1.625rem] lg:text-[1.75rem] font-bold text-[#223F7F] tracking-[0] mb-1 w-full`}>
                                    {stat.value}
                                </h3>
                                <span className={`${T.font.family} text-[1rem] sm:text-[1.125rem] font-medium text-[#223F7F] tracking-[0] mb-2 sm:mb-4 w-full`}>
                                    {stat.label}
                                </span>
                                <p className={`${T.font.family} text-[0.8125rem] sm:text-[0.875rem] font-normal leading-[1.43] tracking-[0] text-[#191919] w-full max-w-[320px]`}>
                                    {stat.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </PageSection> */}
        </div>
    );
};

export default SocietyMemberPage;
