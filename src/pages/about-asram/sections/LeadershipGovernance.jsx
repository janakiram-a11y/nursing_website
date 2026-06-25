import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { Link } from "react-router-dom";
import { coreLeaders, additionalLeaders, hasLeadershipMemberProfileContent } from "../leadershipMembersData";

const ArrowIcon = ({ muted = false }) => (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M4.58423 11H17.4176"
            stroke="white"
            strokeWidth="1.83333"
            strokeOpacity={muted ? 0.85 : 1}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M11 4.58594L17.4167 11.0026L11 17.4193"
            stroke="white"
            strokeWidth="1.83333"
            strokeOpacity={muted ? 0.85 : 1}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const MemberCard = ({ member }) => (
    <div className="bg-white rounded-[10px] sm:rounded-[12px] border border-[#E5E5E5] overflow-hidden flex flex-col">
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
            {hasLeadershipMemberProfileContent(member) ? (
                <Link
                    to={`/leadership-member/${member.slug}`}
                    className={`${T.font.family} font-normal text-[1.125rem] text-white text-center leading-[1.44] bg-[#223F7F] hover:bg-[#1a3163] transition-colors rounded-[8px] py-[12px] w-full flex items-center justify-center gap-[8px]`}
                >
                    View Profile <ArrowIcon />
                </Link>
            ) : (
                <span
                    className={`${T.font.family} font-normal text-[1.125rem] text-white/95 text-center leading-[1.44] bg-[#223F7F]/45 rounded-[8px] py-[12px] w-full flex items-center justify-center gap-[8px] cursor-not-allowed select-none pointer-events-none`}
                    aria-disabled="true"
                >
                    View Profile <ArrowIcon muted />
                </span>
            )}
        </div>
    </div>
);

const LeadershipGovernance = () => {
    return (
        <PageSection bg="bg-[#EEF2F7]" paddingClass="py-[60px] md:py-[80px]">
            {/* Title — bold, dark blue, left-aligned */}
            <h1 className={`${T.font.family} font-bold text-[1.375rem] sm:text-[1.75rem] md:text-[2.625rem] text-[#2D3A8F] mb-4 sm:mb-[24px] text-left`}>
                ASRAM Leadership – ASRAM Medical College
            </h1>

            {/* Subtitle — Montserrat 18px, normal, line-height 1.44, #3a3a3a, left */}
            <p className={`${T.typography.sectionBody} text-[#3a3a3a] mb-8 sm:mb-[40px] max-w-[1200px] text-justify hyphens-auto [text-wrap:pretty]`}>
                The governance and leadership of Alluri Sitarama Raju Academy of Medical Sciences (ASRAM) comprise experienced educators,
                medical professionals, and administrators committed to academic excellence, quality healthcare, and ethical institutional growth.
            </p>

            {/* Core Leadership Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-x-[28px] md:gap-y-[28px] mb-8 sm:mb-[40px]">
                {coreLeaders.map((member) => (
                    <MemberCard key={member.slug} member={member} />
                ))}
            </div>

            {/* Divider paragraph — Figma: Montserrat 24px, font-medium (500), leading 1.33, #3a3a3a */}
            {/* <p className={`${T.font.family} font-medium text-[1.5rem] leading-[1.33] text-[#3a3a3a] mb-8 sm:mb-[40px] max-w-[1200px] text-left`}>
                In addition to the core leadership, key office bearers and executive committee members contribute to institutional oversight and strategic guidance:
            </p> */}

            {/* Additional Members Grid */}
            {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-x-[28px] md:gap-y-[28px] mb-8 sm:mb-[40px]">
                {additionalLeaders.map((member) => (
                    <MemberCard key={member.slug} member={member} />
                ))}
            </div> */}

            {/* Our Leadership Philosophy */}
            <div
                className="w-full max-w-[1200px] min-h-0 grow-0 flex flex-col justify-start items-center gap-4 sm:gap-5 p-6 sm:p-8 lg:p-10 rounded-[8px] sm:rounded-[10px] bg-white mx-auto border border-[rgba(7,7,7,0.2)]"
                style={{ boxShadow: '0 0.9px 1.7px -0.9px rgba(0, 0, 0, 0.1), 0 0.9px 2.6px 0 rgba(0, 0, 0, 0.1)' }}
            >
                <h2 className={`${T.font.family} font-semibold text-[1.375rem] sm:text-[1.625rem] lg:text-[1.75rem] text-[#223f7f] text-center mb-2 sm:mb-[14.8px]`}>
                    Our Leadership Philosophy
                </h2>
                <p className={`${T.typography.sectionBody} text-justify mb-6 sm:mb-8 max-w-[882px] mx-auto w-full px-0 hyphens-auto [text-wrap:pretty]`}>
                   Our leadership team functions with transparency, collaboration, and a shared commitment to excellence. We believe in empowering our faculty, staff, and students to realize their full potential while upholding the highest standards of ethical conduct and professional integrity.
                </p>
                <div className="flex flex-row flex-wrap justify-center items-stretch gap-4 sm:gap-[21px] w-full">
                    <div className="w-full sm:max-w-[280px] lg:w-[246.5px] min-h-[140px] sm:min-h-[167.9px] grow-0 flex flex-col justify-start items-start gap-2 sm:gap-3 p-4 sm:p-5 rounded-[10px] sm:rounded-xl bg-[#eef2f7]">
                        <div className="w-[41.9px] h-[41.9px] flex-shrink-0 flex flex-row justify-center items-center rounded-[8.7px] bg-white text-[#223f7f] icon-wrap-light-in-dark">
                           <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.9535 18.3107V16.5665C13.9535 15.6413 13.5859 14.754 12.9317 14.0998C12.2775 13.4457 11.3903 13.0781 10.4651 13.0781H5.23252C4.30734 13.0781 3.42006 13.4457 2.76586 14.0998C2.11167 14.754 1.74414 15.6413 1.74414 16.5665V18.3107" stroke="#223F7F" stroke-width="1.74419" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.9534 2.72656C14.7014 2.92049 15.3639 3.35732 15.8368 3.96848C16.3097 4.57964 16.5663 5.33054 16.5663 6.10331C16.5663 6.87608 16.3097 7.62698 15.8368 8.23814C15.3639 8.84931 14.7014 9.28613 13.9534 9.48006" stroke="#223F7F" stroke-width="1.74419" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M19.1861 18.3145V16.5703C19.1855 15.7974 18.9283 15.0466 18.4547 14.4357C17.9812 13.8248 17.3182 13.3885 16.5698 13.1953" stroke="#223F7F" stroke-width="1.74419" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M7.84873 9.59394C9.77531 9.59394 11.3371 8.03214 11.3371 6.10556C11.3371 4.17899 9.77531 2.61719 7.84873 2.61719C5.92215 2.61719 4.36035 4.17899 4.36035 6.10556C4.36035 8.03214 5.92215 9.59394 7.84873 9.59394Z" stroke="#223F7F" stroke-width="1.74419" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                        </div>
                        <h3 className={`${T.font.family} font-medium text-[1.125rem] text-[#223f7f] text-left w-full`}>Collaborative</h3>
                        <p className={`${T.font.family} font-normal text-[0.875rem] text-[#191919] leading-[1.43] text-justify hyphens-auto [text-wrap:pretty]`}>Working together across disciplines and institutional boundaries</p>
                    </div>
                    <div className="w-full sm:max-w-[280px] lg:w-[246.5px] min-h-[140px] sm:min-h-[167.9px] grow-0 flex flex-col justify-start items-start gap-2 sm:gap-3 p-4 sm:p-5 rounded-[10px] sm:rounded-xl bg-[#eef2f7]">
                        <div className="w-[41.9px] h-[41.9px] flex-shrink-0 flex flex-row justify-center items-center rounded-[8.7px] bg-white text-[#223f7f] icon-wrap-light-in-dark">
                           <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.9534 6.10156H19.1859V11.3341" stroke="#223F7F" stroke-width="1.74419" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M19.186 6.10156L11.7732 13.5144L7.41275 9.15389L1.74414 14.8225" stroke="#223F7F" stroke-width="1.74419" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                        </div>
                        <h3 className={`${T.font.family} font-medium text-[1.125rem] text-[#223f7f] text-left w-full`}>Forward-Thinking</h3>
                        <p className={`${T.font.family} font-normal text-[0.875rem] text-[#191919] leading-[1.43] text-justify hyphens-auto [text-wrap:pretty]`}>Anticipating future challenges and advancing innovative solutions</p>
                    </div>
                    <div className="w-full sm:max-w-[280px] lg:w-[246.5px] min-h-[140px] sm:min-h-[167.9px] grow-0 flex flex-col justify-start items-start gap-2 sm:gap-3 p-4 sm:p-5 rounded-[10px] sm:rounded-xl bg-[#eef2f7]">
                        <div className="w-[41.9px] h-[41.9px] flex-shrink-0 flex flex-row justify-center items-center rounded-[8.7px] bg-white text-[#223f7f] icon-wrap-light-in-dark">
                          <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.74414 8.27936C1.74416 7.30889 2.03855 6.36126 2.58844 5.56162C3.13833 4.76198 3.91785 4.14795 4.82404 3.80063C5.73022 3.45331 6.72045 3.38904 7.66393 3.61631C8.60741 3.84357 9.45975 4.35169 10.1084 5.07354C10.1541 5.12239 10.2093 5.16133 10.2707 5.18796C10.332 5.21458 10.3982 5.22832 10.4651 5.22832C10.532 5.22832 10.5981 5.21458 10.6595 5.18796C10.7209 5.16133 10.7761 5.12239 10.8218 5.07354C11.4684 4.347 12.3209 3.83461 13.2659 3.60458C14.2109 3.37455 15.2036 3.43779 16.1118 3.78588C17.02 4.13396 17.8006 4.75038 18.3498 5.5531C18.899 6.35582 19.1907 7.30676 19.186 8.27936C19.186 10.2765 17.8779 11.7677 16.5697 13.0759L11.7802 17.7093C11.6177 17.8959 11.4173 18.0459 11.1925 18.1491C10.9676 18.2524 10.7233 18.3066 10.4758 18.3081C10.2283 18.3097 9.98338 18.2586 9.75719 18.1582C9.53101 18.0578 9.32877 17.9104 9.16392 17.7259L4.36042 13.0759C3.05228 11.7677 1.74414 10.2852 1.74414 8.27936Z" stroke="#223F7F" stroke-width="1.74419" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                        </div>
                        <h3 className={`${T.font.family} font-medium text-[1.125rem] text-[#223f7f] text-left w-full`}>People-Centered</h3>
                        <p className={`${T.font.family} font-normal text-[0.875rem] text-[#191919] leading-[1.43] text-justify hyphens-auto [text-wrap:pretty]`}>Prioritizing wellbeing, professional growth, and academic development</p>
                    </div>
                </div>
            </div>
        </PageSection>
    );
};

export default LeadershipGovernance;
