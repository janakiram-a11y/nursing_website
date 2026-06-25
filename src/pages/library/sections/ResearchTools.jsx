import React from "react";
import { T } from "@/theme";

const ToolsImg = "/assets/library/libraryresearch.png"; // Placeholder
const PlagiarismIcon = "/assets/icons/plagiarism_icon.svg"; // Placeholder
const ReferenceIcon = "/assets/icons/reference_icon.svg"; // Placeholder
const MedicalIcon = "/assets/icons/medical_icon.svg"; // Placeholder

const tabs = [
    { label: "GRAMMARLY", color: "#00C08B", border: "#00C08B" },
    { label: "TURNITIN", color: "#3B82F6", border: "#3B82F6" },
    { label: "OPEN ATHENS", color: "#E85D51", border: "#E85D51" },
    { label: "INFED", color: "#E68A2E", border: "#E68A2E" },
    { label: "IRINS", color: "#4A90E2", border: "#4A90E2" },
    { label: "ENDNOTE", color: "#223F7F", border: "#223F7F" }
];

const services = [
    {
        title: "Plagiarism Checking",
        desc: "Ensure academic integrity with advanced plagiarism detection tools.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 22C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V4C4 3.46957 4.21071 2.96086 4.58579 2.58579C4.96086 2.21072 5.46957 2 6 2H14C14.3166 1.99949 14.6301 2.06161 14.9225 2.18277C15.215 2.30394 15.4806 2.48176 15.704 2.706L19.292 6.294C19.5168 6.51751 19.6952 6.78335 19.8167 7.07616C19.9382 7.36898 20.0005 7.68297 20 8V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6Z" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M14 2V7C14 7.26522 14.1054 7.51957 14.2929 7.70711C14.4804 7.89464 14.7348 8 15 8H20" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M10 9H8" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M16 13H8" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M16 16.9922H8" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        title: "Reference Management",
        desc: "Organize citations and bibliographies with ease using EndNote.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 7V21" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M3 18C2.73478 18 2.48043 17.8946 2.29289 17.7071C2.10536 17.5196 2 17.2652 2 17V4C2 3.73478 2.10536 3.48043 2.29289 3.29289C2.48043 3.10536 2.73478 3 3 3H8C9.06087 3 10.0783 3.42143 10.8284 4.17157C11.5786 4.92172 12 5.93913 12 7C12 5.93913 12.4214 4.92172 13.1716 4.17157C13.9217 3.42143 14.9391 3 16 3H21C21.2652 3 21.5196 3.10536 21.7071 3.29289C21.8946 3.48043 22 3.73478 22 4V17C22 17.2652 21.8946 17.5196 21.7071 17.7071C21.5196 17.8946 21.2652 18 21 18H15C14.2044 18 13.4413 18.3161 12.8787 18.8787C12.3161 19.4413 12 20.2044 12 21C12 20.2044 11.6839 19.4413 11.1213 18.8787C10.5587 18.3161 9.79565 18 9 18H3Z" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    },
    {
        title: "Medical Databases",
        desc: "Access global medical research databases and scholarly journals.",
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.9995 8C16.9701 8 20.9995 6.65685 20.9995 5C20.9995 3.34315 16.9701 2 11.9995 2C7.02895 2 2.99951 3.34315 2.99951 5C2.99951 6.65685 7.02895 8 11.9995 8Z" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M2.99951 5V19C2.99951 19.7956 3.94772 20.5587 5.63555 21.1213C7.32338 21.6839 9.61256 22 11.9995 22C14.3865 22 16.6756 21.6839 18.3635 21.1213C20.0513 20.5587 20.9995 19.7956 20.9995 19V5" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M2.99951 12C2.99951 12.7956 3.94772 13.5587 5.63555 14.1213C7.32338 14.6839 9.61256 15 11.9995 15C14.3865 15 16.6756 14.6839 18.3635 14.1213C20.0513 13.5587 20.9995 12.7956 20.9995 12" stroke="#223F7F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        )
    }
];

const ResearchTools = () => {
    return (
        <section className="py-10 sm:py-14 md:py-16 lg:py-[80px] w-full bg-white">
            <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px]">
                <h2 className={`font-montserrat font-bold text-[1.5rem] sm:text-[2rem] md:text-[2.25rem] text-[#223F7F] mb-6 sm:mb-8 md:mb-[40px]`}>
                    Research Tools
                </h2>

                {/* Main Image */}
                <img
                    src={ToolsImg}
                    alt="Research Tools"
                    className="w-full h-auto min-h-[200px] sm:min-h-[280px] md:h-[394.7px] object-cover rounded-[8px] sm:rounded-[12px] mb-6 sm:mb-8 md:mb-[40px]"
                />


                {/* Tabs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-nowrap items-center md:justify-between gap-2 sm:gap-3 md:gap-[24px] mb-6 sm:mb-8 md:mb-[40px]">
                    {tabs.map((tab, idx) => (
                        <div
                            key={idx}
                            className={`
                                w-full md:flex-1 min-h-[60px] sm:h-[74px]
                                bg-[#EEF2F7] rounded-[8px] sm:rounded-[11.8px]
                                flex items-center justify-center
                                text-[0.75rem] sm:text-[0.875rem] md:text-[1.125rem] font-semibold px-1.5 sm:px-2
                                uppercase tracking-wide
                                font-montserrat
                            `}
                            style={{
                                color: tab.color,
                                borderTop: `3px solid ${tab.border}`
                            }}
                        >
                            {tab.label}
                        </div>
                    ))}
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-[20px]">
                    {services.map((item, idx) => (
                        <div key={idx} className="bg-[#EEF2F7] rounded-[8px] sm:rounded-[11.8px] w-full min-h-0 lg:min-h-[150px] p-4 sm:p-5 md:p-[20px] flex items-start gap-3 sm:gap-4 md:gap-[20px]">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-[48px] md:h-[48px] bg-white rounded-[6px] sm:rounded-[8px] flex items-center justify-center text-[#223F7F] shrink-0 shadow-sm border border-[#E0E0E0] mt-0.5 sm:mt-[5px] [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-6 sm:[&>svg]:h-6">
                                {item.icon}
                            </div>
                            <div className="flex flex-col min-w-0">
                                <h3 className={`font-montserrat font-medium text-[1rem] sm:text-[1.125rem] text-[#191919] mb-0 leading-[1.44]`}>
                                    {item.title}
                                </h3>
                                <p className={`font-montserrat font-normal text-[0.875rem] sm:text-[1.125rem] text-[#ABABAB] leading-[1.44]`}>
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ResearchTools;
