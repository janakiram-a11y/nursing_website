import React, { useLayoutEffect } from "react";
import { T } from "@/theme";
import { useHero } from "@/context/HeroContext";

function ScientificResearchCommitteePage() {
  const { hideHero } = useHero();
  useLayoutEffect(() => { hideHero(); }, [hideHero]);
  return (
    <div className={`w-full min-h-screen bg-white ${T.font.family}`}>
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-6 md:px-10 md:py-14 lg:px-[120px]">
        <h1 className="text-[1.75rem] font-bold text-[#223F7F] md:text-[2.25rem] mb-6">Scientific Research Committee</h1>
        <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
          <img src="https://s3-asram.s3.ap-south-1.amazonaws.com/docs/committees/Scientific-Research-Committee.jpg" alt="Scientific Research Committee" className="block w-full h-auto" loading="lazy" />
        </div>
      </div>
    </div>
  );
}
export default ScientificResearchCommitteePage;
