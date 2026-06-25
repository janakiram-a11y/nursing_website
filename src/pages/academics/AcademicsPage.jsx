import React, { lazy, Suspense, useLayoutEffect } from "react";
import LoadingScreen from "@/components/loader/LoadingScreen";
import ProgramsOffered from "./ProgramsOffered";
import { useNursingOfferedPrograms } from "./useNursingOfferedPrograms";
import NursingCareerSection from "./NursingCareerSection";
import WhyChooseNursingSchool from "./WhyChooseNursingSchool";
import ExperienceDrivenEducation from "./ExperienceDrivenEducation";
// import NursingAdmissionsSection from "./NursingAdmissionsSection";
import StudentVoices from "./StudentVoices";
import FinancialAidScholarships from "./FinancialAidScholarships";
import JoinOurNursingCommunity from "./JoiningNursingCommunity";
import AcademicsExtendedSections from "./AcademicsExtendedSections";
const heroBg = "/assets/academics/asramacademicsbanner.png";
import { useHero } from "@/context/HeroContext";
import TypedText from "@/components/common/TypedText";
import { useAccessibility } from "@/context/AccessibilityContext";

const AcademicsPage = () => {
  const { setHero, hideHero } = useHero();
  const accessibility = useAccessibility();
  const nursingOfferedPrograms = useNursingOfferedPrograms();

  const transparenttiltIconConfig = {
    primary: "#008C8C1A", // 10% Teal for Background
    secondary: "#223F7F", // Medical Blue
    primaryTransparent: "#008C8C1A", // 10% Teal
    iconFilter: "brightness(0) saturate(100%) invert(29%) sepia(91%) saturate(1883%) hue-rotate(162deg) brightness(94%) contrast(103%)", // #008C8C (Teal)
    textMuted: "#6b7280",
    ctaButtonBg: "#223F7F",
    bulletColor: "#008C8C", // Solid Teal for bullets
    useNewStatsGrid: true,
  };

  useLayoutEffect(() => {
    setHero({
      title: (
        <TypedText
          text="Build a Career in Healthcare"
          className="font-montserrat font-bold text-[2rem] md:text-[2.5rem] leading-[1.2] text-white"
        />
      ),
      bgImage: heroBg,
      isVisible: true,
      heightClass: "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]", // 80% height
      heroCollapseOnScroll: false,
      children: (
        <>
          <p className="font-montserrat font-medium text-[1rem] md:text-[1.375rem] leading-[1.4] text-white max-w-[520px] mb-6">
            Nursing programmes at ASRAM College of Nursing integrate theoretical instruction, practical and clinical training, simulation-based learning, and community health exposure as per INC and university regulations.
          </p>
        </>
      ),
    });
    return () => hideHero();
  }, [setHero, hideHero]);

  // -------------------------------------------------------------------------
  // STATS DATA (Shape Your Career in Nursing)
  // -------------------------------------------------------------------------
  const IconExcellence = "/assets/icons/IconExcellence.svg";
  const IconActiveStudents = "/assets/icons/IconActiveStudents.svg";
  const IconPlacementSuccess = "/assets/icons/IconPlacementSuccess.svg";
  const IconApprovedPrograms = "/assets/icons/IconApprovedPrograms.svg";

  const nursingStats = [
    {
      icon: IconExcellence,
      value: "20+",
      label: "Years of Excellence",
    },
    {
      icon: IconActiveStudents,
      value: "377+",
      label: "Active Students",
    },
    {
      icon: IconPlacementSuccess,
      value: "95%",
      label: "Placement Success",
    },
    {
      icon: IconApprovedPrograms,
      value: "INC",
      label: "Approved Programs",
    },
  ];

  return (
    <div
        className="asram-content-wrapper sectioned-page"
      data-scale={accessibility?.fontScale ?? 1}
      style={accessibility ? { "--cancercare-scale": accessibility.fontScale } : undefined}
    >
      <ProgramsOffered programs={nursingOfferedPrograms} />
      {/* <NursingCareerSection
        title="Shape Your Career in Nursing"
        stats={nursingStats}
      /> */}

      <WhyChooseNursingSchool
        theme={{
          iconFilter: "brightness(0) saturate(100%) invert(29%) sepia(91%) saturate(1883%) hue-rotate(162deg) brightness(94%) contrast(103%)",
          tagTextColor: "#223F7F"
        }}
      />

      {/* <ExperienceDrivenEducation
        content={{
          title: "Experience-Driven Education",
          paragraph: "At ASRAM, medical education is grounded in real clinical practice. Students learn through ward rounds, supervised procedures, case discussions, and hospital-based research that translate directly to professional competence.",
          bullets: [
            "20+ years of educational excellence in nursing",
            "Graduates serving in top hospitals across India",
            "Strong alumni network and mentorship programs",
          ],
          stats: [
            { value: "100+", label: "B.Sc Seats" },
            { value: "60+", label: "GNM Seats" },
            { value: "30+", label: "M.Sc Seats" },
            { value: "56+", label: "Faculty Members" },
          ],
        }}
      /> */}

      {/*
        Legacy admissions summary — full document-sourced content is on /admissions.
      <NursingAdmissionsSection
        theme={{ secondary: "#223F7F", ctaButtonBg: "#223F7F" }}
        readyToApplyDesc={<>...</>}
      />
      */}
      {/* <StudentVoices /> */}
      <FinancialAidScholarships theme={transparenttiltIconConfig} />
      <AcademicsExtendedSections />
      <JoinOurNursingCommunity />
    </div>
  );
};

export default AcademicsPage;
