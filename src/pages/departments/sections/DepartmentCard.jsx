import React from "react";
import { Link } from "react-router-dom";

const FALLBACK_IMG = "/assets/departments/departmentsgallery.png";

// Shared department card — image, title, CTA. `ctaVariant="link"` = underlined “Visit” (healthcare); default = full-width button.
// `visitDisabled` — show Visit as non-interactive (e.g. static cards on Healthcare page).
const DepartmentCard = ({ title, link, image, ctaVariant = "button", visitDisabled = false }) => {
    const isAbsolute = typeof image === "string" && /^https?:\/\//i.test(image);
    const isRootRelative = typeof image === "string" && image.startsWith("/");
    const imgSrc = image ? (isAbsolute || isRootRelative ? image : `/assets/departments/${image}`) : FALLBACK_IMG;
    const to = link || "/departments";
    return (
        <div className="department-card bg-white rounded-[12px] sm:rounded-[16px] lg:rounded-[20px] overflow-hidden w-full flex flex-col gap-2 sm:gap-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition-shadow duration-200">
            <div className="w-full h-[140px] sm:h-[160px] md:h-[193px] flex-shrink-0 rounded-t-[12px] sm:rounded-t-[16px] lg:rounded-t-[20px] overflow-hidden bg-[#eef2f7]">
                <img
                    src={imgSrc}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.target.src = FALLBACK_IMG;
                        e.target.onerror = () => {
                            e.target.style.display = "none";
                            e.target.parentNode.style.background = "linear-gradient(135deg, #eef2f7 0%, #e0e6ed 100%)";
                        };
                    }}
                />
            </div>
            <div
                className={`flex flex-col justify-start items-start bg-[#fff] grow-0 ${ctaVariant === "link" ? "min-h-0" : "min-h-[100px] sm:min-h-[112px] md:min-h-[124px]"}`}
                style={{
                    paddingTop: "20px",
                    paddingRight: "20px",
                    paddingBottom: "20px",
                    paddingLeft: "20px",
                    gap: "12px",
                }}
            >
                {ctaVariant === "link" ? (
                    <div className="flex flex-row flex-wrap items-baseline justify-between gap-x-3 gap-y-1 w-full">
                        <h3
                            className="font-montserrat font-medium text-[#191919] text-left leading-[1.25] text-[1.125rem] sm:text-[1.25rem] md:text-2xl flex-1 min-w-0"
                            style={{ fontWeight: 500 }}
                        >
                            {title}
                        </h3>
                        {visitDisabled ? (
                            <span
                                className="font-montserrat font-bold text-[1rem] sm:text-[1.125rem] leading-[1.33] text-[#191919]/45 shrink-0 cursor-default select-none"
                                aria-disabled="true"
                            >
                                Visit
                            </span>
                        ) : (
                            <Link
                                to={to}
                                className="font-montserrat font-bold text-[1rem] sm:text-[1.125rem] leading-[1.33] text-[#223F7F] underline underline-offset-[3px] decoration-[#223F7F] shrink-0 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#223F7F] rounded-sm"
                            >
                                Visit
                            </Link>
                        )}
                    </div>
                ) : (
                    <>
                        <h3
                            className="font-montserrat font-medium text-[#191919] text-left leading-[1.17] text-[1.125rem] sm:text-[1.25rem] md:text-2xl"
                            style={{ fontWeight: 500 }}
                        >
                            {title}
                        </h3>
                        <div className="w-full mt-auto">
                            {visitDisabled ? (
                                <span
                                    className="w-full min-h-[2.75rem] inline-flex flex-row justify-center items-center rounded-[8px] bg-[#223f7f]/35 text-white/90 font-montserrat font-normal text-[1rem] sm:text-[1.125rem] py-2 px-4 leading-[1.33] gap-2 sm:gap-3 cursor-default select-none"
                                    aria-disabled="true"
                                >
                                    <span>Visit Department</span>
                                    <svg className="shrink-0 w-4 h-4 sm:w-5 sm:h-5 opacity-80" viewBox="0 0 18 18" fill="none" aria-hidden>
                                        <path d="M3.75 9H14.25" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M9 3.75L14.25 9L9 14.25" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            ) : (
                                <Link
                                    to={to}
                                    className="w-full min-h-[2.75rem] inline-flex flex-row justify-center items-center rounded-[8px] bg-[#223f7f] text-white font-montserrat font-normal hover:bg-[#1a3266] transition-colors text-[1rem] sm:text-[1.125rem] py-2 px-4 leading-[1.33] gap-2 sm:gap-3"
                                >
                                    <span>Visit Department</span>
                                    <svg className="shrink-0 w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 18 18" fill="none" aria-hidden>
                                        <path d="M3.75 9H14.25" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M9 3.75L14.25 9L9 14.25" stroke="currentColor" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default DepartmentCard;
