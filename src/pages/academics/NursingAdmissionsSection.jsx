// src/sections/academics/NursingAdmissionsSection.jsx
import React from "react";
import { T } from "@/theme";

import PageSection from "@/features/common/layout/PageContainer";

const readytoapply = "/assets/academics/readytoapply.png";
import Button from "@/components/ui/button";



const IconSubmitAppTeal = "/assets/icons/IconSubmitAppTeal.svg";
const IconAppReviewTeal = "/assets/icons/IconAppReviewTeal.svg";
const IconInterviewTeal = "/assets/icons/IconInterviewTeal.svg";
const IconEnrollmentTeal = "/assets/icons/IconEnrollmentTeal.svg";

const defaultProcessSteps = [
  {
    step: "Step 1",
    title: "Admission Notification",
    desc: "Admissions are conducted as per notifications issued by the university and competent authority for the respective academic year.",
    timeline: "Timeline:",
    timelinedescription: "As per notification",
    icon: IconSubmitAppTeal,
  },
  {
    step: "Step 2",
    title: "Eligibility & Application",
    desc: "Candidates should fulfill the prescribed eligibility criteria and apply through the admission process notified by the competent authority or university.",
    timeline: "Timeline:",
    timelinedescription: "During counselling",
    icon: IconAppReviewTeal,
  },
  {
    step: "Step 3",
    title: "Merit-Based Selection",
    desc: "Admissions are granted based on merit, entrance examination norms, reservation policies, and applicable regulations.",
    timeline: "Timeline:",
    timelinedescription: "After counselling",
    icon: IconInterviewTeal,
  },
  {
    step: "Step 4",
    title: "Document Verification",
    desc: "Selected candidates complete document verification and fee payment. Final admission is subject to verification of original certificates and university approval.",
    timeline: "Timeline:",
    timelinedescription: "Before commencement",
    icon: IconEnrollmentTeal,
  },
];

const defaultRequirements = [
  {
    title: "B.Sc. Nursing",
    items: [
      "Intermediate (10+2) with Physics, Chemistry, Biology, and English",
      "Minimum 50% aggregate marks as prescribed",
      "Qualified in APNCET / NEET-UG for the academic year",
      "Completed 17 years of age. No upper age limit",
      "Indian national. Medically fit",
    ],
  },
  {
    title: "Post Basic B.Sc. Nursing",
    items: [
      "GNM from a Government or Nursing Council recognized institution",
      "Registered with the State Nursing Council",
      "Intermediate (10+2) or equivalent examination",
      "Completed 21 years of age. No upper age limit",
      "Both male and female candidates eligible",
    ],
  },
  {
    title: "M.Sc. Nursing",
    items: [
      "B.Sc. Nursing / Post Basic B.Sc. Nursing from INC-recognized institution",
      "Minimum 55% aggregate marks (5% relaxation for SC/ST)",
      "Registered Nurse and Registered Midwife",
      "Minimum one year work experience after registration",
      "Medically fit. No upper age limit",
    ],
  },
];

const dates = [
  { date: "250 Seats", label: "B.Sc. Nursing Annual Intake" },
  { date: "60 Seats", label: "Post Basic B.Sc. Nursing Intake" },
  { date: "25 Seats", label: "M.Sc. Nursing Annual Intake" },
  { date: "As notified", label: "Admission Schedule per University" },
];


export default function NursingAdmissionsSection({ theme, processSteps, requirements, title, readyToApplyDesc, dates }) {
  const primaryColor = theme?.primary || T.color.primary;
  const secondaryColor = theme?.secondary || T.color.secondary;
  const ctaButtonBg = theme?.ctaButtonBg || primaryColor;

  const iconStyle = theme?.iconFilter ? { filter: theme.iconFilter } : {};

  const stepsToRender = processSteps || defaultProcessSteps;
  const requirementsToRender = requirements || defaultRequirements;

  const defaultDates = [
    { date: "250 Seats", label: "B.Sc. Nursing Annual Intake" },
    { date: "60 Seats", label: "Post Basic B.Sc. Nursing Intake" },
    { date: "25 Seats", label: "M.Sc. Nursing Annual Intake" },
    { date: "As notified", label: "Admission Schedule per University" },
  ];

  const datesToRender = dates || defaultDates;

  return (
    <PageSection
      bg={T.bg.sectionCard}
      paddingClass="pt-[80px] pb-[40px]"
      className="flex flex-col gap-[40px]"
    >
      {/* -------------------- TITLE -------------------- */}
      <h2
        className={`
          ${T.font.family}
          ${T.font.weight.bold}
          text-[2.625rem]
          leading-[3.375rem]
        `}
        style={{ color: secondaryColor }}
      >
        {title || "Nursing Program Admissions"}
      </h2>

      {/* -------------------- APPLICATION PROCESS -------------------- */}
      <div className="flex flex-col gap-5">
        <h3
          className={`
            ${T.font.family}
            ${T.font.weight.semibold}
            text-[2rem]
          `}
          style={{ color: secondaryColor }}
        >
          Application Process
        </h3>

        <div
          className="
            grid
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
            gap-5
          "
        >
          {stepsToRender.map((item, i) => (
            <div
              key={i}
              className="
                w-full
                bg-white
                rounded-[10px]
                border
                p-[20px]
                grid
                grid-rows-[auto_auto_auto_1fr_auto]
                h-full
              "
              style={{ border: "1px solid #07070733" }}
            >
              <img src={item.icon} className="w-[31.58px] h-[31.58px]" alt="" style={iconStyle} />


              <span
                className={`
                  ${T.font.family}
                  text-[0.75rem]
                  py-[8px]
                `}
                style={{ color: primaryColor }}
              >
                {item.step}
              </span>

              <h4
                className={`
                  ${T.font.family}
                  ${T.font.weight.semibold}
                  text-[1.25rem]
                  leading-[1.625rem]
                  pb-[10px]
                `}
                style={{ color: secondaryColor }}
              >
                {item.title}
              </h4>

              <p
                className={`
                  ${T.font.family}
                  text-[0.875rem]
                  leading-[1.25rem]
                  mb-[20px]
                `}
                style={{ color: T.color.text.muted }}
              >
                {item.desc}
              </p>

              <p
                className={`
                  ${T.font.family}
                  text-[0.875rem]
                  leading-[1.25rem]
                  self-end
                `}
                style={{ color: secondaryColor }}
              >
                <span className={`${T.font.weight.medium} `}>{item.timeline}</span>{" "}
                {item.timelinedescription}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* -------------------- ADMISSION REQUIREMENTS -------------------- */}
      <div className="flex flex-col gap-5">
        <h3
          className={`
            ${T.font.family}
            ${T.font.weight.bold}
            text-[2rem]
          `}
          style={{ color: secondaryColor }}
        >
          Admission Requirements
        </h3>

        <div
          className="
            grid
            grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            gap-5
          "
        >
          {requirementsToRender.map((box, i) => (
            <div
              key={i}
              className="
                bg-white
                rounded-[12px]
                border
                p-[20px]
                flex flex-col
                gap-[12px]
                h-full
              "
              style={{ border: "1px solid #07070733" }}
            >
              <h4
                className={`
                  ${T.font.family}
                  ${T.font.weight.semibold}
                  text-[1.5rem]
                  mb-[5px]
                  leading-[1.5rem]
                `}
                style={{ color: secondaryColor }}
              >
                {box.title}
              </h4>

              <ul className="flex flex-col gap-[8px]">
                {box.items.map((item, idx) => (
                  <li
                    key={idx}
                    className={`
                      flex gap-[8px]
                      text-[0.875rem]
                      ${T.font.family}
                    `}
                    style={{ color: T.color.text.muted }}
                  >
                    <img src={IconEnrollmentTeal} className="w-[17.76px] h-[17.76px] shrink-0" alt="" style={iconStyle} />
                    <span
                      className={`
                        ${T.font.family}
                        font-regular
                        text-[0.875rem]
                        leading-[1.2337rem]
                      `}
                      style={{ color: "#6B7280" }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {false && (
      <>
      <div className="w-full flex justify-center">
        <div className="w-full bg-white rounded-[8px] py-[30px] px-[30px]">
          <h2
            className={`
              w-full text-center
              ${T.font.family}
              ${T.font.weight.bold}
              text-[2rem]
              leading-[2.4375rem]
              mb-[30px]
            `}
            style={{ color: secondaryColor }}
          >
            Important Dates
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {datesToRender.map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <p
                  className={`
                    ${T.font.family}
                    ${T.font.weight.medium}
                    text-[#191919]
                    text-[1.125rem]
                    leading-[1.375rem]
                    mb-[10px]
                  `}
                >
                  {item.date}
                </p>

                <p
                  className={`
                    ${T.font.family}
                    text-[0.875rem]
                    leading-[1.25rem]
                  `}
                  style={{ color: T.color.dark + "BF" }}
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* READY TO APPLY */}
      <div
        className="
          w-full
          flex flex-col lg:flex-row
          items-start
          gap-5
        "
      >
        <div
          className="
            w-full lg:flex-1
            rounded-[12px] 
            overflow-hidden
          "
        >
          <img loading="lazy" decoding="async"
            src={readytoapply}
            className="w-full h-[389px] object-cover rounded-[12px]"
          />
        </div>
        <div
          className="
            w-full lg:flex-1
            flex flex-col
            gap-[20px]
          "
        >
          <h3
            className={`
        ${T.font.family}
        ${T.font.weight.semibold}
        text-[1.625rem]
        leading-[2.125rem]
      `}
            style={{ color: secondaryColor }}
          >
            Ready to Apply?
          </h3>

          <p
            className={`
        ${T.font.family}
        text-[1rem]
        leading-[1.5rem]
      `}
            style={{ color: T.color.text.researchMuted }}
          >
            {readyToApplyDesc || "Start your application today and take the first step toward an exceptional nursing education. Our admissions team is here to support you throughout the process."}
          </p>

          <div className="flex flex-wrap gap-[16px]">
            <Button
              bg={ctaButtonBg}
              color="white"
              rounded="8px"
              textSize="text-[0.875rem]"
              leading="leading-[1.25rem]"
              customClass="min-w-[206px] w-auto h-auto min-h-[44px] whitespace-normal text-center"
              customPadding="px-[22px] py-[12px]"
              weight={T.font.weight.bold}
              borderWidth="0"
            >
              Start Your Application
            </Button>

            <Button
              bg={T.color.background.white}
              color={secondaryColor}
              rounded="8px"
              textSize="text-[0.875rem]"
              leading="leading-[1.25rem]"
              customClass="min-w-[206px] w-auto h-auto min-h-[44px] whitespace-normal text-center"
              customPadding="px-[22px] py-[12px]"
              borderColor={secondaryColor}
              borderWidth="1.5px"
              weight={T.font.weight.bold}
            >
              Contact Admissions
            </Button>
          </div>
        </div>
      </div>
      </>
      )}




    </PageSection>
  );
}
