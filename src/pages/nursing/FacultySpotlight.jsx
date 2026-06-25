import React from "react";
import { T } from "@/theme";
import Button from "@/components/ui/button";
import PageSection from "@/features/common/layout/PageContainer";
import { useNavigate } from "react-router-dom";

// Faculty Images (Default)
const faculty1 = "/assets/nursing/doctor_1.png";
const faculty2 = "/assets/nursing/doctor_2.png";
const faculty3 = "/assets/nursing/doctor_3.png";

// Icons
const expIcon = "/assets/nursing/experience.svg";
const calendarIcon = "/assets/nursing/weekcal.svg";
const timeIcon = "/assets/nursing/timeperiod.svg";

export default function FacultySpotlightSection({
  heading = "Faculty Spotlight",
  facultyData,
  footerStats,
  showCta = true,
  iconConfig = {
    color: "#223F7F",
    width: "18",
    height: "18",
    strokeWidth: "2"
  },
  primaryButtonConfig = {
    text: "Book Appointment",
    className: "flex-1 h-[48.7px] rounded-[9.7px] text-[0.875rem] font-medium bg-[#008C8C] text-white hover:bg-[#007A7A]"
  },
  secondaryButtonConfig = {
    text: "View Profile",
    className: "w-[120.2px] h-[48.7px] rounded-[9.7px] text-[0.875rem] font-medium bg-white border border-[#D1D5DB] text-gray-700 hover:bg-gray-50"
  },
  roleConfig = {
    color: T.color.dark,
    fontSize: "text-[1rem] md:text-[1.125rem]",
    fontWeight: "font-normal"
  },
  collegeConfig = {
    color: "#4A5565",
    fontSize: "text-[1rem]",
    lineHeight: "leading-[1.4688rem]",
    fontWeight: "font-normal"
  },
  ctaConfig = {
    bg: "#223F7F",
    color: "#FFFFFF",
    textSize: "text-[0.9375rem]",
    className: "rounded-[10px]",
    width: "200px",
    height: "48px"
  },
  ctaText = "Meet All Faculty",
  spacingConfig = {
    paddingClass: "px-[24px] py-[26px]",
    headerGap: "gap-[14px]",
    nameMb: "mb-[10px]",
    roleMb: "mb-[10px]",
    qualificationMt: "mt-[6px]",
    detailsMt: "mt-[6px]",
    detailsGap: "gap-[10px]",
    buttonsMt: "mt-[20px]",
    buttonsPt: "pt-[20px]",
    borderClass: "border-t border-[#E5E5E5]"
  },
  cardBorder = "border-[2px] border-[#D0D7E2]", // Default 2px for Nursing
  borderRadius = "rounded-[20px]",
  imageHeight = "h-[260px] sm:h-[280px] md:h-[300px]",
  gridGap = "gap-5"
}) {
  const navigate = useNavigate();

  // Default Faculty Data (Nursing)
  const defaultFaculty = [
    {
      id: "dr-rajesh-kumar",
      img: faculty1,
      name: "Dr. Rajesh Kumar",
      role: "Cardiologist",
      college: "ASRAM Medical College",
      qualification: "MBBS, MD, DM (Cardiology)",
      details: [
        { icon: <img src={expIcon} className="w-[18px] h-[18px]" />, text: "20+ Years Experience" },
        { icon: <img src={calendarIcon} className="w-[18px] h-[18px]" />, text: "Mon - Fri" },
        { icon: <img src={timeIcon} className="w-[18px] h-[18px]" />, text: "9:00 AM - 5:00 PM" }
      ],
      badge: "Leadership"
    },
    {
      id: "dr-priya-sharma",
      img: faculty2,
      name: "Dr. Priya Sharma",
      role: "Neurologist",
      college: "ASRAM Medical College",
      qualification: "MBBS, MD, DM (Neurology)",
      details: [
        { icon: <img src={expIcon} className="w-[18px] h-[18px]" />, text: "15+ Years Experience" },
        { icon: <img src={calendarIcon} className="w-[18px] h-[18px]" />, text: "Mon - Sat" },
        { icon: <img src={timeIcon} className="w-[18px] h-[18px]" />, text: "10:00 AM - 6:00 PM" }
      ],
      badge: "Leadership"
    },
    {
      id: "dr-amit-patel",
      img: faculty3,
      name: "Dr. Amit Patel",
      role: "Orthopedic Surgeon",
      college: "ASRAM Medical College",
      qualification: "MBBS, MS (Orthopedics)",
      details: [
        { icon: <img src={expIcon} className="w-[18px] h-[18px]" />, text: "18+ Years Experience" },
        { icon: <img src={calendarIcon} className="w-[18px] h-[18px]" />, text: "Tue - Sat" },
        { icon: <img src={timeIcon} className="w-[18px] h-[18px]" />, text: "11:00 AM - 7:00 PM" }
      ],
      badge: "Leadership"
    },
  ];

  const isFacultyProvided = facultyData !== undefined;
  const data = isFacultyProvided ? (Array.isArray(facultyData) ? facultyData : []) : defaultFaculty;

  return (
    <PageSection bg={T.bg.section} paddingClass="py-6 sm:py-10 md:py-[40px] lg:py-[80px]">
      <div className="flex flex-col gap-8 sm:gap-12 md:gap-[50px]">
        {/* TOP HEADING */}
        <h2
          className={`
            ${T.font.family}
            ${T.font.weight.bold}
            text-[1.5rem] sm:text-[1.75rem] md:text-[2rem] lg:text-[2.25rem]
            leading-[1.875rem] sm:leading-[2.25rem] md:leading-[2.75rem] lg:leading-[3rem]
          `}
          style={{ color: T.color.text.secondary }}
        >
          {heading}
        </h2>

        {/* FACULTY CARDS */}
        {data.length > 0 && (
        <div
          className={`
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            lg:grid-cols-3
            ${gridGap}
            w-full
          `}
        >
          {data.map((f, i) => (
            <div
              key={i}
              className={`
                w-full
                bg-white ${borderRadius}
                ${cardBorder}
                flex flex-col
                relative
                overflow-hidden
              `}
            >
              {/* Image */}
              <div className={`w-full ${imageHeight} bg-gray-200 rounded-t-[10px]`}>
                <img loading="lazy" decoding="async"
                  src={f.img}
                  alt={f.name}
                  className="
                    w-full h-full
                    object-cover object-top rounded-t-[10px]
                  "
                />
                {f.badge && (
                  <span
                    className="
                        absolute top-[16px] right-[16px] 
                        px-[12px] py-[6px] 
                        rounded-[4px] 
                        text-[0.75rem] font-medium 
                        uppercase tracking-wider
                        bg-[#223F7F] text-white
                    "
                  >
                    {f.badge}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className={`${spacingConfig.paddingClass} flex flex-col ${spacingConfig.headerGap} min-w-0`}>
                <div className="min-w-0">
                  <h3
                    className={`
                      ${T.font.family}
                      ${T.font.weight.semibold}
                      text-[1rem] sm:text-[1.0625rem] md:text-[1.125rem]
                      ${spacingConfig.nameMb}
                      leading-[1.4] md:leading-[1.5]
                      break-words
                    `}
                    style={{ color: T.color.text.secondary }}
                  >
                    {f.name}
                  </h3>

                  <p
                    className={`
                      ${T.font.family}
                      ${roleConfig.fontSize}
                      ${roleConfig.fontWeight}
                      ${spacingConfig.roleMb}
                      leading-[1.5rem]
                    `}
                    style={{ color: roleConfig.color }}
                  >
                    {f.role}
                  </p>

                  {f.college && (
                    <p
                      className={`
                        ${T.font.family}
                        ${collegeConfig.fontSize}
                        ${collegeConfig.lineHeight}
                        ${collegeConfig.fontWeight}
                      `}
                      style={{ color: collegeConfig.color }}
                    >
                      {f.college}
                    </p>
                  )}

                  {f.qualification && (
                    <p
                      className={`
                        ${T.font.family}
                        text-[0.875rem] leading-[1.25rem]
                        ${spacingConfig.qualificationMt}
                      `}
                      style={{ color: T.color.dark }}
                    >
                      {f.qualification}
                    </p>
                  )}
                </div>

                {/* Details List */}
                <div className={`flex flex-col ${spacingConfig.detailsGap} ${spacingConfig.detailsMt}`}>
                  {f.details && f.details.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-[10px]">
                      {item.icon}
                      <span
                        className={`${T.font.family} text-[0.875rem] leading-[1.25rem]`}
                        style={{ color: T.color.text.muted }}
                      >
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className={`flex flex-row gap-[12px] ${spacingConfig.buttonsMt} ${spacingConfig.buttonsPt} ${spacingConfig.borderClass}`}>
                  <button
                    className={`
                      transition-colors
                      flex items-center justify-center
                      whitespace-nowrap
                      ${primaryButtonConfig.className}
                    `}
                  >
                    <div className="flex items-center gap-2">
                      {primaryButtonConfig.icon}
                      {primaryButtonConfig.text}
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      if (!f.profileId) return;
                      navigate(`/faculty/${f.profileId}`);
                    }}
                    disabled={!f.profileId}
                    className={`
                      transition-colors
                      flex items-center justify-center
                      whitespace-nowrap
                      disabled:opacity-50 disabled:cursor-not-allowed
                      ${secondaryButtonConfig.className}
                    `}
                  >
                    {secondaryButtonConfig.text}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}

        {/* FOOTER STATS */}
        {footerStats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 w-full">
            {footerStats.map((stat, i) => (
              <div key={i} className="bg-white rounded-[10px] sm:rounded-[12px] p-5 sm:p-6 md:p-[30px] text-center flex flex-col items-center justify-center border-[0.9px] border-[#07070733] h-full gap-2 sm:gap-[12px] min-h-0">
                <h4 className={`${T.font.family} text-[1.625rem] sm:text-[1.875rem] md:text-[2rem] font-semibold text-[#223F7F] leading-tight sm:leading-[2.4375rem]`}>{stat.value}</h4>
                <p className={`${T.font.family} text-[1.125rem] sm:text-[1.25rem] md:text-[1.375rem] font-medium text-[#223F7F] leading-[1.6875rem]`}>{stat.label}</p>
                <p className={`${T.font.family} text-[0.9375rem] sm:text-[1rem] md:text-[1.125rem] font-normal text-[#191919BF] leading-[1.375rem] sm:leading-[1.625rem]`}>{stat.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* BOTTOM CTA */}
        {showCta && (
          <div className="flex justify-center mt-[10px]">
            <Button
              onClick={() => navigate("/faculty")}
              bg={ctaConfig.bg}
              color={ctaConfig.color}
              textSize={ctaConfig.textSize}
              className={ctaConfig.className}
              width={ctaConfig.width}
              height={ctaConfig.height}
              fontWeight={ctaConfig.fontWeight}
            >
              {ctaText}
            </Button>
          </div>
        )}
      </div>
    </PageSection>
  );
}
