import React, { useLayoutEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useHero } from "@/context/HeroContext";
import NursingProgramHero from "./NursingProgramHero";
import NursingProgramContent from "./NursingProgramContent";
import { getNursingProgramBySlug } from "@/data/nursingPrograms";

const HERO_FALLBACK = "/assets/programhero.png";

const prettify = (slug) =>
  String(slug || "")
    .split("-")
    .map((s) => (s ? s[0].toUpperCase() + s.slice(1) : s))
    .join(" ");

const defaultCurriculum = (years = "4 Years") => [
  { phase: "Phase I", title: "Foundation", duration: "Semester 1", items: ["Core nursing sciences", "English and communication"] },
  { phase: "Phase II", title: "Core Nursing", duration: "Semester 2-4", items: ["Medical-surgical nursing", "Community health nursing"] },
  { phase: "Phase III", title: "Advanced Practice", duration: "Semester 5-7", items: ["Specialty nursing areas", "Evidence-based practice"] },
  { phase: "Phase IV", title: "Internship / Thesis", duration: years, items: ["Clinical posting", "Project / dissertation work"] },
];

const NursingProgramDynamicPage = () => {
  const { slug = "" } = useParams();
  const { hideHero } = useHero();
  const program = useMemo(() => getNursingProgramBySlug(slug), [slug]);

  useLayoutEffect(() => {
    hideHero();
    return () => hideHero();
  }, [hideHero, slug]);

  const title = program?.title || prettify(slug);
  const heroTitle = program?.heroTitle || title;

  return (
    <>
      <NursingProgramHero
        image={program?.heroImageUrl || HERO_FALLBACK}
        title={heroTitle}
        heroCollapseOnScroll={true}
      />
      <NursingProgramContent
        introTitle={heroTitle}
        introDesc={program?.description || ""}
        introDesc2={program?.descriptionExtra || ""}
        statCards={[
          { title: program?.years || "Program Duration", sub: "Course Duration" },
          { title: program?.seats || "As per norms", sub: "Intake / Seats" },
          { title: "INC Guidelines", sub: "Regulatory Aligned" },
          { title: "Clinical Training", sub: "Hospital Exposure" },
        ]}
        showCurriculum={Boolean(program?.curriculumPhases?.length) || true}
        curriculumPhases={program?.curriculumPhases?.length ? program.curriculumPhases : defaultCurriculum(program?.years)}
        eligibility={program?.eligibility || null}
        courseHighlights={program?.highlights || program?.courseHighlights || []}
        programmeOutcomes={program?.programmeOutcomes || []}
        infrastructureItems={program?.infrastructureItems || []}
        admissionSteps={program?.admissionSteps || []}
        faqs={program?.faqs || []}
        theme={{
          accent: "#223F7F",
          heading: "#223F7F",
          noteBg: "rgba(34,63,127,0.06)",
          noteBorder: "#223F7F",
          curriculumAccent: "#008C8C",
        }}
      />
    </>
  );
};

export default NursingProgramDynamicPage;
