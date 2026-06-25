import React, { useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AcademicsHeader from "@/features/header/AcademicsHeader";
import NursingFooter from "@/pages/nursing/secondaryfooter";
import { HeroProvider, useHero } from "@/context/HeroContext";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import PageWrapper from "@/components/common/PageWrapper";
import ScrollToTop from "@/components/common/ScrollToTop";
import CommonHeroVideoAndImage from "@/pages/asram/CommonHeroVideoAndImage";
import CommonHeroPrevious from "@/pages/asram/CommonHeroprevious";
import CommonHeroImageSlider from "@/pages/asram/CommonHeroImageSlider";
import HeroCompactTitleStrip from "@/components/common/HeroCompactTitleStrip";
import {
  isFullHeroRoute,
  isNonStickyTopBarRoute,
  isPinnedScrollOverHeroRoute,
} from "@/config/headerRouteBehavior";

const InnerLayout = () => {
  const { pathname } = useLocation();
  const { heroData } = useHero();
  const [measuredHeaderHeight, setMeasuredHeaderHeight] = useState(null);
  const [measuredTopBarHeight, setMeasuredTopBarHeight] = useState(0);
  const [pageScrolled, setPageScrolled] = useState(false);

  // Paths that should show hero pagination dots
  const allowedHeroPaginationPaths = [
    "/",
    "/nursing",
    "/nursing-academics",
    "/nursing-research",
    "/departments",
    "/departments/school-of-nursing",
  ];

  const showPagination = allowedHeroPaginationPaths.includes(pathname);
  const heroIsVisible = heroData.isVisible && heroData.path === pathname;
  const scrollOverPinnedHero = isPinnedScrollOverHeroRoute(pathname);

  useLayoutEffect(() => {
    const selectors = [
      "[data-asram-header]",
      "header.asram-header",
      "header",
    ];

    const findHeaderNode = () => {
      for (const sel of selectors) {
        const nodes = document.querySelectorAll(sel);
        if (nodes.length > 0) {
          let best = null;
          let bestTop = Infinity;
          nodes.forEach((n) => {
            const rect = n.getBoundingClientRect();
            if (rect.top < bestTop) {
              bestTop = rect.top;
              best = n;
            }
          });
          if (best) return best;
        }
      }
      return null;
    };

    let node = findHeaderNode();
    let topBarNode = document.querySelector("[data-asram-topbar]");
    const updateHeight = () => {
      if (!node || !node.isConnected) node = findHeaderNode();
      if (!topBarNode || !topBarNode.isConnected) topBarNode = document.querySelector("[data-asram-topbar]");
      if (node) {
        const next = node.getBoundingClientRect().height;
        if (next > 0) {
          setMeasuredHeaderHeight((prev) => (prev !== next ? next : prev));
        }
      }
      if (topBarNode) {
        const nextTop = topBarNode.getBoundingClientRect().height;
        setMeasuredTopBarHeight((prev) => (prev !== nextTop ? nextTop : prev));
      }
    };

    updateHeight();

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined" && node) {
      resizeObserver = new ResizeObserver(() => updateHeight());
      resizeObserver.observe(node);
      if (topBarNode) resizeObserver.observe(topBarNode);
    }
    window.addEventListener("resize", updateHeight);
    window.addEventListener("orientationchange", updateHeight);
    const raf = requestAnimationFrame(updateHeight);

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeight);
      window.removeEventListener("orientationchange", updateHeight);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useLayoutEffect(() => {
    if (!isNonStickyTopBarRoute(pathname)) {
      setPageScrolled(false);
      return undefined;
    }
    const onScroll = () => {
      setPageScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const fullHeaderHeight = measuredHeaderHeight ?? 130;
  const heroIsCompactNow = Boolean(heroData?.compact);
  const topBarHidden = isNonStickyTopBarRoute(pathname) && pageScrolled;
  const headerHeight =
    fullHeaderHeight - (heroIsCompactNow || topBarHidden ? measuredTopBarHeight : 0);

  const heroScrollCompactOn = heroData.heroScrollCompact !== false;
  const heroCompactStrip = Boolean(heroData.compact) && heroScrollCompactOn;
  const compactStripOnly = Boolean(heroData.compactStripOnly);
  const pinnedHero =
    heroIsVisible &&
    heroData.pinnedHero !== false &&
    (scrollOverPinnedHero || !isFullHeroRoute(pathname)) &&
    !(compactStripOnly && !heroCompactStrip);
  /** Pinned listing heroes sit below main (z-[70]) so page content scrolls over the banner. */
  const pinnedHeroZClass = scrollOverPinnedHero
    ? "z-[50]"
    : !heroScrollCompactOn || heroCompactStrip
      ? "z-[10]"
      : "z-0";
  const contentLayerZ = scrollOverPinnedHero ? "z-[70]" : "z-[5]";

  const renderHero = () =>
    Array.isArray(heroData.heroBgImages) && heroData.heroBgImages.length > 0 ? (
      <CommonHeroImageSlider
        key={pathname}
        title={heroData.title}
        bgImage={heroData.bgImage}
        showPagination={showPagination}
        {...heroData}
      >
        {heroData.children}
      </CommonHeroImageSlider>
    ) : heroData.bgVideo ? (
      <CommonHeroVideoAndImage
        key={pathname}
        title={heroData.title}
        bgImage={heroData.bgImage}
        showPagination={showPagination}
        {...heroData}
      >
        {heroData.children}
      </CommonHeroVideoAndImage>
    ) : compactStripOnly ? (
      <HeroCompactTitleStrip title={heroData.title} />
    ) : (
      <CommonHeroPrevious
        key={pathname}
        title={heroData.title}
        bgImage={heroData.bgImage}
        showPagination={showPagination}
        {...heroData}
      >
        {heroData.children}
      </CommonHeroPrevious>
    );

  return (
    <>
      <AcademicsHeader />
      {heroIsVisible && !pinnedHero && !compactStripOnly && renderHero()}
      {heroIsVisible && pinnedHero && (
        <div
          className={`asram-hero-pinned sticky isolate w-full transition-[top] duration-300 ease-out ${pinnedHeroZClass} ${
            heroCompactStrip ? "shadow-[0_10px_28px_rgba(0,0,0,0.18)]" : ""
          }`}
          style={{ top: `${headerHeight}px` }}
        >
          {renderHero()}
        </div>
      )}
      <main
        className={`relative ${contentLayerZ} min-w-0 flex-grow overflow-x-hidden bg-white${
          heroIsVisible && pinnedHero ? " pointer-events-none" : ""
        }`}
        style={{ "--asram-header-height": `${headerHeight}px` }}
      >
        <div className={heroIsVisible && pinnedHero ? "pointer-events-auto min-h-full w-full" : "min-h-full w-full"}>
          <PageWrapper key={pathname}>
            <Outlet />
          </PageWrapper>
        </div>
      </main>
      <div className={`relative ${contentLayerZ} bg-white`}>
        <NursingFooter bgClass="bg-[#223F7F33]" />
      </div>
      <ScrollToTop />
    </>
  );
};

const LayoutSwitcher = () => {
  return (
    <HeroProvider>
      <AccessibilityProvider>
        <InnerLayout />
      </AccessibilityProvider>
    </HeroProvider>
  );
};

export default LayoutSwitcher;
