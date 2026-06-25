import React, { useLayoutEffect } from "react";
import { T } from "@/theme";
import { useHero } from "@/context/HeroContext";

function AntiRaggingCommitteePage() {
  const { hideHero } = useHero();
  useLayoutEffect(() => { hideHero(); }, [hideHero]);
  return (
    <div className={`w-full min-h-screen bg-white ${T.font.family}`}>
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-6 md:px-10 md:py-14 lg:px-[120px]">
        <h1 className="text-[1.75rem] font-bold text-[#223F7F] md:text-[2.25rem] mb-6">Anti-Ragging Committee</h1>
        <div className="relative w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#525659] shadow-[0_8px_30px_rgba(0,0,0,0.12)]" style={{ minHeight: "min(85vh, 900px)" }}>
          <iframe title="Anti-Ragging Committee PDF" src="/assets/topbar/antiragging.pdf" className="block h-[min(85vh,900px)] w-full border-0" />
        </div>
      </div>
    </div>
  );
}
export default AntiRaggingCommitteePage;
