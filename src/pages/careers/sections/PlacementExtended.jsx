import React from "react";
import NursingDocSection from "@/components/nursing/NursingDocSection";
import { PLACEMENT } from "@/data/nursingWebsiteContent";

export default function PlacementExtended() {
  const p = PLACEMENT;
  return (
    <>
      <NursingDocSection
        title="Placement & Career Guidance Cell"
        intro={p.intro}
        subsections={[
          { title: "Objectives of Placement Cell", bullets: p.objectives },
          { title: "Placement Activities", bullets: p.activities },
        ]}
        bg="bg-white"
      />

      <NursingDocSection
        id="placement-opportunities"
        title="Placement Opportunities"
        intro="Graduates have excellent career opportunities in healthcare institutions, educational organizations, research centres, and public health sectors in India and abroad."
        subsections={[
          { title: "Hospital & Healthcare Industry", bullets: p.hospitalOpportunities },
          { title: "Academic & Educational Institutions", bullets: p.academicRoles },
          { title: "Other Career Opportunities", bullets: p.otherCareers },
          { title: "Higher Education Opportunities", bullets: p.higherEducation },
        ]}
        bg="bg-[#EEF2F7]"
      />
    </>
  );
}
