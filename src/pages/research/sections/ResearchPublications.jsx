import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";

const defaultRecentPubs = [
  {
    title: "Machine Learning Algorithms for Early Detection of Diabetic Retinopathy",
    authors: "Patel R, Kumar S, Sharma P, et al.",
    journal: "Journal of Medical Systems",
    metrics: "SCI, IF: 4.8",
  },
];

function PublicationEntries({ publications }) {
  return (
    <div className="flex flex-col gap-6">
      {publications.map((pub, index) => (
        <div
          key={pub.id ?? index}
          className="border-b-[0.9px] border-[rgba(7,7,7,0.2)] pb-2 last:border-0 last:pb-0"
        >
          <h4
            className={`${T.font.family} font-regular text-[1.25rem] text-[#191919] mb-1 leading-snug`}
          >
            {pub.title}
          </h4>
          <p className={`${T.font.family} font-medium text-[0.875rem] mb-2 text-[#191919BF]`}>
            {pub.authors}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[0.875rem] font-regular text-[#223F7F]">{pub.journal}</span>
            {pub.metrics ? (
              <span className="bg-[#E9ECEF] text-[#223F7F] text-[0.75rem] px-2 py-0.5 rounded-[31498264px] font-regular">
                {pub.metrics}
              </span>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

const ResearchPublications = ({
  publications,
  yearGroups,
  footerDescription,
  recentPublicationsTitle = "Recent Publications",
}) => {
  const hasYearGroups = Array.isArray(yearGroups) && yearGroups.some((g) => g?.publications?.length);
  const pubsToRender = publications || defaultRecentPubs;
  const descToRender =
    footerDescription ||
    "Browse our comprehensive publication repository with year-wise listings, citation metrics, and direct links to Scopus, SCI, and PubMed.";

  return (
    <PageSection bgColor="#EEF2F7" paddingClass="py-[80px]" id="publications">
      <h2 className={`${T.font.family} font-bold text-[2.625rem] text-[#223F7F] mb-10`}>
        Publications
      </h2>

      {hasYearGroups ? (
        <div className="flex flex-col gap-[20px] mb-[20px]">
          {yearGroups
            .filter((group) => group?.publications?.length)
            .map((group) => (
              <div
                key={group.year}
                style={{ border: "1px solid #07070733" }}
                className="content-card bg-white rounded-[9.3px] p-[24px] md:p-[30px] shadow-sm"
              >
                <h3
                  className={`${T.font.family} font-semibold text-[1.375rem] text-[#223F7F] mb-6`}
                >
                  {group.title || `Publications (${group.year})`}
                </h3>
                <PublicationEntries publications={group.publications} />
              </div>
            ))}
        </div>
      ) : (
        <div
          style={{ border: "1px solid #07070733" }}
          className="content-card bg-white rounded-[9.3px] p-[24px] md:p-[30px] shadow-sm mb-[20px]"
        >
          <h3 className={`${T.font.family} font-semibold text-[1.375rem] text-[#223F7F] mb-6`}>
            {recentPublicationsTitle}
          </h3>
          <PublicationEntries publications={pubsToRender} />
        </div>
      )}

      <div
        style={{ border: "1px solid #07070733" }}
        className="bg-white rounded-[12px] px-[24px] md:px-[40px] py-[24px] md:py-[32px] shadow-sm w-full"
      >
        <div className="flex flex-col gap-[16px]">
          <h3
            className={`${T.font.family} font-semibold text-[1.5rem] leading-[2rem] text-[#223F7F]`}
          >
            Publication Records
          </h3>
          <p
            className={`${T.font.family} font-regular text-[1.125rem] leading-[1.625rem] text-[#191919BF]`}
          >
            {descToRender}
          </p>
        </div>
      </div>
    </PageSection>
  );
};

export default ResearchPublications;
