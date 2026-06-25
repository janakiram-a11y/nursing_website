import React, { useLayoutEffect } from "react";
import { T } from "@/theme";
import { useHero } from "@/context/HeroContext";

const HeroBg = "/assets/nmccornerhero.png";

/** NAAC certificate PDF (`public/assets/accredited/naacpdf.pdf`). */
const NAAC_CERTIFICATION_PDF = "/assets/accredited/naacpdf.pdf";

const NaacCertificationsViewer = () => (
    <section className="mb-10 md:mb-14" aria-labelledby="naac-certifications-heading">
        <h2
            id="naac-certifications-heading"
            className={`${T.font.family} mb-4 md:mb-6 text-[1.5rem] md:text-[1.875rem] font-bold text-[#191919] tracking-tight`}
        >
            NAAC Certifications
        </h2>

        <div
            className="relative w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#525659] shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
            style={{ minHeight: "min(85vh, 900px)" }}
        >
            <iframe
                title="NAAC certificate PDF"
                src={NAAC_CERTIFICATION_PDF}
                className="block h-[min(85vh,900px)] w-full border-0"
            />
        </div>
        <p className={`${T.font.family} mt-3 text-xs text-[#6b7280]`}>
            Use the viewer toolbar to zoom, download, or print.
        </p>
    </section>
);

const NaacCorner = () => {
    const { setHero, hideHero } = useHero();

    useLayoutEffect(() => {
        setHero({
            title: (
                <span className={`${T.font.family} font-normal text-[1.75rem] md:text-[2.5rem] leading-[1.35]`}>
                    <span className="font-bold">NAAC Corner</span>
                </span>
            ),
            bgImage: HeroBg,
            isVisible: true,
            children: (
                <div className="max-w-[570px] text-white">
                    <p className={`${T.font.family} font-medium text-[1rem] md:text-[1.375rem] leading-[1.36] mb-8 text-white`}>
                        Committed to quality assurance and continuous improvement in higher education through NAAC accreditation
                    </p>
                </div>
            ),
            heightClass: "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]",
        });
        return () => hideHero();
    }, [setHero, hideHero]);

    const data = [
        "NAAC Accreditation Status and Grade",
        "Self-Study Report (SSR)",
        "Institutional Quality Assurance Cell (IQAC) Composition",
        "IQAC Meeting Minutes and Action Taken Reports",
        "Annual Quality Assurance Reports (AQAR)",
        "Peer Team Visit Reports",
        "Student Satisfaction Survey Results",
        "Academic and Administrative Audit Reports",
        "Best Practices and Innovations",
        "Institutional Distinctiveness",
        "Quality Initiatives and Improvement Plans",
        "Teaching-Learning and Evaluation Reforms",
        "Research, Innovations and Extension Activities",
        "Infrastructure and Learning Resources",
        "Student Support and Progression",
        "Governance, Leadership and Management",
        "Institutional Values and Best Practices",
        "Feedback Analysis from Stakeholders",
        "Green Audit and Environmental Initiatives",
        "Gender Audit and Women Empowerment Programs",
        "Academic Calendar and Institutional Calendar",
        "Outcome-Based Education (OBE) Implementation",
        "Program Outcomes and Course Outcomes",
        "Continuous Internal Evaluation System",
        "Quality Enhancement Strategies",
    ];

    return (
        <div className="w-full bg-white min-h-screen py-10">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-[120px]">
                <NaacCertificationsViewer />

                <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <table className="corner-list-table w-full text-left border-collapse">
                        <tbody>
                            {data.map((item, index) => (
                                <tr
                                    key={index}
                                    className={`border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? "bg-white" : "bg-[#f9fafb]"
                                        }`}
                                >
                                    <td className={`p-4 w-[60px] sm:w-[80px] font-semibold text-gray-500 text-center border-r border-gray-100 ${T.font.family}`}>
                                        {index + 1}
                                    </td>
                                    <td className={`p-4 ${T.font.family} font-semibold text-[#008C8C] text-[0.9375rem] sm:text-[1rem]`}>
                                        {item}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default NaacCorner;
