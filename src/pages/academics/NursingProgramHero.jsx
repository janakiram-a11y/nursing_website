import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { useHero } from "@/context/HeroContext";
import {
  subscribeHeroScrollCompact,
  HERO_SCROLL_COMPACT_ENTER,
  HERO_SCROLL_COMPACT_ENTER_HEIGHT_FRACTION,
  HERO_SCROLL_COMPACT_FLOW_TOP_REFRESH_MAX_SCROLL,
  HERO_SCROLL_COMPACT_MIN_ENTER,
} from "@/utils/heroScrollCompact";

/**
 * Nursing program hero — left-side navy panel with title, right-side
 * photo. When `heroCollapseOnScroll` is true, scrolling past ~58% of
 * the banner height collapses the hero into a slim title strip pinned
 * below the nav (same UX as the Allied program pages / Committees
 * page).
 *
 * The compact strip uses `position: fixed` (not `sticky`) because the
 * layout's `<main>` has `overflow-x: hidden`, which would constrain a
 * sticky child to main's bounds and cause it to scroll with content.
 * `--asram-header-height` is set on `<main>` by the layout and tracks
 * the visible bottom of the sticky header (it shrinks when the topbar
 * slides up in compact mode), so the strip pins flush under the nav.
 */
const NursingProgramHero = ({ image, title, imageObjectPosition, heroCollapseOnScroll = false }) => {
  const safeTitle =
    typeof title === "string" || typeof title === "number" ? title : "";
  const objectPos = imageObjectPosition || "50% 28%";
  const hasImageProp = Boolean(image && String(image).trim().length > 0);
  const navyBg = "#223F7F";

  const { heroData, setHeroCompact } = useHero();
  const compact = heroCollapseOnScroll && Boolean(heroData?.compact);

  const sectionRef = useRef(null);
  const compactEnterScrollRef = useRef(HERO_SCROLL_COMPACT_ENTER);
  const heroFlowTopDocRef = useRef(null);
  const getCompactEnterScrollY = useCallback(() => compactEnterScrollRef.current, []);

  useLayoutEffect(() => {
    if (!heroCollapseOnScroll || compact) return undefined;
    const el = sectionRef.current;
    if (!el) return undefined;

    const updateGate = () => {
      const node = sectionRef.current;
      if (!node) return;
      const sy = window.scrollY;
      const r = node.getBoundingClientRect();
      const measuredTop = r.top + sy;
      const h = node.offsetHeight;
      if (
        heroFlowTopDocRef.current == null ||
        sy <= HERO_SCROLL_COMPACT_FLOW_TOP_REFRESH_MAX_SCROLL
      ) {
        heroFlowTopDocRef.current = measuredTop;
      }
      const topDoc = heroFlowTopDocRef.current;
      compactEnterScrollRef.current = Math.max(
        HERO_SCROLL_COMPACT_MIN_ENTER,
        Math.round(topDoc + h * HERO_SCROLL_COMPACT_ENTER_HEIGHT_FRACTION)
      );
    };

    updateGate();
    let ro;
    let scrollRaf = 0;
    const onScrollNearTop = () => {
      if (window.scrollY <= HERO_SCROLL_COMPACT_FLOW_TOP_REFRESH_MAX_SCROLL) {
        cancelAnimationFrame(scrollRaf);
        scrollRaf = requestAnimationFrame(updateGate);
      }
    };
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateGate);
      ro.observe(el);
    }
    window.addEventListener("resize", updateGate);
    window.addEventListener("scroll", onScrollNearTop, { passive: true });
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", updateGate);
      window.removeEventListener("scroll", onScrollNearTop);
      cancelAnimationFrame(scrollRaf);
    };
  }, [heroCollapseOnScroll, compact, image]);

  useEffect(() => {
    if (!heroCollapseOnScroll) {
      setHeroCompact(false);
      return undefined;
    }
    return subscribeHeroScrollCompact(setHeroCompact, { getCompactEnterScrollY });
  }, [heroCollapseOnScroll, setHeroCompact, getCompactEnterScrollY]);

  if (compact) {
    return (
      <section
        ref={sectionRef}
        aria-hidden
        className="asram-hero-banner w-full max-h-[80px] min-h-[64px] sm:max-h-[88px] sm:min-h-[72px] md:max-h-[92px] md:min-h-[76px]"
      >
        <div
          className="fixed left-0 right-0 z-[80] bg-[#223F7F] shadow-[0_10px_28px_rgba(0,0,0,0.18)] transition-[top] duration-300 ease-out"
          style={{ top: "var(--asram-header-height, 84px)" }}
        >
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-[120px] py-3 md:py-4">
            <h1 className="text-white font-montserrat font-bold whitespace-normal text-center md:text-left text-[clamp(18px,3.8vw,22px)] sm:text-[1.375rem] md:text-[1.5625rem] leading-[1.2] line-clamp-2">
              {safeTitle}
            </h1>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="asram-hero-banner w-full" style={{ background: navyBg }}>
      <div className="lg:hidden">
        {hasImageProp ? (
          <div
            className="w-full h-[180px] sm:h-[220px] md:h-[260px] overflow-hidden"
            style={{ background: navyBg }}
          >
            <img
              src={image}
              alt=""
              className="w-full h-full object-cover"
              style={{ objectPosition: objectPos }}
            />
          </div>
        ) : null}
        <div className="px-6 py-6 sm:px-10 sm:py-8" style={{ background: navyBg }}>
          <h1 className="text-white font-montserrat font-bold text-[1.375rem] sm:text-[1.625rem] md:text-[1.875rem] leading-[1.2]">
            {safeTitle}
          </h1>
        </div>
      </div>

      <div className="hidden lg:block relative w-full overflow-hidden h-[300px] xl:h-[340px]">
        {hasImageProp && (
          <img
            src={image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: objectPos }}
          />
        )}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1747 579"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d="M 0 0 L 1048 0 L 730 579 L 0 579 Z" fill={navyBg} />
        </svg>
        <div className="absolute inset-0 flex items-center">
          <div className="w-full max-w-[1440px] mx-auto px-[120px]">
            <h1 className="text-white font-montserrat font-bold text-[2rem] xl:text-[2.375rem] 2xl:text-[2.625rem] leading-[1.18] tracking-tight max-w-[34%]">
              {safeTitle}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NursingProgramHero;
