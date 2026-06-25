import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";

const HANDBOOK_PDF = "/assets/topbar/handbook.pdf";

const PreventionProhibitionRedressal = () => (
  <PageSection bg={T.bg.white} paddingClass="pt-0 pb-[80px]">
    <div id="prevention-prohibition-redressal" className="mb-8 scroll-mt-[160px]">
      <h2 className={`${T.font.family} font-bold text-[1.75rem] md:text-[2.25rem] text-[#223f7f] leading-tight`}>
        Prevention, Prohibition and Redressal
      </h2>
      <div className="mt-4 h-[2px] w-16 bg-[#008C8C]" aria-hidden />
    </div>
    <div className="relative w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#525659] shadow-[0_8px_30px_rgba(0,0,0,0.12)]" style={{ minHeight: "min(85vh, 900px)" }}>
      <iframe title="Prevention, Prohibition and Redressal — Handbook" src={HANDBOOK_PDF} className="block h-[min(85vh,900px)] w-full border-0" />
    </div>
  </PageSection>
);

export default PreventionProhibitionRedressal;
