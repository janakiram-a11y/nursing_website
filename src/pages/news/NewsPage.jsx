import React, { useState, useLayoutEffect } from "react";
import { useHero } from "@/context/HeroContext";
import { NEWS_INDEX_HERO_BG, NEWS_EVENTS_HERO_HEIGHT_CLASS } from "@/pages/news/newsEventsHeroBanner";
import TypedText from "@/components/common/TypedText";
import { useAccessibility } from "@/context/AccessibilityContext";

import FeaturedStory from "./sections/FeaturedStory";
import LatestNews from "./sections/LatestNews";


import CampusEventsSection from "./sections/CampusEventsSection";
import { useLocation } from "react-router-dom";


const NewsPage = () => {
  const location = useLocation();
  const accessibility = useAccessibility();

  useLayoutEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);

      if (el) {
        // Delay ensures hero + layout finished rendering
        setTimeout(() => {
          el.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      }
    }
  }, [location]);


  const [activeCollege, setActiveCollege] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");
  const { setHero, hideHero } = useHero();

  useLayoutEffect(() => {
    setHero({
      title: (
        <TypedText
          text={"ASRAM News"}
          className="font-montserrat font-bold text-[2.5rem] leading-[1.35] text-white"
        />
      ),
      bgImage: NEWS_INDEX_HERO_BG,
      heightClass: NEWS_EVENTS_HERO_HEIGHT_CLASS,
      cancerCareHeroGradient: true,
      /** Vertical % crops ceiling/fan; tune if hero height or asset changes */
      heroImagePosition: "50% 30%",
      children: (
        <>
          <p className="font-montserrat font-medium text-[1.375rem] leading-[1.36] text-white max-w-[520px] mb-6">
            {"Stay updated with the latest achievements, research highlights, events, milestones, and ongoing institutional developments."}

          </p>
        </>
      ),
    });
    return () => hideHero();
  }, [setHero, hideHero]);

  return (
    <div
      className="asram-content-wrapper sectioned-page"
      data-scale={accessibility?.fontScale ?? 1}
      style={accessibility ? { "--cancercare-scale": accessibility.fontScale } : undefined}
    >
      <section id="latest-news" className="scroll-mt-[60px]">
        <LatestNews
          activeCollege={activeCollege}
          setActiveCollege={setActiveCollege}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
      </section>
      <section id="campus-events" className="scroll-mt-[60px]">
        <CampusEventsSection />
      </section>
      <section id="featured-story" className="scroll-mt-[60px]">
        <FeaturedStory />
      </section>
    </div>
  );
};


export default NewsPage;
