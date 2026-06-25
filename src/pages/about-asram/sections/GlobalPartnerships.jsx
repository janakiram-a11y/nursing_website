import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
const PartnershipImg = "/assets/about/globalpartnership.png";

const IconGlobeBlue = "/assets/icons/IconGlobeBlue.svg";
const IconShieldLink = "/assets/icons/IconShieldLink.svg";
const IconTrendUpBlue = "/assets/icons/IconTrendUpBlue.svg";
const IconGradCapBlue = "/assets/icons/IconGradCapBlue.svg";
const IconBuildingBlue = "/assets/icons/IconBuildingBlue.svg";
const IconLightbulbBlue = "/assets/icons/IconLightbulbBlue.svg";
const GlobalPartnerships = () => {
  const topList = [
    {
      title: "Partner Institutions",
      desc: "Collaborating with leading medical schools and research centers ",
      icon: IconGlobeBlue
    },
    {
      title: "Student Exchange Programs",
      desc: "Enabling learning experiences and meaningful cultural exchanges",
      icon: IconShieldLink
    },
    {
      title: "Joint Research Initiatives",
      desc: "Collaborative research programs addressing critical healthcare challenges",
      icon: IconTrendUpBlue
    }
  ];

  const cards = [
    {
      title: "Academic Partners",
      icon: IconGradCapBlue,
      desc: "Leading universities and medical schools collaborating to share knowledge and academic expertise",
      list: ["Joint degree programs", "Faculty exchange initiatives", "Curriculum development collaborations"]
    },
    {
      title: "Healthcare Organizations",
      icon: IconBuildingBlue,
      desc: "Hospitals and healthcare systems partnering to advance clinical excellence and patient care",
      list: ["Clinical training sites", "Best practice exchange", "Quality improvement initiatives"]
    },
    {
      title: "Research Institutions",
      icon: IconLightbulbBlue,
      desc: "Centers of excellence collaborating to drive innovation and progress in medical research",
      list: ["Collaborative research programs", "Resource sharing initiatives", "Technology transfer partnerships"]
    },
  ];


  return (
    <PageSection bg="bg-white" paddingClass="py-8 sm:py-12 md:py-[60px] lg:py-[80px]">
      {/* Heading */}
      <h1 className={`${T.font.family} font-bold text-[1.375rem] sm:text-[1.75rem] md:text-[2.625rem] text-[#223F7F] mb-6 sm:mb-[40px]`}>
        {"Partnerships & Collaborations"}
      </h1>

      {/* Image + Content */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-[24px] lg:gap-[40px] mb-6 sm:mb-8 md:mb-[30px] lg:mb-[40px] items-stretch w-full">
        {/* Image */}
        <div className="w-full lg:flex-1 flex-shrink-0 min-w-0">
          <img
            src={PartnershipImg}
            alt="International Collaboration"
            className="w-full h-auto block rounded-[8px] sm:rounded-none"
          />
        </div>

        {/* Text */}
        <div className="w-full lg:flex-1 flex flex-col justify-start gap-4 sm:gap-6 md:gap-[30px] min-w-0">
          <div>
            <h2 className={`${T.font.family} font-semibold text-[1.125rem] sm:text-[1.375rem] text-[#223F7F] mb-3 sm:mb-4`}>
              {"Collaboration Activities"}
            </h2>

            <p className={`${T.font.family} font-regular text-[1rem] sm:text-[1.125rem] text-[#191919BF] leading-[1.5rem] sm:leading-[1.625rem] mb-4 sm:mb-5 lg:mb-0 text-justify hyphens-auto [text-wrap:pretty]`}>
              {"ASRAM maintains strategic partnerships with leading medical institutions, promoting knowledge exchange, joint research initiatives, and collaborative academic programs."}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:gap-[12px]">
            {topList.map((item, idx) => (
              <div key={idx} className="flex gap-3 sm:gap-[16px]">
                <div className="flex-shrink-0 text-[#223F7F] mt-1">
                  <img src={item.icon} className="w-[18px] h-[18px] sm:w-[21px] sm:h-[21px]" alt="" />
                </div>
                <div className="min-w-0">
                  <h4 className={`${T.font.family} font-bold text-[0.875rem] sm:text-[1rem] text-[#223F7F] mb-1`}>
                    {item.title}
                  </h4>
                  <p className={`${T.font.family} text-[0.8125rem] sm:text-[0.875rem] text-[#4B5563] leading-[1.4]`}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-[28px]">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-[#EEF2F7] p-4 sm:p-6 md:p-[24px] rounded-[8px] sm:rounded-[10px] border border-[rgba(7,7,7,0.2)] flex flex-col items-start h-full min-w-0"
          >
            <div className="w-[44px] h-[44px] sm:w-[49px] sm:h-[49px] bg-white rounded-[11.15px] flex items-center justify-center mb-3 sm:mb-[16px] border border-[rgba(0,0,0,0.05)] shrink-0">
              <img src={card.icon} className="w-[28px] h-[28px] sm:w-[35px] sm:h-[35px]" alt="" />
            </div>

            <h4 className={`${T.font.family} font-medium text-[1.125rem] sm:text-[1.25rem] text-[#223F7F] mb-2 sm:mb-[8px]`}>
              {card.title}
            </h4>

            <p className={`${T.font.family} text-[1rem] sm:text-[1.125rem] text-[#191919] leading-[1.5rem] sm:leading-[1.625rem] mb-4 sm:mb-[20px] text-justify hyphens-auto [text-wrap:pretty]`}>
              {card.desc}
            </p>

            <ul className="space-y-2 sm:space-y-[8px] mt-auto">
              {card.list.map((li, i) => (
                <li key={i} className={`${T.font.family} font-regular leading-[1.25rem] text-[0.8125rem] sm:text-[0.875rem] text-[#6B6B6B] flex items-center gap-2`}>
                  <span className="w-[4px] h-[4px] bg-[#9CA3AF] rounded-full" />
                  {li}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PageSection>
  );
};

export default GlobalPartnerships;
