import React, { useLayoutEffect } from "react";
import { T } from "@/theme";
import { useHero } from "@/context/HeroContext";

const ICC_REGULATIONS_PDF =
  "https://asram-s3.s3-ap-south-1.amazonaws.com/217/Internal%20Complaints%20Committee%20Reguations.pdf";
const ICC_DOCUMENT_PDF =
  "https://asram-s3.s3-ap-south-1.amazonaws.com/217/Internal%20Complaints%20Committee.pdf";

function InternalComplaintsCommitteePage() {
  const { hideHero } = useHero();
  useLayoutEffect(() => { hideHero(); }, [hideHero]);
  return (
    <div className={`w-full min-h-screen bg-white ${T.font.family}`}>
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-6 md:px-10 md:py-14 lg:px-[120px]">
        <h1 className="text-[1.75rem] font-bold text-[#223F7F] md:text-[2.25rem] mb-8">Internal Complaints Committee</h1>
        <div className="space-y-10">
          <section>
            <h2 className="text-[1.25rem] font-semibold text-[#223F7F] mb-3">ICC Regulations</h2>
            <div className="relative w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#525659] shadow-[0_8px_30px_rgba(0,0,0,0.12)]" style={{ minHeight: "min(80vh, 860px)" }}>
              <iframe title="ICC Regulations PDF" src={ICC_REGULATIONS_PDF} className="block h-[min(80vh,860px)] w-full border-0" />
            </div>
          </section>
          <section>
            <h2 className="text-[1.25rem] font-semibold text-[#223F7F] mb-3">ICC Committee Document</h2>
            <div className="relative w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#525659] shadow-[0_8px_30px_rgba(0,0,0,0.12)]" style={{ minHeight: "min(80vh, 860px)" }}>
              <iframe title="ICC Committee PDF" src={ICC_DOCUMENT_PDF} className="block h-[min(80vh,860px)] w-full border-0" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
export default InternalComplaintsCommitteePage;
