import React from "react";
import { T } from "@/theme";
import PageSection from "@/features/common/layout/PageContainer";
import { FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const IconQuote = "/assets/icons/IconLeftQuote.svg";

export default function StudentVoices({
  theme,
  voices,
  title,
  bg = "#f8f9fc",
  showExploreButton = false,
  paddingClass = "",
  allowHover = true
}) {
  const secondaryColor = theme?.secondary || T.color.secondary;

  const defaultVoices = [
    {
      text: "ASRAM has given me not just excellent nursing education, but also lifelong friendships and experiences that have shaped who I am today. The clinical exposure at the hospital is truly unmatched.",
      name: "Priya Sharma",
      program: "B.Sc. Nursing, Final Year",
    },
    {
      text: "The campus culture is incredible. From sports to cultural events, there's always something happening. The faculty support and simulation labs have made me confident in clinical practice.",
      name: "Rahul Verma",
      program: "B.Sc. Nursing, Final Year",
    },
    {
      text: "Living in the hostel has been amazing. The facilities are great, and I've learned so much from my peers. The research and community health postings have broadened my perspective.",
      name: "Anjali Patel",
      program: "M.Sc. Nursing, 1st Year",
    },
  ];

  const displayVoices = voices || defaultVoices;

  return (
    <PageSection bg={bg} sectionClassName="py-[80px]" paddingClass={paddingClass}>
      <div className="flex flex-col gap-[40px]">
        {/* SECTION TITLE */}
        <h2
          className={`
            ${T.font.family}
            ${T.font.weight.bold}
            text-[2rem] md:text-[2.5rem]
            leading-tight
          `}
          style={{ color: secondaryColor }}
        >
          {title || "Student Voices"}
        </h2>

        {/* RESPONSIVE VOICES GRID */}
        <div
          className="
            grid
            grid-cols-1 md:grid-cols-3
            gap-6
            w-full
          "
        >
          {displayVoices.map((item, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-[12px]
                p-[40px]
                flex flex-col
                h-full
                border border-[#E5E7EB]
                shadow-sm
                relative
              "
            >
              {/* QUOTE ICON (Outline style as per design) */}
              <div className="mb-6 ">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M26.3168 4.93359C25.4444 4.93359 24.6077 5.28016 23.9908 5.89706C23.3739 6.51395 23.0273 7.35064 23.0273 8.22307V18.0915C23.0273 18.9639 23.3739 19.8006 23.9908 20.4175C24.6077 21.0344 25.4444 21.381 26.3168 21.381C26.753 21.381 27.1714 21.5542 27.4798 21.8627C27.7883 22.1711 27.9616 22.5895 27.9616 23.0257V24.6704C27.9616 25.5429 27.615 26.3795 26.9981 26.9964C26.3812 27.6133 25.5445 27.9599 24.6721 27.9599C24.2359 27.9599 23.8175 28.1332 23.5091 28.4416C23.2006 28.7501 23.0273 29.1684 23.0273 29.6046V32.8941C23.0273 33.3303 23.2006 33.7487 23.5091 34.0571C23.8175 34.3656 24.2359 34.5389 24.6721 34.5389C27.2893 34.5389 29.7994 33.4992 31.6501 31.6485C33.5008 29.7978 34.5405 27.2877 34.5405 24.6704V8.22307C34.5405 7.35064 34.1939 6.51395 33.577 5.89706C32.9601 5.28016 32.1234 4.93359 31.251 4.93359H26.3168Z" stroke="#223F7F" stroke-opacity="0.2" stroke-width="3.28947" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M8.22307 4.93359C7.35064 4.93359 6.51395 5.28016 5.89706 5.89706C5.28016 6.51395 4.93359 7.35064 4.93359 8.22307V18.0915C4.93359 18.9639 5.28016 19.8006 5.89706 20.4175C6.51395 21.0344 7.35064 21.381 8.22307 21.381C8.65928 21.381 9.07762 21.5542 9.38607 21.8627C9.69452 22.1711 9.8678 22.5895 9.8678 23.0257V24.6704C9.8678 25.5429 9.52124 26.3795 8.90434 26.9964C8.28744 27.6133 7.45075 27.9599 6.57833 27.9599C6.14212 27.9599 5.72377 28.1332 5.41533 28.4416C5.10688 28.7501 4.93359 29.1684 4.93359 29.6046V32.8941C4.93359 33.3303 5.10688 33.7487 5.41533 34.0571C5.72377 34.3656 6.14212 34.5389 6.57833 34.5389C9.1956 34.5389 11.7057 33.4992 13.5564 31.6485C15.407 29.7978 16.4468 27.2877 16.4468 24.6704V8.22307C16.4468 7.35064 16.1002 6.51395 15.4833 5.89706C14.8664 5.28016 14.0297 4.93359 13.1573 4.93359H8.22307Z" stroke="#223F7F" stroke-opacity="0.2" stroke-width="3.28947" stroke-linecap="round" stroke-linejoin="round" />
                </svg>

              </div>

              {/* TESTIMONIAL */}
              <p
                className={`
                  ${T.font.family}
                  text-[1rem] md:text-[1.125rem]
                  leading-[1.6]
                  text-[#364153]
                  mb-[30px]
                `}
              >
                "{item.text}"
              </p>

              {/* NAME & PROGRAM */}
              <div className="mt-auto pt-6 border-t border-[#E5E7EB]">
                <div className="flex flex-col gap-1">
                  <h5
                    className={`
                      ${T.font.family}
                      ${T.font.weight.bold}
                      text-[1.125rem] md:text-[1.25rem] 
                      leading-tight
                    `}
                    style={{ color: secondaryColor }}
                  >
                    {item.name}
                  </h5>
                  <p
                    className={`
                      ${T.font.family}
                      text-[0.875rem]
                      text-[#6B7280]
                      leading-tight
                    `}
                  >
                    {item.program}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showExploreButton && (
          <div className="flex justify-center mt-[40px]">
            <Link
              to="/campus-life"
              className={`
                flex items-center justify-center gap-[10px]
                w-[297px] h-[60px]
                bg-[#223F7F] text-white
                rounded-[8px] border-2 border-solid border-[#223F7F]
                font-montserrat font-semibold text-[1rem] leading-[1.5]
                ${allowHover ? "hover:bg-[#1a3163] transition-all" : ""}
              `}
            >
              Explore Campus Life
            </Link>
          </div>
        )}
      </div>
    </PageSection>
  );
}
