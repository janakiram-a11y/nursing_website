import React from "react";
import NursingDocSection from "@/components/nursing/NursingDocSection";
import { COMMITTEES } from "@/data/nursingWebsiteContent";

export default function CommitteesExtended() {
  const c = COMMITTEES;
  return (
    <>
      <NursingDocSection
        title="Committees Overview"
        intro={c.intro}
        paragraphs={[c.intro2]}
        bg="bg-[#EEF2F7]"
        paddingClass="py-[60px] md:py-[80px]"
      />

      <NursingDocSection
        id="institutional-committees"
        title="Institutional Committees"
        intro="The institution has constituted the following committees for effective administration and smooth functioning of academic and student-related activities:"
        bullets={c.institutional}
        footerNote={c.membersNote}
        bg="bg-white"
      />

      <NursingDocSection
        id="committee-functions"
        title="Functions of Committees"
        intro="The committees collectively work towards:"
        bullets={c.functions}
        bg="bg-[#EEF2F7]"
      />

      <NursingDocSection
        id="committee-contact"
        title="Committee Contact & Communication"
        intro={c.contact.intro}
        bullets={c.contact.notes}
        bg="bg-white"
      />

      <NursingDocSection
        id="participatory-governance"
        title="Participatory Governance"
        intro={c.governance}
        bg="bg-[#EEF2F7]"
      />
    </>
  );
}
