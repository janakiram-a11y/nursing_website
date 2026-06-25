import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import IconArrowRightWhite from "@/assets/icons/IconArrowRightWhite";
const IconArrowRight = "/assets/icons/IconArrowRight.svg";
const IconCalendarConferences = "/assets/icons/IconCalendarConferences.svg";
const IconAward = "/assets/icons/IconAward.svg";

const defaultEvents = [
    {
        title: "National Workshop on Research Methodology",
        tag: "Workshop",
        date: "December 15-16, 2024"
    },
    {
        title: "CME on Clinical Trials: From Protocol to Publication",
        tag: "CME",
        date: "January 8, 2025"
    }
];

const defaultHighlightEvent = {
    title: "Annual Research Week 2025",
    desc: "Our flagship event celebrating research excellence with 150+ presentations, 15 keynote speakers, 8 workshops, and 25 awards across categories.",
    date: "March 10-15, 2025",
    theme: "\"Research for Health Equity\""
};

const hasT = (v) => typeof v === "string" && v.trim().length > 0;
const filterEvent = (e) => hasT(e?.title) || hasT(e?.tag) || hasT(e?.date);
const highlightHasContent = (h) =>
    h &&
    (hasT(h.title) || hasT(h.desc) || hasT(h.date) || hasT(h.theme != null ? String(h.theme) : ""));

const ResearchConferences = ({
    iconConfig = { bg: "#008C8C", iconFilter: "brightness(0) invert(1)" },
    buttonConfig = { bg: "#008C8C" },
    accentColor = "#008C8C",
    badgeBgColor,
    badgeTextColor,
    events,
    highlightEvent
}) => {
    const eventsBase = events === undefined || events === null ? defaultEvents : (Array.isArray(events) ? events : []);
    const eventsToRender = eventsBase.filter(filterEvent);

    let highlightToRender = null;
    if (highlightEvent === null) {
        highlightToRender = null;
    } else if (highlightEvent !== undefined) {
        if (highlightHasContent(highlightEvent)) highlightToRender = highlightEvent;
    } else {
        highlightToRender = defaultHighlightEvent;
    }

    if (eventsToRender.length === 0 && !highlightToRender) {
        return null;
    }

    return (
        <PageSection bg={T.bg.white} paddingClass="py-[80px]">
            <h2 className={`${T.font.family} font-bold text-[2.625rem] text-[#223F7F] mb-10`}>
                Conferences & Events
            </h2>

            {/* Row 1: Two Workshop/CME Cards */}
            {eventsToRender.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                {eventsToRender.map((event, index) => (
                    <div key={index} style={{ border: "1px solid #07070733" }} className="bg-[#EEF2F7] rounded-[10.42px] p-[24px] md:p-[30px] flex flex-col items-start min-h-[240px] relative">
                        <div className="flex items-start gap-4 mb-4">
                            <div
                                className={`${iconConfig.sizeClass || "w-[50px] h-[50px]"} ${iconConfig.radiusClass || "rounded-[8px]"} flex items-center justify-center shrink-0`}
                                style={{ backgroundColor: iconConfig.bg }}
                            >
                                <img src={IconCalendarConferences} className={iconConfig.iconSizeClass || "w-[25px] h-[25px]"} alt="" style={{ filter: iconConfig.iconFilter }} />
                            </div>
                            <div>
                                <h3 className={`${T.font.family} font-semibold text-[1.375rem] text-[#223F7F] leading-tight mb-2`}>
                                    {event.title}
                                </h3>
                                <span
                                    style={{
                                        backgroundColor: badgeBgColor || `${accentColor}1A`,
                                        color: "#223F7F",
                                    }}
                                    className=" rounded-[30px] text-[0.875rem] px-3 py-1 rounded-full font-medium inline-block"
                                >
                                    {event.tag}
                                </span>
                            </div>
                        </div>

                        <div className="mt-auto w-full flex justify-between items-end">
                            <div>
                                <p className="text-[0.875rem] font-regular leading-[1.25rem] text-[#ABABAB] mb-1">Date</p>
                                <p className="text-[1.125rem] text-[#191919] font-regular">{event.date}</p>
                            </div>
                            {/* <button
                                className="hover:opacity-90 text-white px-5 py-2 rounded-[6px] font-medium text-[1.125rem] transition-colors"
                                style={{ backgroundColor: "#223F7F" }}
                            >
                                Register Now
                            </button> */}
                        </div>
                    </div>
                ))}
            </div>
            ) : null}

            {/* Row 2: Annual Research Week Banner */}
            {highlightToRender ? (
            <div className="bg-[#EEF2F7] rounded-[10.42px] p-[24px] md:p-[30px] flex flex-col md:flex-row items-start gap-6 mb-12">
                <div
                    className={`${iconConfig.sizeClass || "w-[64px] h-[64px]"} ${iconConfig.radiusClass || "rounded-[8px]"} flex items-center justify-center shrink-0`}
                    style={{ backgroundColor: iconConfig.bg }}
                >
                    <img src={IconAward} className={iconConfig.iconSizeClass || "w-[32px] h-[32px]"} alt="" style={{ filter: iconConfig.iconFilter }} />


                </div>

                <div className="flex flex-col">
                    <h3 className={`${T.font.family} font-semibold text-[1.5rem] text-[#223F7F] mb-3`}>
                        {highlightToRender.title}
                    </h3>
                    <p className={`${T.font.family} text-[1.125rem] font-regular text-[#191919] leading-[1.625rem] mb-4`}>
                        {highlightToRender.desc}
                    </p>
                    <p className={`${T.font.family} text-[0.875rem] text-[#191919BF] font-medium`}>
                        {highlightToRender.date}   <span className="mx-2 text-[#191919BF]">|</span>   Theme: {highlightToRender.theme}
                    </p>
                </div>
            </div>
            ) : null}

            {/* Footer Button */}
            {/* <div className="flex justify-center">


                <button
                    className="hover:opacity-90 text-white px-8 py-3 rounded-[6px] font-medium text-[1.125rem] flex items-center gap-2 transition-colors"
                    style={{ backgroundColor: "#223F7F" }}
                >
                    View All Events & Past Highlights
                    <span><IconArrowRightWhite size={19} /></span>
                </button>
            </div> */}

        </PageSection>
    );
};

export default ResearchConferences;
