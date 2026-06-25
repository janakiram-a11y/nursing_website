import React from "react";
import NursingDocSection from "@/components/nursing/NursingDocSection";
import { ACADEMICS } from "@/data/nursingWebsiteContent";

export default function AcademicsExtendedSections() {
  const ac = ACADEMICS;

  return (
    <>
      <NursingDocSection
        id="syllabus"
        eyebrow="Academics"
        title="Syllabus of All Programmes Offered"
        intro={ac.syllabus.intro}
        subsections={[
          {
            title: "Programmes",
            bullets: ["B.Sc. Nursing", "Post Basic B.Sc. Nursing", "M.Sc. Nursing"],
          },
          { title: "Curriculum Integrates", bullets: ac.syllabus.integrates },
        ]}
        footerNote={ac.syllabus.footer}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="academic-calendar"
        eyebrow="Academics"
        title="Academic Calendar for All Programmes / Batches"
        intro={ac.academicCalendar.intro}
        subsections={[
          { title: "Academic Calendar Includes", bullets: ac.academicCalendar.includes },
          { title: "Separate Calendars Maintained For", bullets: ac.academicCalendar.programmes },
        ]}
        footerNote={ac.academicCalendar.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="timetables"
        eyebrow="Academics"
        title="Timetables for Each Programme / Batch"
        intro={ac.timetables.intro}
        subsections={[
          { title: "Timetables Include", bullets: ac.timetables.includes },
          { title: "Programmes", bullets: ac.academicCalendar.programmes },
        ]}
        footerNote={ac.timetables.footer}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="academic-awards"
        eyebrow="Academics"
        title="Academic Awards & Achievements"
        intro={ac.awards.intro}
        subsections={[
          { title: "Student Achievements", bullets: ac.awards.student },
          { title: "Faculty Achievements", bullets: ac.awards.faculty },
        ]}
        footerNote={ac.awards.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="holidays"
        eyebrow="Academics"
        title="List of Holidays"
        intro={ac.holidays.intro}
        bullets={ac.holidays.includes}
        footerNote={ac.holidays.footer}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="teaching-schedules"
        eyebrow="Academics"
        title="Teaching Schedules"
        intro={ac.teachingSchedules.intro}
        bullets={ac.teachingSchedules.includes}
        footerNote={ac.teachingSchedules.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="curriculum-ug"
        eyebrow="Curriculum"
        title="Curriculum – UG"
        intro={ac.curriculumUg.intro}
        subsections={[
          { title: "UG Programmes", bullets: ac.curriculumUg.programmes },
          { title: "Core Areas of Study", bullets: ac.curriculumUg.coreAreas },
          { title: "Clinical Training", bullets: ac.curriculumUg.clinical },
        ]}
        footerNote={ac.curriculumUg.footer}
        bg="bg-white"
      />

      <NursingDocSection
        id="curriculum-pg"
        eyebrow="Curriculum"
        title="Curriculum – PG (M.Sc. Nursing)"
        intro={ac.curriculumPg.intro}
        subsections={[
          { title: "Core Areas of Study", bullets: ac.curriculumPg.coreAreas },
          { title: "Clinical & Research Training", bullets: ac.curriculumPg.training },
        ]}
        footerNote={ac.curriculumPg.footer}
        bg="bg-[#EEF2F7]"
      />

    </>
  );
}
