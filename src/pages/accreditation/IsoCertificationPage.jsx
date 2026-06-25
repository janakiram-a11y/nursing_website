import React, { useLayoutEffect, useState } from "react";
import { useHero } from "@/context/HeroContext";
import { T } from "@/theme";

/** Tabs for the various ISO certifications. */
const ISO_TABS = [
    {
        id: "iso-14001-2015",
        label: "ISO 14001 2015",
        asset: "/assets/iso14001.avif",
    },
    {
        id: "iso-21001-2018",
        label: "ISO- 21001 2018",
        asset: "/assets/iso21001.avif",
    },
    {
        id: "iso-50001-2018",
        label: "ISO- 50001 2018",
        asset: "/assets/iso500001.avif",
    },
    {
        id: "iso-41001-2018",
        label: "ISO-41001-2018",
        asset: "/assets/iso410001.avif",
    },
    {
        id: "iso-good-hygiene-practices",
        label: "ISO- GOOD HYGIENE PRACTICES",
        asset: "/assets/isohygienepractices.avif",
    },
    {
        id: "iso-gender-senitization-audit",
        label: "ISO- GENDER SENITIZATION AUDIT",
        asset: "/assets/isogender.avif",
    },
    {
        id: "iso-academic-adminisrative-audit-certification",
        label: "ISO- ACADEMIC & ADMINISRATIVE AUDIT CERTIFICATION",
        asset: "/assets/ISO_Academic_Adminisrative_Audit_Certification.avif",
    },
];

const TabButton = ({ tab, isActive, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        aria-pressed={isActive}
        className={`${T.font.family} w-full rounded-[10px] px-4 py-3 md:py-4 text-left font-semibold uppercase tracking-wide text-[0.8125rem] md:text-[0.875rem] leading-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1C3569] ${isActive
                ? "bg-[#1C3569] text-white shadow-md"
                : "bg-[#223F7F] text-white hover:bg-[#1C3569]"
            }`}
    >
        {tab.label}
    </button>
);

const IsoCertificationPage = () => {
    const { hideHero } = useHero();
    const [activeId, setActiveId] = useState(ISO_TABS[0].id);
    const [imgError, setImgError] = useState(false);

    useLayoutEffect(() => {
        hideHero();
        return () => hideHero();
    }, [hideHero]);

    const activeTab = ISO_TABS.find((t) => t.id === activeId) ?? ISO_TABS[0];

    return (
        <div className="w-full bg-white min-h-screen">
            <div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 md:px-10 md:py-12 lg:px-[120px]">
                <h1
                    className={`${T.font.family} mb-6 md:mb-10 text-[1.75rem] md:text-[2.25rem] font-bold text-[#191919]`}
                >
                    ISO Certifications
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 md:gap-10 items-start">
                    <div className="flex flex-col gap-3 md:gap-4">
                        {ISO_TABS.map((tab) => (
                            <TabButton
                                key={tab.id}
                                tab={tab}
                                isActive={tab.id === activeId}
                                onClick={() => {
                                    setActiveId(tab.id);
                                    setImgError(false);
                                }}
                            />
                        ))}
                    </div>

                    <div className="w-full min-h-[420px] flex items-center justify-center">
                        {imgError ? (
                            <div
                                className={`${T.font.family} text-center text-[#4A5565]`}
                                role="status"
                            >
                                <p className="text-[1rem] md:text-[1.125rem] font-semibold mb-1">
                                    Certificate coming soon
                                </p>
                                <p className="text-[0.875rem] md:text-[0.9375rem]">
                                    {activeTab.label}
                                </p>
                            </div>
                        ) : (
                            <img
                                key={activeTab.id}
                                src={activeTab.asset}
                                alt={activeTab.label}
                                onError={() => setImgError(true)}
                                className="mx-auto h-auto w-full max-w-[720px] object-contain object-top"
                                loading="eager"
                                decoding="async"
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IsoCertificationPage;
