import React, { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { useHero } from "@/context/HeroContext";
import { T } from "@/theme";
import { getCareersHeroIntroLines } from "@/data/careersPageDefaults";
import { fetchCareersPageDataForSite, normalizeCareersPageContentData } from "@/services/contentApi";
import WhyWorkAsram from "./sections/WhyWorkAsram";
import CurrentOpenings from "./sections/CurrentOpenings";
import ApplicationProcess from "./sections/ApplicationProcess";
import PlacementExtended from "./sections/PlacementExtended";
// import FacultyStories from "./sections/FacultyStories";

const CareersPage = () => {
    const { setHero, hideHero } = useHero();
    const [content, setContent] = useState(() => normalizeCareersPageContentData({}));

    useEffect(() => {
        let active = true;
        fetchCareersPageDataForSite().then((data) => {
            if (active) setContent(data);
        });
        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        const t = content.documentTitle?.trim();
        if (t) document.title = t;
    }, [content.documentTitle]);

    const heroIntroLines = useMemo(
        () => getCareersHeroIntroLines(content.heroIntro),
        [content.heroIntro],
    );

    useLayoutEffect(() => {
        setHero({
            heroCollapseOnScroll: true,
            title: (
                <span className={`${T.font.family} font-normal text-[1.75rem] md:text-[2.5rem] leading-[1.35]`}>
                    <span className="font-bold">{content.heroTitle}</span>
                </span>
            ),
            bgImage: content.heroBgImage,
            isVisible: true,
            children: (
                <div className="max-w-[600px] text-white mb-8">
                    <p
                        className={`${T.font.family} font-medium text-[1rem] md:text-[1.375rem] leading-[1.36] text-white [&>span]:block`}
                    >
                        {heroIntroLines.map((line) => (
                            <span key={line}>{line}</span>
                        ))}
                    </p>
                </div>
            ),
            heightClass: "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]",
        });
        return () => hideHero();
    }, [setHero, hideHero, content.heroBgImage, content.heroIntro, content.heroTitle, heroIntroLines]);

    const img1 = String(content.whyWorkImageOne || "").trim();
    const img2 = String(content.whyWorkImageTwo || "").trim();
    const showWhyWork =
        (Array.isArray(content.benefits) && content.benefits.length > 0) || Boolean(img1) || Boolean(img2);
    const showOpenings = Array.isArray(content.jobs) && content.jobs.length > 0;
    const showProcess = Array.isArray(content.applicationSteps) && content.applicationSteps.length > 0;
    // const showStories = Array.isArray(content.stories) && content.stories.length > 0;

    return (
        <div className="w-full bg-white">
            {showWhyWork ? (
                <WhyWorkAsram
                    whyWorkHeading={content.whyWorkHeading}
                    benefits={content.benefits}
                    whyWorkImageOne={content.whyWorkImageOne}
                    whyWorkImageTwo={content.whyWorkImageTwo}
                />
            ) : null}
            {showOpenings ? (
                <CurrentOpenings
                    openingsHeading={content.openingsHeading}
                    openingsSearchPlaceholder={content.openingsSearchPlaceholder}
                    openingsBlurb={content.openingsBlurb}
                    jobs={content.jobs}
                />
            ) : null}
            {showProcess ? (
                <ApplicationProcess
                    processHeading={content.processHeading}
                    processSubtitle={content.processSubtitle}
                    applicationSteps={content.applicationSteps}
                />
            ) : null}
            <PlacementExtended />
            {/* Faculty Stories — hidden per request
            {showStories ? (
                <FacultyStories facultyStoriesHeading={content.facultyStoriesHeading} stories={content.stories} />
            ) : null}
            */}
        </div>
    );
};

export default CareersPage;
