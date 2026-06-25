import React from "react";
import NursingDocSection from "@/components/nursing/NursingDocSection";
import { ADMISSIONS } from "@/data/nursingWebsiteContent";
import FeeStructureSection from "./FeeStructureSection";

export default function AdmissionsDocSections() {
  const a = ADMISSIONS;
  return (
    <>
      <NursingDocSection
        id="admission-process"
        eyebrow="Admissions"
        title="Admission Process"
        intro={a.processIntro}
        bullets={a.procedure}
        bg="bg-white"
        paddingClass="py-[60px] md:py-[80px]"
      />

      <NursingDocSection
        id="programmes-offered"
        eyebrow="Programmes"
        title="Programmes Offered"
        subsections={[
          { title: "Undergraduate Programmes", bullets: a.programmes.ug },
          { title: "Postgraduate Programme", bullets: a.programmes.pg },
          {
            title: "Certificate Programmes",
            intro: a.certificateProgrammes,
            bullets: a.programmes.certificates,
          },
        ]}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="admission-documents"
        eyebrow="Documents"
        title="Admission Document List"
        intro="Candidates seeking admission into undergraduate programmes should submit the following documents at the time of admission:"
        bullets={a.mandatoryDocuments}
        footerNote={a.documentsNote}
        bg="bg-white"
      />

      <FeeStructureSection bg="bg-white" />

      <NursingDocSection
        id="prospectus"
        eyebrow="Admissions"
        title="Prospectus Document"
        intro={a.prospectus}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="cancellation-policies"
        eyebrow="Admissions"
        title="Cancellation Policies"
        intro={a.cancellation.intro}
        bullets={a.cancellation.requirements}
        footerNote={a.cancellation.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="admission-faqs"
        eyebrow="FAQs"
        title="Admission FAQ's"
        faqs={a.faqs}
        bg="bg-white"
      />
    </>
  );
}
