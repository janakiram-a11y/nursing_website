import React, { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
// import CommitteesList from "./sections/CommitteesList";
import CommitteesExtended from "./sections/CommitteesExtended";
// import PreventionProhibitionRedressal from "./sections/PreventionProhibitionRedressal";
// import PoshAct2013 from "./sections/PoshAct2013";
import { useHero } from "@/context/HeroContext";
import {
  MEDICAL_HERO_OVERLAY_GRADIENT,
  MEDICAL_HERO_TITLE_TEXT_SHADOW,
} from "@/constants/heroPhotoOverlays";

const CommitteesPage = () => {
  const { setHero, hideHero } = useHero();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
  }, [location]);

  useLayoutEffect(() => {
    setHero({
      overlayGradient: MEDICAL_HERO_OVERLAY_GRADIENT,
      title: (
        <span
          className="font-montserrat font-normal leading-[1.35] text-white !text-[clamp(1.125rem,2.05vw,2rem)] md:whitespace-nowrap"
          style={{ textShadow: MEDICAL_HERO_TITLE_TEXT_SHADOW }}
        >
          <span className="font-bold">ASRAM College Of Nursing Committee</span>
        </span>
      ),
      bgImage: "/assets/committee/committiehero.png",
      isVisible: true,
      children: (
        <div className="max-w-[570px] text-white">
          <p className="font-montserrat font-medium text-[1rem] md:text-[1.375rem] leading-[1.36] mb-8 text-white">
            Academic, administrative, student welfare, and quality assurance committees ensuring effective institutional governance, academic excellence, and continuous institutional development.
          </p>
        </div>
      ),
      heightClass: "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]",
      heroCollapseOnScroll: true,
    });
    return () => hideHero();
  }, [setHero, hideHero]);

  return (
    <div className="w-full bg-white font-montserrat">
      <CommitteesExtended />
      {/*
        Legacy committee cards and POSH detail blocks — covered in CommitteesExtended (document-sourced).
      <CommitteesList />
      <PreventionProhibitionRedressal />
      <PoshAct2013 />
      */}
    </div>
  );
};

export default CommitteesPage;
