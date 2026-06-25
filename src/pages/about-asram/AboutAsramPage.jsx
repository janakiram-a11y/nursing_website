import React, { useLayoutEffect } from "react";
import { useHero } from "@/context/HeroContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import { T } from "@/theme";
import TypedText from "@/components/common/TypedText";
import WhoWeAre from "./sections/WhoWeAre";
import OurCoreValues from "./sections/OurCoreValues";
import AccreditationStandards from "./sections/AccreditationStandards";
import AboutExtendedSections from "./sections/AboutExtendedSections";
import FounderVisionary from "./sections/FounderVisionary";
import LeadershipGovernance from "./sections/LeadershipGovernance";
import GlobalPartnerships from "./sections/GlobalPartnerships";
import AsramSociety from "./sections/AsramSociety";
import { useLocation } from "react-router-dom";

const HeroBg = "/assets/about/aboutherobg.png";
const AboutAsramPage = () => {
  const { setHero, hideHero } = useHero();
  const location = useLocation();
  const accessibility = useAccessibility();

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
      title: (
        <span className={`${T.font.family} font-normal text-[2rem] md:text-[3.75rem] leading-[2.5rem] md:leading-[3.375rem]`}>
          <TypedText text={"About"} className="font-normal" />{" "}
          <TypedText text={"Nursing"} className="font-bold" delay={0.3} />
        </span>
      ),
      bgImage: HeroBg,
      heightClass: "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]",
      cancerCareHeroGradient: true,
      heroImagePosition: "50% 18%",
      isVisible: true,
      children: (
        <div className="max-w-[820px] w-full text-white px-0 sm:px-0">
          <p className={`${T.font.family} font-medium text-[0.875rem] sm:text-[1rem] md:text-[1.375rem] leading-[1.36] mb-6 sm:mb-8 text-white`}>
            <>
              ASRAM College of Nursing in Eluru offers
              <br className="hidden md:block" />
              university-affiliated nursing education with
              <br className="hidden md:block" />
              supervised clinical exposure and compassionate patient care.
            </>


            {/* A premier academic and healthcare institution integrating medical education, research, and advanced clinical care since 2000. */}
          </p>
          {/* <button
                        className="
                bg-[#191919] 
                hover:bg-[#27272a] 
                text-white 
                px-6 py-2 md:px-8 md:py-3
                rounded-[8px] 
                text-[1rem] md:text-[1.375rem] font-medium 
                transition-colors
            "
                    >
                        Know About Us
                    </button> */}
        </div>
      )
    });
    return () => hideHero();
  }, [setHero, hideHero]);

  return (
    <div className="w-full bg-white">
      <div
        className="asram-content-wrapper sectioned-page about-asram-page"
        data-scale={accessibility?.fontScale ?? 1}
        style={accessibility ? { "--cancercare-scale": accessibility.fontScale } : undefined}
      >
        <section id="who-we-are" className="scroll-mt-[52px] sm:scroll-mt-[60px]">
          <WhoWeAre />
        </section>

        <section id="our-core-values" className="scroll-mt-[52px] sm:scroll-mt-[60px]">
          <OurCoreValues />
        </section>

        <section id="accreditation-standards" className="scroll-mt-[52px] sm:scroll-mt-[60px]">
          <AccreditationStandards />
        </section>

        <AboutExtendedSections />

        {/* <section id="founder-visionary" className="scroll-mt-[52px] sm:scroll-mt-[60px]">
          <FounderVisionary />
        </section> */}

    

        {/* <section id="leadership-governance" className="scroll-mt-[52px] sm:scroll-mt-[60px]">
          <LeadershipGovernance />
        </section>

        <section id="global-partnerships" className="scroll-mt-[52px] sm:scroll-mt-[60px]">
          <GlobalPartnerships />
        </section> */}
      </div>
    </div>
  );
};

export default AboutAsramPage;
