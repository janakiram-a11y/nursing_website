import React, { useLayoutEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { useHero } from "@/context/HeroContext";
import {
  NEWS_EVENTS_HERO_BG,
  NEWS_EVENTS_HERO_HEIGHT_CLASS,
  NEWS_EVENTS_HERO_OBJECT_POSITION,
} from "@/pages/news/newsEventsHeroBanner";
import { mockNews, relatedArticles } from "./newsData";
import { IconBack, IconCalendar, IconShare } from "@/assets/icons";

/** Article ids that use detail blocks + optional Glimpses imagery */
const SPLIT_GLIMPSES_ARTICLE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

function SplitDetailBlocks({ blocks }) {
  if (!Array.isArray(blocks) || !blocks.length) return null;
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "spacer":
            return <div key={i} className="h-4 sm:h-6" />;
          case "subheading":
            return (
              <h2
                key={i}
                className={`${T.font.family} mt-6 font-bold text-[1.5rem] leading-[1.3] text-[#223F7F] sm:mt-8 sm:text-[2rem]`}
              >
                {b.text}
              </h2>
            );
          case "subtext":
            return (
              <p key={i} className={`${T.font.family} mt-2 text-[0.9375rem] font-medium text-[#223F7F]`}>
                {b.text}
              </p>
            );
          case "paragraph":
            return (
              <p
                key={i}
                className={`${T.font.family} mt-4 text-[1rem] font-regular leading-[1.5rem] text-[#191919] sm:mt-6 sm:text-[1.125rem] sm:leading-[1.625rem]`}
              >
                {b.text}
              </p>
            );
          case "link":
            return (
              <a
                key={i}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${T.font.family} mt-4 inline-block break-all text-[0.9375rem] font-medium text-[#008C8C] underline sm:text-[1rem]`}
              >
                {b.text}
              </a>
            );
          case "register":
            return (
              <p key={i} className={`${T.font.family} mt-6 text-[0.95rem] text-[#191919] sm:text-[1rem]`}>
                <span className="font-semibold text-[#223F7F]">{b.label}</span>{" "}
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-[#008C8C] underline"
                >
                  {b.url}
                </a>
              </p>
            );
          case "emphasis":
            return (
              <p
                key={i}
                className={`${T.font.family} mt-6 text-[0.8125rem] font-bold uppercase leading-snug tracking-wide text-[#223F7F] sm:text-[0.875rem]`}
              >
                {b.text}
              </p>
            );
          case "small":
            return (
              <p key={i} className={`${T.font.family} mt-3 text-[0.75rem] leading-relaxed text-[#4A5565] sm:text-[0.8125rem]`}>
                {b.text}
              </p>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

const NewsArticlePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setHero, hideHero } = useHero();

  const article = mockNews.find((a) => a.id === parseInt(id, 10));

  const isSplitGlimpsesLayout =
    article && SPLIT_GLIMPSES_ARTICLE_IDS.includes(article.id);

  const glimpseList =
    isSplitGlimpsesLayout && Array.isArray(article.glimpseImages) && article.glimpseImages.length > 0
      ? article.glimpseImages
      : isSplitGlimpsesLayout
        ? [article.image]
        : [];

  const hasCustomLead = article && Object.prototype.hasOwnProperty.call(article, "detailIntro");
  const leadText = article && (hasCustomLead ? article.detailIntro : article.desc);

  useLayoutEffect(() => {
    setHero({
      bgImage: NEWS_EVENTS_HERO_BG,
      heightClass: NEWS_EVENTS_HERO_HEIGHT_CLASS,
      cancerCareHeroGradient: true,
      heroObjectPosition: NEWS_EVENTS_HERO_OBJECT_POSITION,
    });
    return () => hideHero();
  }, [setHero, hideHero]);

  if (!article) {
    return (
      <PageSection bg="bg-white" paddingClass="py-[80px]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">{"Article not found"}</h2>
          <button onClick={() => navigate("/news")} className="mt-4 text-[#223F7F] underline">
            {"Back to News"}
          </button>
        </div>
      </PageSection>
    );
  }

  const relatedForStrip = relatedArticles.filter((r) => r.id !== article.id);

  return (
    <PageSection bg="bg-white" paddingClass="py-[40px] md:py-[60px] lg:py-[80px]">
      <div className="mb-[24px] sm:mb-[32px]">
        <button
          type="button"
          onClick={() => navigate("/news")}
          className={`${T.font.family} flex items-center gap-2 text-[1.125rem] font-medium text-[#223F7F] hover:underline sm:text-[1.25rem]`}
        >
          <IconBack />
          {"Back to News"}
        </button>
        <p className={`${T.font.family} mt-2 text-[0.8125rem] text-[#4A5565] sm:text-[0.875rem]`}>
          {"Home"} / {"News"} /{" "}
          <span className="text-[0.875rem] font-regular leading-[1.25rem] text-[#223F7F]">
            {article?.tags?.[article.tags.length - 1]}
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-[20px] sm:gap-[30px]">
        <div className="w-full">
          <div className="rounded-[9.4px] border border-[#07070733] bg-white p-[20px] sm:p-8 md:p-10">
            <div className="mb-4 flex flex-wrap gap-2 sm:mb-[30px]">
              {[...article.tags].reverse().map((tag, idx) => (
                <span
                  key={idx}
                  className={`${T.font.family} rounded-[6px] px-[12px] py-[4px] text-[0.75rem] font-regular leading-tight sm:rounded-[9.3px] sm:px-[14px] sm:py-[6px] sm:text-[0.8125rem] ${
                    idx === 0 ? "bg-[#223F7F] text-white" : "bg-[#F3F4F6] text-[#364153]"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1
              className={`${T.font.family} mb-6 font-bold text-[1.75rem] leading-[1.3] text-[#223F7F] sm:mb-[30px] sm:text-[2.25rem] sm:leading-[1.2] lg:text-[2.625rem] lg:leading-[3.25rem]`}
            >
              {article.title}
            </h1>

            <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-[30px] sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <IconCalendar size={15} />
                <span className={`${T.font.family} text-[0.8125rem] font-medium text-[#191919BF] sm:text-[0.875rem]`}>
                  {article.date}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className={`${T.font.family} text-[0.8125rem] font-medium text-[#191919BF] sm:text-[0.875rem]`}>
                  {"Share"}:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: article.title,
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Link copied to clipboard!");
                    }
                  }}
                  className={`${T.font.family} flex items-center gap-2 rounded-[8px] bg-[#223F7F] px-4 py-2 text-[0.8125rem] font-medium text-white transition-all hover:bg-[#1a3163] sm:rounded-[9.4px] sm:text-[0.875rem]`}
                >
                  <IconShare size={16} />
                  {"Share"}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[9.4px] border border-[rgba(7,7,7,0.2)] bg-white p-8 md:p-10">
            <div className={`${T.font.family} text-[#191919]`}>
              {isSplitGlimpsesLayout ? (
                <>
                  {String(leadText || "").trim() ? (
                    <p className="mb-[30px] text-[1.125rem] font-regular leading-[1.625rem] text-[#191919]">
                      {leadText}
                    </p>
                  ) : null}
                  <SplitDetailBlocks blocks={article.detailBlocks} />
                  {glimpseList.length > 0 ? (
                    <div className="mt-8 border-t border-[#E5E7EB] pt-8 sm:mt-[30px] sm:pt-[30px]">
                      <h2 className={`${T.font.family} mb-4 font-bold text-[1.25rem] text-[#223F7F] sm:mb-6 sm:text-[1.5rem]`}>
                        {"Glimpses"}
                      </h2>
                      <div
                        className={`grid gap-3 sm:gap-4 ${
                          glimpseList.length === 1
                            ? "grid-cols-1 max-w-3xl"
                            : glimpseList.length === 2
                              ? "grid-cols-2"
                              : "grid-cols-2 lg:grid-cols-3"
                        }`}
                      >
                        {glimpseList.map((src, gi) => (
                          <div key={gi} className="min-w-0">
                            <img
                              src={src}
                              alt=""
                              className="h-auto w-full object-contain"
                              loading="lazy"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </>
              ) : (
                <p className="text-[1.125rem] font-regular leading-[1.625rem] text-[#191919]">{article.desc}</p>
              )}
            </div>
          </div>

          <div className="mt-8 rounded-[16px] border border-[rgba(0,0,0,0.12)] bg-white px-5 py-8 shadow-sm sm:px-[40px] sm:py-[30px]">
            <h3
              className={`${T.font.family} mb-8 font-bold text-[1.625rem] leading-tight text-[#223f7f] sm:mb-[30px] sm:text-[2rem]`}
            >
              {"Related Articles"}
            </h3>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-[22.5px] lg:grid-cols-3">
              {relatedForStrip.map((related) => (
                <div
                  key={related.id}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      navigate(`/news/${related.id}`);
                    }
                  }}
                  className={`${T.font.family} group flex h-full cursor-pointer flex-col overflow-hidden rounded-[16px] border border-[rgba(0,0,0,0.08)] bg-[#EEF2F7] transition-all duration-300`}
                  onClick={() => navigate(`/news/${related.id}`)}
                >
                  <div className="relative h-[160px] w-full shrink-0 overflow-hidden sm:h-[170px]">
                    <img
                      src={related.image}
                      alt={related.title}
                      className="h-full w-full object-cover transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-[8px] bg-[#223F7F] px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-white shadow-sm">
                      {related.tag}
                    </span>
                  </div>

                  <div className="flex grow flex-col p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <span className={`${T.font.family} text-[0.8125rem] font-bold text-[#008c8c]`}>{related.category}</span>
                      <span className="font-bold text-gray-300">•</span>
                      <span className={`${T.font.family} text-[0.8125rem] font-medium text-gray-400`}>{related.date}</span>
                    </div>

                    <h4
                      className={`${T.font.family} line-clamp-3 text-[1.25rem] font-bold leading-[1.4] text-[#223f7f] transition-colors group-hover:text-[#008c8c] sm:text-[1.375rem]`}
                    >
                      {related.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageSection>
  );
};

export default NewsArticlePage;
