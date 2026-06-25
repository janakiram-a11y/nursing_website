import React from "react";
import { T } from "@/theme";

const studentExpMain = "/assets/nursing/studentexp.png";
import InfoCard from "@/features/common/cards/InfoCard";
import PageSection from "@/features/common/layout/PageContainer";

const IconPublicHealth = "/assets/icons/IconPublicHealth.svg";
const IconPracticalLearning = "/assets/icons/IconPracticalLearning.svg";
const IconExtraCurricular = "/assets/icons/IconExtraCurricular.svg";
const IconAmenities = "/assets/icons/IconAmenities.svg";

export default function StudentExperience({
  data,
  iconBg,
  cardBg,
  iconContainerClassName,
  titleColor,
  cardBorder,
  titleClassName = "min-h-[54px]",
  // Content Props with Nursing Defaults
  imageSrc = studentExpMain,
  heading = "Student Experience",
  subHeading = "Comprehensive Learning Environment",
  description = [
    "At ASRAM School of Nursing, we prioritize creating an environment where students can thrive academically, professionally, and personally. Our approach combines rigorous academics with practical exposure and holistic development.",
    "At ASRAM School of Nursing, we prioritize creating an environment where students can thrive academically, professionally, and personally. Our approach combines rigorous academics with practical exposure and holistic development."
  ]
}) {
  const defaultFeatures = [
    {
      icon: (<img src={IconPublicHealth} className="w-[24px] h-[24px]" alt="" />),
      title: "Favorable Faculty Ratio",
      desc: "+56 faculty for ~377 students ensures personalized attention and mentoring",
    },
    {
      icon: (<img src={IconPracticalLearning} className="w-[24px] h-[24px]" alt="" />
      ),
      title: "Practical Learning",
      desc: "Simulation, skills labs, clinical rotations, case discussions, and hands-on training",
    },
    {
      icon: (<img src={IconExtraCurricular} className="w-[24px] h-[24px]" alt="" />
      ),
      title: "Extra-Curricular Activities",
      desc: "Workshops, seminars, case-presentations, academic clubs, and competitive events",
    },
    {
      icon: (<img src={IconAmenities} className="w-[24px] h-[24px]" alt="" />
      ),
      title: "Modern Amenities",
      desc: "Hostels, transport, WiFi connectivity, campus safety, and comprehensive support",
    },
  ];

  const features = data || defaultFeatures;

  return (
    <PageSection bg="bg-[#FFF]" paddingClass="py-[60px] md:py-[80px]">
      {/* Heading */}
      <div className="flex flex-col gap-[8px] w-full mb-[32px] md:mb-[40px]">
        <h2 className="font-montserrat font-bold text-[1.75rem] md:text-[2rem] lg:text-[2.25rem] leading-[2.375rem] md:leading-[2.75rem] lg:leading-[3rem] text-[#223F7F]">
          {heading}
        </h2>
      </div>

      {/* Top — Image + Content */}
      <div className="flex flex-col lg:flex-row gap-[30px] lg:gap-[40px] items-start mb-[60px] w-full mx-auto">
        {/* Left: Image */}
        <div className="w-full lg:flex-1">
          <img
            src={imageSrc}
            alt={heading}
            className="w-full h-auto lg:h-[361px] block object-cover rounded-[8px]"
          />
        </div>

        {/* Right: Content */}
        <div className="w-full lg:flex-1 flex flex-col items-start gap-[12px] md:gap-[16px]">
          <h4 className="font-montserrat font-semibold text-[1.5rem] md:text-[1.75rem] lg:text-[1.75rem] leading-[2rem] md:leading-[2.375rem] lg:leading-[2.625rem] text-[#223F7F] max-w-full m-0 whitespace-normal">
            {subHeading}
          </h4>

          <div className="flex flex-col gap-[16px] md:gap-[20px] w-full">
            {Array.isArray(description) ? (
              description.map((para, idx) => (
                <p key={idx} className={`${T.typography.sectionBody} m-0`}>
                  {para}
                </p>
              ))
            ) : (
              <p className={`${T.typography.sectionBody} m-0`}>
                {description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom — 4 Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[20px] xl:gap-x-[20px] xl:gap-y-[20px] w-full justify-items-center xl:justify-items-stretch">
        {features.map((item, i) => (
          <InfoCard
            key={i}
            icon={item.icon}
            title={item.title}
            description={item.desc}
            variant="studentExperience"
            iconBg={iconBg}
            cardBg={cardBg}
            iconContainerClassName={iconContainerClassName}
            titleColor={titleColor}
            cardBorder={cardBorder}
            titleClassName={titleClassName}
            borderRadius="8px"
            className="min-h-[270px]"
          />
        ))}
      </div>
    </PageSection>
  );
}
