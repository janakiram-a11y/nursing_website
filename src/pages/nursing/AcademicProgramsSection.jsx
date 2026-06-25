
import PageSection from "@/features/common/layout/PageContainer";   // ✅ FIXED
import { T } from "@/theme";
import InfoCard from "@/features/common/cards/InfoCard";

const IconMedical = "/assets/icons/MedicalIcon.svg";
const IconArtFacilities = "/assets/icons/IconArtFacilities.svg";
const IconAccredited = "/assets/icons/IconAccredited.svg";

export default function AcademicProgramsSection({
  programs,
  iconBg,
  cardBg,
  ctafontweight,
  badgeBg,
  badgeClassName,
  titleColor,
  iconFilter, // To control icon color (invert brightness-0 for white, none for colored)
  heading = "Academic Programs"
}) {
  const defaultPrograms = [
    {
      icon: (
        <img
          src={IconMedical}
          className="w-[28px] h-[28px] invert brightness-0"
          alt=""
        />
      ),
      title: "B.Sc. Nursing",
      years: "4 Years Full-Time",
      seats: "250 Seats",
      description:
        "A four-year undergraduate programme integrating theoretical instruction, practical training, simulation-based learning, and clinical postings to prepare students as skilled nursing professionals capable of delivering quality healthcare across hospital and community settings.",
    },
    {
      icon: (<img src={IconArtFacilities} className="w-[28px] h-[28px]" alt="" />),
      title: "Post Basic B.Sc. Nursing",
      years: "2 Years Full-Time",
      seats: "60 Seats",
      description:
        "A two-year degree programme for registered GNM professionals seeking advanced academic qualification, professional growth, leadership development, and expanded career opportunities in nursing.",
    },
    {
      icon: (<img src={IconAccredited} className="w-[28px] h-[28px]" alt="" />),
      title: "M.Sc. Nursing",
      years: "2 Years Full-Time",
      seats: "25 Seats",
      description:
        "A postgraduate programme developing advanced clinical specialists across five specializations: Medical Surgical Nursing, Obstetrics & Gynecological Nursing, Community Health Nursing, Child Health Nursing, and Mental Health Nursing.",
    },
  ];

  const data = programs || defaultPrograms;

  return (
    <PageSection bg={T.bg.white} paddingClass="py-[80px]">

      {/* ========================= HEADING ========================= */}
      <h2
        className={`
    ${T.font.family}
    ${T.font.weight.bold}
    text-[#223F7F]

    /* MOBILE – strong but compact */
    text-[1.75rem] leading-[1.75rem] tracking-[-0.2px]

    /* TABLET */
    sm:text-[1.75rem] sm:leading-[2.125rem]

    /* DESKTOP – unchanged */
    md:text-[2.25rem] md:leading-[3rem]

    mb-[28px] sm:mb-[36px] md:mb-[52px]
  `}
      >
        {heading}
      </h2>


      {/* ========================= CARDS GRID ========================= */}
      <div
        className="
          grid 
          grid-cols-1
          gap-[24px]
          
          sm:grid-cols-2
          md:gap-[26px]

          lg:grid-cols-3
          lg:gap-[30px]
          
          w-full
        "
      >
        {data.map((p, i) => (
          <InfoCard
            key={i}
            {...p}
            variant="program"
            ctafontweight={ctafontweight}
            className="w-full max-w-none"
            iconBg={iconBg}
            cardBg={cardBg}
            badgeBg={badgeBg}
            badgeClassName={badgeClassName || "h-[36px] px-[20px]"}
          />
        ))}
      </div>

    </PageSection>
  );
}
