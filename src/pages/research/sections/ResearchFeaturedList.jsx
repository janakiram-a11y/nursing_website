import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";

const itemHasContent = (item) => {
  const title = String(item?.title ?? "").trim();
  const details = String(item?.details ?? "").trim();
  return title.length > 0 || details.length > 0;
};

export default function ResearchFeaturedList({
  id,
  sectionTitle = "Research Projects",
  cardTitle = "Featured Projects",
  footerNote,
  bulletColor = "#008C8C",
  headerColor = "#223F7F",
  titleColor = "#191919",
  bg = T.bg.white,
  paddingClass = "py-[80px]",
  items = [],
}) {
  const itemsToRender = (Array.isArray(items) ? items : []).filter(itemHasContent);
  if (itemsToRender.length === 0) return null;

  return (
    <PageSection id={id} bg={bg} paddingClass={paddingClass}>
      <h2
        className={`${T.font.family} font-bold text-[2rem] sm:text-[2.25rem] md:text-[2.625rem] text-[#223F7F] mb-10`}
      >
        {sectionTitle}
      </h2>

      <div className="bg-[#EEF2F7] rounded-[8px] p-[24px] md:p-[30px] border border-[#07070733] min-w-0 max-w-full">
        <h3
          className={`${T.font.family} font-medium text-[1.5rem] sm:text-[1.75rem] mb-[20px]`}
          style={{ color: headerColor }}
        >
          {cardTitle}
        </h3>

        <div className="flex flex-col min-w-0">
          {itemsToRender.map((item, index) => (
            <div
              key={item.id ?? index}
              className={`flex items-start gap-3 py-[12px] first:pt-0 last:pb-0 min-w-0 ${
                index !== itemsToRender.length - 1 ? "border-b-[0.9px] border-[#E5E7EB]" : ""
              }`}
            >
              <div
                className="mt-2.5 w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: bulletColor }}
              />
              <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                <h4
                  className={`${T.font.family} font-medium text-[1.125rem] sm:text-[1.375rem] leading-tight min-w-0 max-w-full [overflow-wrap:anywhere] break-words`}
                  style={{ color: titleColor }}
                >
                  {item.title}
                </h4>
                {item.details ? (
                  <p
                    className={`${T.font.family} font-medium text-[0.8125rem] sm:text-[0.875rem] text-[#191919BF] min-w-0 max-w-full [overflow-wrap:anywhere] break-words`}
                  >
                    {item.details}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        {footerNote ? (
          <p
            className={`${T.font.family} mt-5 text-[0.875rem] leading-[1.6] text-[#64748B] italic`}
          >
            {footerNote}
          </p>
        ) : null}
      </div>
    </PageSection>
  );
}
