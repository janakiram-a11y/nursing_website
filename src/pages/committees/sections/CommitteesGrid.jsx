import React from "react";
import { useNavigate } from "react-router-dom";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import IconFullArrowRight from "@/assets/icons/IconArrowRight";

const CommitteesGrid = ({
  iconConfig = { bg: "#008C8C", iconFilter: "brightness(0) invert(1)" },
  headerBg = "#008C8C33",
  governanceData,
  gridGap = "gap-5",
  title = "Research Governance",
}) => {
  const navigate = useNavigate();
  return (
    <PageSection bg={T.bg.white} paddingClass="py-[80px]">
      <h2 className={`${T.font.family} font-bold text-[2.625rem] text-[#223f7f] mb-10`}>{title}</h2>
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${gridGap} mb-12`}>
        {governanceData.map((item, index) => (
          <div key={index} className="flex flex-col rounded-[10.4px] overflow-hidden transition-shadow" style={{ border: "1px solid rgba(7, 7, 7, 0.2)" }}>
            <div className="p-[24px] md:p-[30px] pb-6" style={{ background: item.headerBg || headerBg }}>
              <div className={`${iconConfig.sizeClass || "w-[48px] h-[48px]"} ${iconConfig.radiusClass || "rounded-[8px]"} flex items-center justify-center mb-5`} style={{ backgroundColor: iconConfig.bg }}>
                {React.cloneElement(item.icon, { style: { filter: iconConfig.iconFilter }, className: iconConfig.iconSizeClass || item.icon.props.className })}
              </div>
              <h3 className="text-[1.25rem] text-[#223F7F] font-semibold min-h-[56px]">{item.title}</h3>
              <span className="text-[#191919BF] font-regular text-[0.9113rem] font-medium block mt-1">{item.acronym}</span>
            </div>
            <div className="bg-[#EEF2F7] p-[24px] md:p-[30px] flex flex-col flex-grow">
              <p className="text-[0.9375rem] text-gray-600 leading-relaxed mb-8 flex-grow">{item.desc}</p>
              <div className="mt-auto pt-[17.7px]">
                <button onClick={() => navigate(item.route || "/committee-child")} style={{ border: "1px solid #07070733" }} className="w-full py-3 rounded-[6px] text-[#223F7F] font-medium text-[1rem] bg-[#FFFFFF] hover:bg-[#223F7F] hover:text-white hover:border-[#223F7F] transition-all duration-300 group flex justify-center items-center gap-2">
                  View Members & SOPs
                  <IconFullArrowRight stroke="currentColor" size={17} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageSection>
  );
};

export default CommitteesGrid;
