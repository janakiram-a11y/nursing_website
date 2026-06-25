import React from "react";
import InfoCard from "@/features/common/cards/InfoCard";
import PageSection from "@/features/common/layout/PageContainer";

const IconCareerReady = "/assets/icons/IconCareerReady.svg";
const IconHeartCare = "/assets/icons/IconHeartCare.svg";
const IconAccredited = "/assets/icons/IconAccredited.svg";

export default function VisionMissionSection({
  data,
  iconBg,
  cardBg,
  iconContainerClassName,
  heading = "Vision, Mission & Values"
}) {
  const defaultVmv = [
    {
      icon: <img src={IconCareerReady} className="w-[28px] h-[28px]" alt="" />,
      title: "Vision",
      description:
        "To evolve into a premier institution of nursing education that cultivates skilled, ethical, compassionate nursing professionals capable of meeting national and global health care demands.",
    },
    {
      icon: <img src={IconHeartCare} className="w-[28px] h-[28px]" alt="" />,
      title: "Mission",
      description:
        "To evolve into a premier institution of nursing education that cultivates skilled, ethical, compassionate nursing professionals capable of meeting national and global health care demands.",
    },
    {
      icon: <img src={IconAccredited} className="w-[28px] h-[28px]" alt="" />,
      title: "Values",
      description:
        "Compassion, excellence, integrity, service, innovation—students are trained not only in technical proficiency but also in ethical and patient-centered care.",
    },
  ];

  const vmv = data || defaultVmv;

  return (
    <PageSection
      bg="bg-[#EEF2F7]"
      paddingClass="py-[80px]"
    >
      {/* Heading */}
      <h2
        className="
          font-montserrat
          font-bold
          text-[1.75rem]
          leading-[2.25rem]
          sm:text-[2rem]
          sm:leading-[2.625rem]
          lg:text-[2.25rem]
          lg:leading-[3rem]
          mb-[32px]
          md:mb-[40px]
          text-[#223F7F]
          w-full
        "
      >
        {heading}
      </h2>

      {/* Cards Grid */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3

          gap-[30px]

          w-full
        "
      >
        {vmv.map((item, index) => (
          <InfoCard
            key={index}
            {...item}
            variant="vmv"
            className="w-full max-w-none h-full"
            iconBg={iconBg}
            cardBg={cardBg}
            iconContainerClassName={iconContainerClassName}
            cardBorder="none"
          />
        ))}
      </div>
    </PageSection>
  );
}
