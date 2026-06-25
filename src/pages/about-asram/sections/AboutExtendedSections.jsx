import React from "react";
import NursingDocSection from "@/components/nursing/NursingDocSection";
import { ABOUT, HOME } from "@/data/nursingWebsiteContent";
function DeansMessage() {
  const d = ABOUT.deanMessage;
  return (
    <NursingDocSection
      id="deans-message"
      eyebrow="Leadership"
      title="Dean's Message"
      intro={d.greeting}
      paragraphs={[...d.paragraphs, "Warm Regards,", d.name, d.title]}
      bg="bg-[#EEF2F7]"
    />
  );
}

export default function AboutExtendedSections() {
  const a = ABOUT;

  return (
    <>
      <NursingDocSection
        id="institutional-goals"
        eyebrow="About"
        title="Goals"
        bullets={a.goals}
        bg="bg-white"
      />

      <DeansMessage />

      <NursingDocSection
        id="institutional-highlights"
        eyebrow="About"
        title="Institutional Highlights"
        bullets={HOME.institutionalHighlights}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="basic-approvals"
        eyebrow="Recognition"
        title="Basic Approvals & Recognitions"
        intro="ASRAM College of Nursing is approved and recognized by the following statutory and regulatory authorities:"
        bullets={a.approvals}
        subsections={[
          { title: "Programmes Offered", bullets: a.programmesOffered },
          { title: "M.Sc. Nursing Specialities", bullets: a.mscSpecialities },
        ]}
        footerNote="Professionally scanned approval, recognition, and affiliation documents will be uploaded separately on the website."
        bg="bg-white"
      />

      <NursingDocSection
        id="infrastructure-summary"
        eyebrow="Campus"
        title="Infrastructure Summary"
        intro={a.infrastructureSummary.intro}
        subsections={[
          { title: "Academic Infrastructure", bullets: a.infrastructureSummary.academic },
          { title: "Library Facilities", paragraphs: [a.infrastructureSummary.library] },
          { title: "Student Support Facilities", bullets: a.infrastructureSummary.studentSupport },
        ]}
        footerNote={a.infrastructureSummary.footer}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="clinical-facilities"
        eyebrow="Clinical"
        title="Clinical Facilities Summary"
        intro={a.clinicalFacilities.intro}
        subsections={[
          { title: "Clinical Exposure Areas", bullets: a.clinicalFacilities.exposure },
          { title: "Clinical Learning Advantages", bullets: a.clinicalFacilities.advantages },
        ]}
        footerNote={a.clinicalFacilities.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="rankings-accreditations"
        eyebrow="Quality"
        title="Rankings & Accreditations"
        paragraphs={a.rankings.paragraphs}
        footerNote={a.rankings.footer}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="school-organogram"
        eyebrow="Governance"
        title="School Organogram"
        intro={a.organogram.intro}
        subsections={[{ title: "Organizational Structure", bullets: a.organogram.structure }]}
        footerNote={a.organogram.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="academic-governance"
        eyebrow="Governance"
        title="Academic Governance & Board Meetings"
        intro={a.academicGovernance.intro}
        paragraphs={[a.academicGovernance.p2]}
        subsections={[
          { title: "Meeting Participants", bullets: a.academicGovernance.participants },
          { title: "Meeting Focus Areas", bullets: a.academicGovernance.focus },
        ]}
        footerNote={a.academicGovernance.footer}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="development-plan"
        eyebrow="Institution"
        title="Institutional Development Plan"
        intro={a.developmentPlan.intro}
        bullets={a.developmentPlan.focus}
        footerNote={a.developmentPlan.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="annual-report"
        eyebrow="Reports"
        title="Annual Report"
        intro={a.annualReport.intro}
        subsections={[{ title: "Annual Report Highlights", bullets: a.annualReport.highlights }]}
        footerNote={a.annualReport.footer}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="parent-teacher-association"
        eyebrow="Community"
        title="Parent Teacher Association (PTA)"
        intro={a.pta.intro}
        subsections={[{ title: "PTA Platform", bullets: a.pta.platform }]}
        footerNote={a.pta.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="duties-responsibilities"
        eyebrow="Institution"
        title="Duties & Responsibilities"
        intro={a.duties.intro}
        subsections={[
          { title: "Academic Responsibilities", bullets: a.duties.academic },
          { title: "Administrative Responsibilities", bullets: a.duties.administrative },
          { title: "Clinical Responsibilities", bullets: a.duties.clinical },
          { title: "Student Responsibilities", bullets: a.duties.student },
        ]}
        footerNote={a.duties.footer}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="alumni-association"
        eyebrow="Alumni"
        title="Alumni Association"
        intro={a.alumni.intro}
        subsections={[
          { title: "Objectives of Alumni Association", bullets: a.alumni.objectives },
          { title: "Alumni Activities", bullets: a.alumni.activities },
          {
            title: "Alumni Achievements",
            intro: a.alumni.achievementsIntro,
            bullets: a.alumni.achievements,
          },
        ]}
        footerNote={a.alumni.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="collaborations"
        eyebrow="Partnerships"
        title="National / International Collaborations"
        intro={a.collaborations.intro}
        subsections={[{ title: "Collaborative Activities", bullets: a.collaborations.activities }]}
        bg="bg-[#EEF2F7]"
      />
    </>
  );
}
