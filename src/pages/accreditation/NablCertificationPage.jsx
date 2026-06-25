import React, { useLayoutEffect } from "react";
import { useHero } from "@/context/HeroContext";

/** Full-page NABL certification artwork (`public/assets/accredited/NABL_page.jpg`). */
const NABL_PAGE_IMAGE = "/assets/accredited/NABL_page.jpg";

/**
 * Standalone page: NABL certification image only (no NAAC content).
 */
const NablCertificationPage = () => {
    const { hideHero } = useHero();

    useLayoutEffect(() => {
        hideHero();
        return () => hideHero();
    }, [hideHero]);

    return (
        <div className="w-full bg-white min-h-screen">
            <div className="mx-auto flex max-w-[1440px] justify-center px-4 py-8 sm:px-6 md:px-10 md:py-12 lg:px-[120px]">
                <img
                    src={NABL_PAGE_IMAGE}
                    alt="NABL certification"
                    className="h-auto w-full max-w-full object-contain object-top"
                    loading="eager"
                    decoding="async"
                />
            </div>
        </div>
    );
};

export default NablCertificationPage;
