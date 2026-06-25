import React, { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { useHero } from "@/context/HeroContext";
import { STANDARD_CONTENT_HERO_HEIGHT_CLASS } from "@/constants/heroPhotoOverlays";
import { T } from "@/theme";
import AboutLibrary from "./sections/AboutLibrary";
// import ResearchTools from "./sections/ResearchTools";
import OnlineCatalogue from "./sections/OnlineCatalogue";
import LibraryServices from "./sections/LibraryServices";
import NursingDocSection from "@/components/nursing/NursingDocSection";
import { LIBRARY } from "@/data/nursingWebsiteContent";

const HeroBg = "/assets/library/librarybanner.png"; // Placeholder

const LibraryPage = () => {
    const { setHero, hideHero } = useHero();
    const location = useLocation();

    useLayoutEffect(() => {
        if (location.hash) {
            const id = location.hash.replace("#", "");
            const el = document.getElementById(id);

            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }, 100);
            }
        }
    }, [location]);

    useLayoutEffect(() => {
        setHero({
            heroCollapseOnScroll: true,
            title: (
                <span className={`font-montserrat font-normal text-[1.375rem] sm:text-[1.75rem] md:text-[2.5rem] leading-[1.35]`}>
                    <span className="font-bold">Learning Center</span>
                </span>
            ),
            bgImage: HeroBg,
            isVisible: true,
            children: (
                <div className="max-w-[570px] w-full text-white">
                    <p className={`font-montserrat font-medium text-[0.875rem] sm:text-[1rem] md:text-[1.375rem] leading-[1.36] mb-4 sm:mb-6 md:mb-8 text-white`}>
                        Supporting nursing education, research, and clinical excellence through specialty nursing resources, digital library access, and medical college library facilities.
                    </p>
                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                        <a
                            href="#about-library"
                            onClick={(e) => {
                                e.preventDefault();
                                const element = document.getElementById('about-library');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }
                            }}
                            className="
                bg-[#191919] 
                text-white
                px-4 py-2.5 sm:px-6 sm:py-2 md:px-8 md:py-3
                rounded-[8px]
                text-[0.875rem] sm:text-[1rem] md:text-[1.375rem] font-medium
                inline-block w-full sm:w-auto text-center
                cursor-pointer
              "
                        >
                            Explore More
                        </a>
                        <a
                            href="https://asramopac.2cqrkoha.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                bg-[#223f7f] 
                text-white
                px-4 py-2.5 sm:px-6 sm:py-2 md:px-8 md:py-3
                rounded-[8px]
                text-[0.875rem] sm:text-[1rem] md:text-[1.375rem] font-medium
                inline-block w-full sm:w-auto text-center
              "
                        >
                            Login
                        </a>
                    </div>
                </div>
            ),
            heightClass: STANDARD_CONTENT_HERO_HEIGHT_CLASS,
        });
        return () => hideHero();
    }, [setHero, hideHero]);

    return (
        <div className="w-full bg-white font-montserrat">
            <AboutLibrary />
            <NursingDocSection
                id="library-resources"
                title="Library Resources"
                bullets={LIBRARY.resources}
                bg="bg-[#EEF2F7]"
            />
            {/* ResearchTools — legacy section; kept disabled in favour of document-sourced library content. */}
            <OnlineCatalogue />
            <LibraryServices />
        </div>
    );
};

export default LibraryPage;
