import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { T } from "@/theme";
import { useHero } from "@/context/HeroContext";
import {
  subscribeHeroScrollCompact,
  HERO_SCROLL_COMPACT_ENTER,
  HERO_SCROLL_COMPACT_ENTER_HEIGHT_FRACTION,
  HERO_SCROLL_COMPACT_FLOW_TOP_REFRESH_MAX_SCROLL,
  HERO_SCROLL_COMPACT_MIN_ENTER,
} from "@/utils/heroScrollCompact";
import { NURSING_COLLEGE_CONTACT } from "@/constants/nursingCollegeContact";
import NursingApplyForm from "@/components/common/NursingApplyForm";
import AdmissionsDocSections from "./AdmissionsDocSections";
import { ADMISSIONS } from "@/data/nursingWebsiteContent";

/* Legacy AP counselling content — superseded by AdmissionsDocSections (document-sourced). Kept for reference.
const PROSPECTUS_PDF =
  "https://i3c-medical-colleges-assets.blr1.digitaloceanspaces.com/2025/08/28/bsc%5Fnursing%5Fpropectus.pdf";
const DR_NTR_UHS = "https://drntr.uhsap.in/";

const COURSES = [
  { name: "B.SC (Nursing)", duration: "4 years" },
  { name: "GNM (Gen. Nursing & Midwifery)", duration: "3 Years" },
];

const COLLEGE_TYPE_ROWS = [
  {
    type: (
      <>
        Government Nursing Colleges affiliated to{" "}
        <a href={DR_NTR_UHS} className="font-semibold text-[#008C8C] underline hover:text-[#006d6d]">
          Dr. NTRUHS
        </a>
      </>
    ),
    seats: "100% Seats will be filled under Competent Authority Quota.",
  },
  {
    type: (
      <>
        Private unaided Non-Minority &amp; Minority Nursing Colleges affiliated to{" "}
        <a href={DR_NTR_UHS} className="font-semibold text-[#008C8C] underline hover:text-[#006d6d]">
          Dr. NTRUHS
        </a>
      </>
    ),
    seats:
      "Competent Authority Quota as per the Government of Andhra Pradesh orders issued from time to time.",
  },
];

const RESERVATION_ROWS = [
  { category: "Scheduled Tribe (ST)", reservation: "6%" },
  { category: "Scheduled Caste (SC) — Group-1", reservation: "1%" },
  { category: "Scheduled Caste (SC) — Group-2", reservation: "6.5%" },
  { category: "Scheduled Caste (SC) — Group-3", reservation: "7.5%" },
  { category: "Backward Classes — BC-A", reservation: "7%" },
  { category: "Backward Classes — BC-B", reservation: "10%" },
  { category: "Backward Classes — BC-C", reservation: "1%" },
  { category: "Backward Classes — BC-D", reservation: "7%" },
  { category: "Backward Classes — BC-E", reservation: "4%" },
  { category: "Women Candidates", reservation: "33⅓%" },
  { category: "PwD (Person with Disability) — OC", reservation: "5%" },
];

const APPLICATION_FEES = [
  { category: "OC candidates", amount: "₹2,360/- (₹2,000 + GST ₹360/-); Bank Charges Extra" },
  { category: "BC / SC / ST candidates", amount: "₹1,888/- (₹1,600/- + GST ₹288/-); Bank Charges Extra" },
];

const DOCS_BEFORE_APPLY = [
  "APNCET–2025 Rank Card",
  "SSC Marks Memo or equivalent examination showing the Date of Birth",
  "Memorandum of marks of qualifying examination in Intermediate or Equivalent examination and Bridge course in case of Vocational Intermediate.",
  "Equivalency certificate to be obtained from Board of Intermediate Education (BIE), Andhra Pradesh in respect of candidates who studied 10+2 from the Board other than BIE, AP.",
  "Transfer certificate",
  "Study Certificate(s) from 6th class to Intermediate.",
  "In case candidates studied in the institutions outside the state of Andhra Pradesh, a residence certificate of the candidate or either of the parent issued by MRO / Tahsildar. (excluding study period outside the state) for a period of 10 years (years of period to be specified).",
  "Caste Certificate (If applicable) Integrated Community Certificate issued through online by the Mandal Revenue Officer, Govt of Andhra Pradesh.",
  "In case of Minority candidates, Minority Certificate issued by Minorities Welfare Department, Government of A.P. (BC-C candidates can upload BC-C Integrated Caste Certificate).",
  "In case claiming fee exemption, the latest Income certificate of the Parent issued by MRO / Tahsildar or white ration card.",
  "In case candidates claiming eligibility of reservation under PwD should furnish required Medical Certificate issued by Competent Authority.",
  "Aadhar Card / PAN / Voter ID, etc.",
  "DO NOT SEND THE PRINT-OUT OF APPLICATION TO THE UNIVERSITY.",
];

const UPLOAD_DOCS = [
  { no: 1, name: "APNCET-2025 Rank Card", fileType: "pdf", size: "1000 KB" },
  { no: 2, name: "Date of Birth Certificate (SSC Marks Memo or Equivalent Examination showing the Date of Birth)", fileType: "pdf", size: "1000 KB" },
  { no: 3, name: "Memorandum of Marks of the qualifying examination for admission i.e., Intermediate or Equivalent Examination and Bridge Course in case of Intermediate Vocational – (Grade Certificate not Accepted)", fileType: "pdf", size: "1000 KB" },
  { no: 4, name: "Intermediate/Equivalent Transfer Certificate", fileType: "pdf", size: "1000 KB" },
  { no: 5, name: "Equivalency certificate to be obtained from Board of Intermediate Education (BIE), Andhra Pradesh in respect of candidates who studied 10+2 from the Board other than BIE, A.P.", fileType: "pdf", size: "1000 KB" },
  { no: 6, name: "Study Certificates of Two-year Intermediate course or its equivalent (If more than one certificate, scan all into a single PDF file)", fileType: "pdf", size: "1000 KB" },
  { no: 7, name: "Study Certificates from 6th to 10th Class (If more than one certificate, scan all into a single PDF file)", fileType: "pdf", size: "1000 KB" },
  { no: 8, name: "Residence certificate of the candidate or either parent issued by MRO / Tahsildar of Andhra Pradesh for a period of ten years (Period to be specified with exact month and year) excluding the period of study/employment out-side the State.", fileType: "pdf", size: "1000 KB" },
  { no: 9, name: "Present Employment certificate of parent (For Non-Local Status)", fileType: "pdf", size: "1000 KB" },
  { no: 10, name: "Local status Certificate issued through online by MRO in the State of Andhra Pradesh (candidates migrated from Telangana to Andhra Pradesh (If Applicable) As per G.Os.No.132/171/129/161 of General Administration Dept, Govt of Andhra Pradesh.", fileType: "pdf", size: "1000 KB" },
  { no: 11, name: "Caste Certificate (If applicable) Integrated Community Certificate issued through online by the Mandal Revenue Officer, Govt of Andhra Pradesh. Note: In case of SC category, the candidates are informed to upload the recent caste classification certificate only", fileType: "pdf", size: "1000 KB" },
  { no: 12, name: "Minority Certificate issued by Minority Welfare Officer or BC-C Caste Certificate (Christian Only) (If applicable)", fileType: "pdf", size: "1000 KB" },
  { no: 13, name: "PwD (Person with Disability) Certificate issued by Mee-Seva/SADAREM for PwD Reservation (Latest 3 months) (If applicable)", fileType: "pdf", size: "1000 KB" },
  { no: 14, name: "Latest Parental Income Certificate or Valid White Ration Card (If applicable)", fileType: "pdf", size: "1000 KB" },
  { no: 15, name: "Aadhar Card / PAN Card / Voter ID (Identity)", fileType: "pdf", size: "1000 KB" },
  { no: 16, name: "Overseas Certificate (Persons of Indian Origin (PIO)/ Overseas Citizen of India (OCI)", fileType: "pdf", size: "1000 KB" },
  { no: 17, name: "Candidate's Latest passport size Photo", fileType: "jpg OR jpeg", size: "500 KB" },
  { no: 18, name: "Specimen Signature of the Candidate", fileType: "jpg OR jpeg", size: "500 KB" },
];

const ALL_SCANNED_DOCS = [
  "APNCET-2025 Rank Card.",
  "SSC or any equivalent examination showing date of birth and other particulars of the candidate.",
  "Memorandum of Marks of the qualifying examination making eligible for admission, i.e. Intermediate or Equivalent Examination.",
  "Equivalency certificate to be obtained from Board of Intermediate Education (BIE), Andhra Pradesh in respect of candidates who studied 10+2 from the Board other than BIE, A.P.",
  "Transfer Certificate from the Institution in which the candidate last studied.",
  "Candidates claiming eligibility about local/non-local should furnish relevant certificates in support of their claim.",
  "Candidates who have studied in the state of Andhra Pradesh — study / bonafide certificates from VI to Intermediate (Govt. / ZPH / Private School or College) as applicable; residence certificate for periods not studied in any institution; private study with seven years residence certificate where applicable.",
  "Candidates who have studied in institutions outside Andhra Pradesh must submit 10 years residence certificate of either parent issued by MRO to claim un-Reserved seats.",
  "Certificate of social status in case of Scheduled Caste, Scheduled Tribes or Backward Classes issued by prescribed officer.",
  "Candidate claiming eligibility of reservation under PH quota should furnish the required certificate in support of their claim.",
];

const ABOUT_TEXT =
  "ASRAM College of Nursing, located in Eluru and managed by the Alluri Sitarama Raju Educational Society, is a prominent institution committed to providing high-quality nursing education. The college is affiliated with Dr. NTR University of Health Sciences, Vijayawada, which is one of the leading universities in the region. It is also approved by the Indian Nursing Council (INC) and the Andhra Pradesh Nursing Council (APNC), ensuring that the institution adheres to the stringent standards required for nursing education and practice. This affiliation and approval signify that the college is recognized for delivering a curriculum that aligns with national guidelines and prepares students to meet global healthcare demands. ASRAM College of Nursing offers a Bachelor of Science in Nursing (B.Sc. Nursing) program, emphasizing both theoretical knowledge and practical clinical experience. The college benefits from its association with ASRAM Hospital, a modern healthcare facility that provides students with extensive opportunities for hands-on clinical training across various specialized departments, including cardiology, pediatrics, and orthopedics. This unique combination of academic rigor and clinical exposure equips students with the skills necessary to excel in the nursing profession, making ASRAM College of Nursing a leading choice for aspiring nurses.";

const BSC_REGULATIONS_INTRO =
  "The following regulations govern the admission of students to the B.Sc. (Nursing) Four-Year Degree Course, in accordance with G.O.Ms.No. 41, HM&FW (C1) Department, dated 15.03.2023, and G.O.Rt.No. 634, dated 25.10.2024, HM&FW (C2) Department, Government of Andhra Pradesh, and as per the Revised Regulations and Curriculum for the B.Sc. (Nursing) Programme, Regulations-2020, notified vide Gazette Notification No. 275 dated 05.07.2021 by the Indian Nursing Council, New Delhi, applicable from the academic year 2023–24 onwards.";

const BSC_ELIGIBILITY =
  "Candidates must have passed the two-year Intermediate examination of the Board of Intermediate Education, Andhra Pradesh, or an equivalent 10+2 examination with Physics, Chemistry, Biology (Botany and Zoology) and English as compulsory subjects, from a recognized board such as BIEAP, AISSCE/CBSE, ICSE, SSCE, HSCE, NIOS, APOSS, or any other equivalent board recognized by the Board of Intermediate Education, Andhra Pradesh. Candidates who have completed Intermediate Vocational with a Bridge Course in Biological and Physical Sciences conducted by the Board of Intermediate Education, Andhra Pradesh, are also eligible. English is mandatory at the 10+2 level as per the orders of the Secretary, Indian Nursing Council, New Delhi, vide Letter No. F.No.1-2/2014-INC and Circular No. F.No.1-6/2016-INC dated 21.09.2016. OC candidates must have secured a minimum of 45% aggregate marks in Science subjects, while SC, ST, and BC candidates must have secured a minimum of 40% aggregate marks in Science subjects.";

const GNM_ELIGIBILITY =
  "For GNM (General Nursing & Midwifery) course, candidates must have passed 10+2 or its equivalent from a recognized board with English as a compulsory subject and secured a minimum of 40% aggregate marks. Preference may be given to candidates from the Science stream. Applicants should be between 17 and 35 years of age at the time of admission; however, age relaxation is applicable for ANM, SC, ST, and Persons with Disabilities (PwD) candidates as per prevailing norms. Candidates must also be medically fit. Admission is generally based on merit or through state-level entrance examinations. Registered ANMs and candidates who have completed 10+2 in the vocational stream (Health Care Science) are also eligible to apply.";
*/

const proseClass = T.typography.sectionBodyJustify;

function SectionHeading({ eyebrow, title, id }) {
  return (
    <div className="mb-6 md:mb-8">
      {eyebrow && (
        <p className="mb-2 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-[#008C8C]">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`${T.font.family} text-[1.5rem] font-bold tracking-tight text-[#223F7F] md:text-[1.875rem]`}
      >
        {title}
      </h2>
      <div className="mt-3 h-[3px] w-12 rounded-full bg-[#008C8C]" aria-hidden />
    </div>
  );
}

/* Legacy helpers for AP counselling sections (see commented block below).
function SimpleTable({ columns, rows, headerClass = "bg-[#223F7F] text-white" }) { ... }
function NumberedList({ items }) { ... }
*/

function NursingAdmissionsPage() {
  const { setHero, hideHero, setHeroCompact } = useHero();
  const heroSectionRef = useRef(null);
  const compactEnterScrollRef = useRef(HERO_SCROLL_COMPACT_ENTER);
  const heroFlowTopDocRef = useRef(null);

  const getCompactEnterScrollY = useCallback(() => compactEnterScrollRef.current, []);

  useLayoutEffect(() => {
    setHero({
      heroCollapseOnScroll: true,
      compactStripOnly: true,
      title: (
        <span className="font-montserrat font-normal text-[1.375rem] sm:text-[1.75rem] md:text-[2.5rem] leading-[1.35]">
          <span className="font-bold">Admissions</span>
        </span>
      ),
      isVisible: true,
    });
    return () => hideHero();
  }, [setHero, hideHero]);

  useLayoutEffect(() => {
    const el = heroSectionRef.current;
    if (!el) return undefined;

    const updateGate = () => {
      const node = heroSectionRef.current;
      if (!node) return;
      const sy = window.scrollY;
      const r = node.getBoundingClientRect();
      const measuredTop = r.top + sy;
      const h = node.offsetHeight;
      if (
        heroFlowTopDocRef.current == null ||
        sy <= HERO_SCROLL_COMPACT_FLOW_TOP_REFRESH_MAX_SCROLL
      ) {
        heroFlowTopDocRef.current = measuredTop;
      }
      const topDoc = heroFlowTopDocRef.current;
      compactEnterScrollRef.current = Math.max(
        HERO_SCROLL_COMPACT_MIN_ENTER,
        Math.round(topDoc + h * HERO_SCROLL_COMPACT_ENTER_HEIGHT_FRACTION)
      );
    };

    updateGate();
    let ro;
    let scrollRaf = 0;
    const onScrollNearTop = () => {
      if (window.scrollY <= HERO_SCROLL_COMPACT_FLOW_TOP_REFRESH_MAX_SCROLL) {
        cancelAnimationFrame(scrollRaf);
        scrollRaf = requestAnimationFrame(updateGate);
      }
    };
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateGate);
      ro.observe(el);
    }
    window.addEventListener("resize", updateGate);
    window.addEventListener("scroll", onScrollNearTop, { passive: true });
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", updateGate);
      window.removeEventListener("scroll", onScrollNearTop);
      cancelAnimationFrame(scrollRaf);
    };
  }, []);

  useEffect(() => {
    return subscribeHeroScrollCompact(setHeroCompact, { getCompactEnterScrollY });
  }, [setHeroCompact, getCompactEnterScrollY]);

  return (
    <div
      className={`admissions-page asram-content-wrapper sectioned-page w-full min-h-screen bg-white ${T.font.family}`}
    >
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden [overflow-anchor:none]"
        style={{
          background: "linear-gradient(120deg, #223F7F 0%, #2A4FA0 55%, #1B3366 100%)",
        }}
      >
        <span
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#008C8C]/25 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-[1440px] px-4 py-14 text-white sm:px-6 md:px-10 md:py-20 lg:px-[120px]">
          <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-white/80">
            ASRAM College Of Nursing
          </p>
          <h1 className="text-[2rem] font-bold tracking-tight md:text-[2.75rem]">Admissions</h1>
          <p className="mt-5 max-w-[880px] text-[0.9375rem] leading-relaxed text-white/85 md:text-[1.0625rem] md:leading-[1.8]">
            {ADMISSIONS.processIntro}
          </p>
        </div>
      </section>

      <AdmissionsDocSections />

      {/*
        Legacy AP counselling sections (APNCET / NTRUHS B.Sc. & GNM counselling copy).
        Replaced by document-sourced AdmissionsDocSections above. Uncomment if needed for a counselling season.

      <section className="bg-white py-[60px] md:py-[80px]">...</section>
      <section className="bg-[#EEF2F7] py-[60px] md:py-[80px]">...</section>
      <section className="bg-white py-[60px] md:py-[80px]">...</section>
      <section className="bg-[#EEF2F7] py-[60px] md:py-[80px]">...</section>
      <section className="bg-white py-[60px] md:py-[80px]">...</section>
      */}

      <section className="bg-[#EEF2F7] py-[60px] md:py-[80px]" id="contact">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-[120px]">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(260px,34%)_1fr] lg:gap-12">
            <div className="min-w-0">
              <SectionHeading eyebrow="Contact" title="Contact details" />
              <div className={`${proseClass} w-full max-w-none space-y-4`}>
                <p>
                  {NURSING_COLLEGE_CONTACT.addressLines[0]}
                  <br />
                  {NURSING_COLLEGE_CONTACT.addressLines[1]}
                </p>
                <p>
                  <span className="font-semibold text-[#223F7F]">Phone:</span>{" "}
                  {NURSING_COLLEGE_CONTACT.phones.map((phone, index) => (
                    <span key={phone.tel}>
                      {index > 0 ? ", " : null}
                      <a
                        href={`tel:${phone.tel}`}
                        className="text-[#008C8C] no-underline hover:opacity-80"
                      >
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </p>
                <p>
                  <span className="font-semibold text-[#223F7F]">Email:</span>{" "}
                  <a
                    href={`mailto:${NURSING_COLLEGE_CONTACT.email}`}
                    className="text-[#008C8C] no-underline hover:opacity-80"
                  >
                    {NURSING_COLLEGE_CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="min-w-0 w-full rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm md:p-8 lg:p-10">
              <SectionHeading title="Apply" />
              <NursingApplyForm className="w-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default NursingAdmissionsPage;
