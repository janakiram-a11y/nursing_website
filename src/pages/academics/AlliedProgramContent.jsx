import React, { useState } from "react";
import { FiUsers, FiAward, FiActivity, FiSearch, FiCheckCircle, FiFileText, FiChevronDown } from "react-icons/fi";
import PageSection from "@/features/common/layout/PageContainer";
import ContentImageSection from "@/components/common/ContentImageSection";
import CommonImageGrid from "@/components/common/CommonImageGrid";

const aboutAlliedPrograms = "/assets/nursing/studentexp.png";

const DOC_ICON = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V7L15 2Z" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 2V6C14 6.53043 14.2107 7.03914 14.5858 7.41421C14.9609 7.78929 15.4696 8 16 8H20" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 9H8" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 13H8" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 17H8" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CHECK_ICON = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 2H9C8.44772 2 8 2.44772 8 3V5C8 5.55228 8.44772 6 9 6H15C15.5523 6 16 5.55228 16 5V3C16 2.44772 15.5523 2 15 2Z" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V6C4 5.46957 4.21071 4.96086 4.58579 4.58579C4.96086 4.21071 5.46957 4 6 4H8" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 14L11 16L15 12" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const PEOPLE_ICON = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22 20.9989V18.9989C21.9993 18.1126 21.7044 17.2517 21.1614 16.5512C20.6184 15.8508 19.8581 15.3505 19 15.1289" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 3.12891C16.8604 3.34921 17.623 3.84961 18.1676 4.55122C18.7122 5.25283 19.0078 6.11574 19.0078 7.00391C19.0078 7.89208 18.7122 8.75499 18.1676 9.4566C17.623 10.1582 16.8604 10.6586 16 10.8789" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const DOC_CHECK_ICON = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 11L18 13L22 9" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const FEE_ICON = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 5H4C2.89543 5 2 5.89543 2 7V17C2 18.1046 2.89543 19 4 19H20C21.1046 19 22 18.1046 22 17V7C22 5.89543 21.1046 5 20 5Z" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M2 10H22" stroke="#C0392B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const UG_ADMISSION_STEPS = [
  { icon: DOC_ICON, title: "Eligibility Criteria", desc: "Candidates must have completed 10+2 (or equivalent) with the science stream:", bulletSections: [{ items: ["Physics", "Chemistry", "Biology / Mathematics", "English"] }, { heading: "Minimum required marks:", items: ["50% aggregate (General Category)", "40% aggregate (SC/ST/OBC candidates)"] }] },
  { icon: CHECK_ICON, title: "Entrance Qualification", desc: "Admission is based on merit and the qualifying examination conducted by the State / University.", bulletSections: [{ heading: "Candidates must:", items: ["Appear for the prescribed entrance / qualifying examination", "Secure the qualifying percentile as per regulatory authorities"] }] },
  { icon: PEOPLE_ICON, title: "Counseling & Seat Allotment", desc: "Participate in the State / University Counseling Process.", bulletSections: [{ heading: "Seat allotment is based on:", items: ["Merit / Entrance Rank", "Reservation Category", "Seat Availability"] }] },
  { icon: DOC_CHECK_ICON, title: "Document Verification", desc: "Submit original documents for verification, including:", bulletSections: [{ items: ["10th Mark Sheet & Certificate", "12th Mark Sheet & Certificate", "Entrance / Qualifying Scorecard", "Category Certificate (if applicable)", "Transfer Certificate and other required documents"] }] },
  { icon: FEE_ICON, title: "Fee Confirmation", desc: "Admission is confirmed upon payment of the prescribed admission fee.", bulletSections: [{ heading: "Available payment modes:", items: ["Online Payment", "Demand Draft"] }] },
];

const PG_ADMISSION_STEPS = [
  { icon: DOC_ICON, title: "Eligibility Criteria", desc: "Candidates must possess:", bulletSections: [{ items: ["A recognized undergraduate degree in the relevant allied health discipline", "Qualification from an institution recognized by the affiliating university", "Minimum aggregate marks as prescribed by the program", "Eligibility may vary depending on the chosen specialization"] }] },
  { icon: CHECK_ICON, title: "Entrance Qualification", desc: "A valid entrance test score (as prescribed by the university) is mandatory for admission.", bulletSections: [{ heading: "Candidates must:", items: ["Appear for the prescribed PG entrance examination", "Secure the qualifying percentile as per regulatory authorities"] }] },
  { icon: PEOPLE_ICON, title: "Counseling & Seat Allotment", desc: "Participate in the centralized counseling process conducted by the competent authority.", bulletSections: [{ heading: "Seat allotment is based on:", items: ["Entrance Rank", "Specialty preference", "Reservation norms", "Seat availability"] }] },
  { icon: DOC_CHECK_ICON, title: "Document Verification", desc: "Candidates must submit original documents, including:", bulletSections: [{ items: ["Undergraduate Degree Certificate", "Consolidated Mark Sheets", "Entrance Scorecard", "Identity Proof & Category Certificate", "Transfer / Migration Certificate"] }] },
  { icon: FEE_ICON, title: "Fee Confirmation", desc: "Admission is confirmed after payment of the prescribed fee through:", bulletSections: [{ items: ["Online Payment Gateway", "Demand Draft"] }] },
];

const PHD_ADMISSION_STEPS = [
  { icon: DOC_ICON, title: "Eligibility Criteria", desc: "Candidates must possess a recognized postgraduate degree in the relevant allied health discipline with the minimum required aggregate as per university norms." },
  { icon: CHECK_ICON, title: "Entrance Qualification", desc: "Qualify the university-prescribed Ph.D. entrance examination and research aptitude test." },
  { icon: PEOPLE_ICON, title: "Research Proposal & Interview", desc: "Submit a research proposal and appear before the Doctoral Research Committee for interview and presentation." },
  { icon: DOC_CHECK_ICON, title: "Document Verification", desc: "Verification of original documents, research proposal, and academic credentials." },
  { icon: FEE_ICON, title: "Fee Confirmation & Registration", desc: "Pay the prescribed registration / annual fee and complete enrollment as a research scholar." },
];

const FALLBACK_STAT_CARDS = (programDurationTitle, programDurationSub) => [
  { title: programDurationTitle, sub: programDurationSub },
  { title: "Hands-on Lab Training", sub: "Diagnostic Practice" },
  { title: "Experienced Faculty", sub: "Allied Health Specialists" },
  { title: "Modern Laboratories", sub: "& Simulation Labs" },
];

const FALLBACK_INFRASTRUCTURE = [
  { title: "Laboratory Training Sessions", imageUrl: "/assets/broadspecialityhospital/inf1.png" },
  { title: "Clinical Training", imageUrl: "/assets/broadspecialityhospital/inf2.png" },
  { title: "Classroom Learning", imageUrl: "/assets/broadspecialityhospital/inf3.png" },
  { title: "Advanced Equipment", imageUrl: "/assets/departments/doctor-using-microscope-check-covid-sample.jpg" },
  { title: "Skills Development", imageUrl: "/assets/departments/departmentsgallery.png" },
  { title: "Professional Workshops", imageUrl: "/assets/departments/conferences.png" },
];

export default function AlliedProgramContent({
  introTitle,
  introDesc,
  introDesc2,
  introImage = aboutAlliedPrograms,
  showCurriculum = true,
  curriculumPhases = [],
  statCards = [],
  infrastructureItems = [],
  admissionSteps = null,
  admissionNote = "",
  useFallbackDefaults = true,
  admissionType = "ug",
  programDurationTitle = "3 Year Program",
  programDurationSub = "Including Internship",
  eligibility = null,
  courseHighlights = [],
  programmeOutcomes = [],
  lateralEntry = null,
  faqs = [],
  theme = {},
}) {
  const accent = theme.accent || "#223F7F";
  const heading = theme.heading || "#223F7F";
  const noteBg = theme.noteBg || "rgba(34,63,127,0.06)";
  const noteBorder = theme.noteBorder || accent;
  const curriculumAccent = theme.curriculumAccent || "#C0392B";

  const displayStatCards = (statCards && statCards.length > 0 ? statCards : (useFallbackDefaults ? FALLBACK_STAT_CARDS(programDurationTitle, programDurationSub) : [])).filter((s) => s?.title || s?.sub);
  const displayCurriculumPhases = (curriculumPhases && curriculumPhases.length > 0 ? curriculumPhases : []).filter((p) => p?.phase || p?.title || p?.duration || (Array.isArray(p?.items) && p.items.length > 0));
  const displayInfrastructureItems = (infrastructureItems && infrastructureItems.length > 0 ? infrastructureItems : (useFallbackDefaults ? FALLBACK_INFRASTRUCTURE : [])).filter((i) => i?.title || i?.imageUrl).map((i) => ({ title: i.title || "Infrastructure", image: i.imageUrl || "/assets/broadspecialityhospital/inf1.png" }));
  const defaultAdmission = useFallbackDefaults ? (admissionType === "phd" ? PHD_ADMISSION_STEPS : admissionType === "pg" ? PG_ADMISSION_STEPS : UG_ADMISSION_STEPS) : [];
  const displayAdmissionSteps = (admissionSteps && admissionSteps.length > 0 ? admissionSteps : defaultAdmission).filter((s) => s?.title || s?.desc || (Array.isArray(s?.bullets) && s.bullets.length > 0) || (Array.isArray(s?.bulletSections) && s.bulletSections.length > 0));
  const statIcons = [<FiAward />, <FiActivity />, <FiUsers />, <FiSearch />];

  return (
    <div className="w-full bg-white font-montserrat overflow-hidden">
      <ContentImageSection
        title={introTitle}
        description={introDesc}
        description2={introDesc2}
        image={introImage || aboutAlliedPrograms}
        paddingClass="pt-20 pb-12"
        allowHover={false}
        bodyTextAlignClass="text-left"
        reverse
      />

      {displayStatCards.length > 0 && (
        <PageSection paddingClass="pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayStatCards.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-lg border border-[#e5e7eb] flex flex-col items-start text-left gap-3 w-full h-full min-h-[161px] shadow-sm">
                <div className="w-12 h-12 flex items-center justify-center rounded-[10px] text-xl shrink-0" style={{ backgroundColor: `${curriculumAccent}1A`, color: curriculumAccent }}>
                  {statIcons[idx % statIcons.length]}
                </div>
                <div className="flex flex-col gap-1 w-full">
                  <h4 className="font-montserrat font-semibold text-[1.375rem] leading-tight min-h-[3.5rem] flex items-start" style={{ color: heading }}>{item.title}</h4>
                  <p className="font-montserrat font-medium text-[1.125rem] text-[#191919]/75 leading-snug">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </PageSection>
      )}

      {showCurriculum && displayCurriculumPhases.length > 0 && (
        <PageSection bg="bg-[#eef2f7]" paddingClass="py-20">
          <h2 className="text-[2rem] md:text-[2.5rem] font-bold mb-10 text-left font-montserrat" style={{ color: heading }}>Curriculum Structure</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {displayCurriculumPhases.map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl shadow-sm flex flex-col items-start text-left border border-[#e5e7eb] w-full h-full min-h-[304px]">
                <div className="mb-2 flex items-center justify-center w-12 h-12 rounded-[7.5px] text-xl shrink-0 font-semibold" style={{ backgroundColor: `${curriculumAccent}1A`, color: curriculumAccent }}>{idx + 1}</div>
                <span className="font-semibold text-[0.875rem] leading-[1.43] tracking-[0.35px] mb-2 font-montserrat" style={{ color: curriculumAccent }}>{item.phase}</span>
                <h4 className="text-[1.5rem] font-semibold mb-2 font-montserrat tracking-tight leading-tight min-h-[3.75rem] flex items-start" style={{ color: heading }}>{item.title}</h4>
                <p className="text-[#4a5565] text-[1.125rem] font-normal font-montserrat mb-2 leading-[1.44]">{item.duration}</p>
                <ul className="space-y-2">
                  {(Array.isArray(item.items) ? item.items : []).map((it, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#364153] text-[0.875rem] font-normal font-montserrat leading-[1.43]">
                      <FiCheckCircle className="mt-[2px] shrink-0" style={{ color: curriculumAccent }} />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </PageSection>
      )}

      {eligibility && (Array.isArray(eligibility.indian) || Array.isArray(eligibility.international)) && (
        <PageSection paddingClass="py-20">
          <h2 className="text-3xl md:text-[2.5rem] font-bold mb-10 text-left font-montserrat" style={{ color: heading }}>Eligibility</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {Array.isArray(eligibility.indian) && eligibility.indian.length > 0 && (
              <div className="bg-white p-8 rounded-xl border border-[#e5e7eb] shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-[8px]" style={{ backgroundColor: `${curriculumAccent}1A`, color: curriculumAccent }}><FiUsers size={20} /></span>
                  <h3 className="text-[1.375rem] font-semibold font-montserrat" style={{ color: heading }}>For Indian Students</h3>
                </div>
                <ol className="list-decimal pl-5 space-y-3 text-[#364153] text-[1rem] leading-[1.65] font-montserrat">
                  {eligibility.indian.map((item, i) => <li key={i}>{item}</li>)}
                </ol>
              </div>
            )}
            {Array.isArray(eligibility.international) && eligibility.international.length > 0 && (
              <div className="bg-white p-8 rounded-xl border border-[#e5e7eb] shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-[8px]" style={{ backgroundColor: `${curriculumAccent}1A`, color: curriculumAccent }}><FiAward size={20} /></span>
                  <h3 className="text-[1.375rem] font-semibold font-montserrat" style={{ color: heading }}>For NRI / PIO / FN Students</h3>
                </div>
                <ol className="list-decimal pl-5 space-y-3 text-[#364153] text-[1rem] leading-[1.65] font-montserrat">
                  {eligibility.international.map((item, i) => <li key={i}>{item}</li>)}
                </ol>
              </div>
            )}
          </div>
          {Array.isArray(eligibility.notes) && eligibility.notes.length > 0 && (
            <ul className="mt-8 space-y-2 text-[#4a5565] text-[0.875rem] leading-[1.6] font-montserrat list-disc pl-5">
              {eligibility.notes.map((n, i) => <li key={i}>{n}</li>)}
            </ul>
          )}
        </PageSection>
      )}

      {Array.isArray(programmeOutcomes) && programmeOutcomes.length > 0 && (
        <PageSection paddingClass="py-20">
          <h2 className="text-3xl md:text-[2.5rem] font-bold mb-10 text-left font-montserrat" style={{ color: heading }}>Programme Outcomes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {programmeOutcomes.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-white p-5 rounded-[10px] border border-[#e5e7eb] shadow-sm">
                <FiCheckCircle className="mt-[3px] shrink-0" size={20} style={{ color: curriculumAccent }} />
                <p className="text-[#364153] text-[1rem] leading-[1.6] font-montserrat">{item}</p>
              </div>
            ))}
          </div>
        </PageSection>
      )}

      {Array.isArray(courseHighlights) && courseHighlights.length > 0 && (
        <PageSection bg="bg-[#eef2f7]" paddingClass="py-20">
          <h2 className="text-3xl md:text-[2.5rem] font-bold mb-10 text-left font-montserrat" style={{ color: heading }}>Programme Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {courseHighlights.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-white p-5 rounded-[10px] border border-[#e5e7eb] shadow-sm">
                <FiCheckCircle className="mt-[3px] shrink-0" size={20} style={{ color: curriculumAccent }} />
                <p className="text-[#364153] text-[1rem] leading-[1.6] font-montserrat">{item}</p>
              </div>
            ))}
          </div>
        </PageSection>
      )}

      {lateralEntry && (lateralEntry.intro || (Array.isArray(lateralEntry.paths) && lateralEntry.paths.length > 0)) && (
        <PageSection paddingClass="py-20">
          <h2 className="text-3xl md:text-[2.5rem] font-bold mb-6 text-left font-montserrat" style={{ color: heading }}>Provision for Lateral Entry</h2>
          {lateralEntry.intro && <p className="text-[#364153] text-[1rem] leading-[1.7] font-montserrat max-w-[1100px] mb-6">{lateralEntry.intro}</p>}
          {Array.isArray(lateralEntry.paths) && lateralEntry.paths.length > 0 && (
            <ul className="space-y-4">
              {lateralEntry.paths.map((p, i) => (
                <li key={i} className="flex items-start gap-3 bg-white p-5 rounded-[10px] border border-[#e5e7eb] shadow-sm">
                  <FiCheckCircle className="mt-[3px] shrink-0" size={20} style={{ color: curriculumAccent }} />
                  <p className="text-[#364153] text-[1rem] leading-[1.65] font-montserrat">{p}</p>
                </li>
              ))}
            </ul>
          )}
          {lateralEntry.footer && (
            <div className="mt-8 pt-6 pr-6 pl-7 pb-6 rounded-[10px] border-l-4" style={{ backgroundColor: noteBg, borderColor: curriculumAccent }}>
              <p className="text-[#364153] text-[0.9375rem] leading-[1.6] font-montserrat">
                <span className="font-bold">Note:</span> {lateralEntry.footer}
              </p>
            </div>
          )}
        </PageSection>
      )}

      {displayInfrastructureItems.length > 0 && (
        <PageSection paddingClass="py-20">
          <h2 className="text-3xl md:text-[2.5rem] font-bold mb-16 text-left font-montserrat" style={{ color: heading }}>Infrastructure</h2>
          <CommonImageGrid items={displayInfrastructureItems} columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" gap="gap-8" allowHover={false} />
        </PageSection>
      )}

      {displayAdmissionSteps.length > 0 && (
        <PageSection bg="bg-[#eef2f7]" paddingClass="py-20">
          <h2 className="text-3xl md:text-[2.5rem] font-bold mb-16 font-montserrat" style={{ color: heading }}>Admission Process</h2>
          <div className="flex flex-col gap-6">
            {displayAdmissionSteps.map((step, idx) => (
              <div key={idx} className="bg-white p-8 pb-8 rounded-[12px] flex items-start gap-6 w-full min-h-[156px]">
                <div className="w-16 h-16 rounded-full bg-[#223F7F] text-white flex items-center justify-center text-[1.25rem] font-bold font-montserrat shrink-0">{idx + 1}</div>
                <div className="flex-grow pt-1">
                  <div className="flex items-center gap-3 mb-2">
                    {step.icon ?? <FiFileText style={{ color: curriculumAccent }} size={22} aria-hidden />}
                    <h4 className="text-[1.25rem] font-semibold font-montserrat leading-[1.4]" style={{ color: heading }}>{step.title}</h4>
                  </div>
                  {step.desc && <p className="text-[#364153] text-[1rem] font-normal font-montserrat leading-[1.63] max-w-[880px]">{step.desc}</p>}
                  {step.bulletSections ? (
                    <div className="mt-2 space-y-3">
                      {step.bulletSections.map((section, si) => (
                        <div key={si}>
                          {section.heading && <p className="text-[#364153] text-[1rem] font-medium font-montserrat leading-[1.63] mb-1">{section.heading}</p>}
                          <ul className="list-disc pl-5 space-y-1 text-[#364153] text-[1rem] font-normal font-montserrat leading-[1.63] max-w-[880px]">
                            {(Array.isArray(section.items) ? section.items : []).map((item, i) => <li key={i}>{item}</li>)}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : step.bullets ? (
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-[#364153] text-[1rem] font-normal font-montserrat leading-[1.63] max-w-[880px]">
                      {step.bullets.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 pr-6 pl-7 pb-0 rounded-[10px] border-l-4 w-full min-h-[88px] flex flex-col justify-start items-stretch" style={{ backgroundColor: noteBg, borderColor: curriculumAccent }}>
            <p className="text-[#364153] text-[0.875rem] font-normal font-montserrat leading-[1.43] text-left">
              <span className="font-bold">Note:</span> {admissionNote || "All admissions are subject to the rules and regulations of the affiliating university and respective regulatory bodies. Keep checking the official website for updates on admission schedule."}
            </p>
          </div>
        </PageSection>
      )}

      {Array.isArray(faqs) && faqs.length > 0 && (
        <PageSection paddingClass="py-20">
          <h2 className="text-3xl md:text-[2.5rem] font-bold mb-10 text-left font-montserrat" style={{ color: heading }}>Frequently Asked Questions</h2>
          <div className="flex flex-col gap-4 max-w-[1100px]">
            {faqs.map((f, i) => (
              <FaqItem key={i} question={f.question} answer={f.answer} accent={curriculumAccent} heading={heading} />
            ))}
          </div>
        </PageSection>
      )}
    </div>
  );
}

function FaqItem({ question, answer, accent, heading }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-[10px] shadow-sm overflow-hidden">
      <button type="button" className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span className="text-[1.0625rem] md:text-[1.125rem] font-semibold font-montserrat" style={{ color: heading }}>{question}</span>
        <span className={`shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`} style={{ backgroundColor: `${accent}1A`, color: accent }} aria-hidden>
          <FiChevronDown size={20} />
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6 -mt-1">
          <p className="text-[#364153] text-[1rem] leading-[1.7] font-montserrat">{answer}</p>
        </div>
      )}
    </div>
  );
}

