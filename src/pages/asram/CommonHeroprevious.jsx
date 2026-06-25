import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from "react";
import PageSection from "@/features/common/layout/PageContainer";
import CarouselSlideIcon from "@/assets/icons/CarouselSlideIcon";
import { useAccessibility } from "@/context/AccessibilityContext";
import { useHero } from "@/context/HeroContext";
import { HOSPITAL_HERO_FALLBACK_IMAGE } from "@/constants/hospitalPageFallbacks";
import {
    HERO_PHOTO_GRADIENT_DESKTOP,
    HERO_PHOTO_GRADIENT_MOBILE,
} from "@/constants/heroPhotoOverlays";
import { ACADEMICS_SHELL_CLASS } from "@/constants/academicsLayout";
import {
    COMPACT_TITLE_STRIP_BG,
    HERO_COMPACT_STRIP_HEIGHT_CLASS,
    HERO_COMPACT_STRIP_INNER_PADDING_CLASS,
    HERO_COMPACT_STRIP_TITLE_H1_CLASS,
} from "@/constants/heroCompactStrip";
import {
    subscribeHeroScrollCompact,
    HERO_SCROLL_COMPACT_ENTER,
    HERO_SCROLL_COMPACT_ENTER_HEIGHT_FRACTION,
    HERO_SCROLL_COMPACT_FLOW_TOP_REFRESH_MAX_SCROLL,
    HERO_SCROLL_COMPACT_MIN_ENTER,
} from "@/utils/heroScrollCompact";

const HERO_FALLBACK_IMAGE = HOSPITAL_HERO_FALLBACK_IMAGE;
/** Cap while expanded — bounded max-height pairs with strip for discrete height (no transition). */
const STRIP_EXPAND_CAP = "max-h-[min(100vh,960px)]";

/** Same combined gradient + image as `CancerCarePage` hero (`cancercare-hero`). */
const CANCER_CARE_HERO_GRADIENT =
    "linear-gradient(289deg, rgba(255, 255, 255, 0) 0%, rgba(71, 71, 71, 0.33) 51%, #223f7f 89%)";

const CommonHeroPrevious = ({
    title,
    bgImage,
    heroImagePosition = "50% 50%",
    /** Alias used by news/events heroes (`"top"` → anchored photo crop). */
    heroObjectPosition,
    children,
    showPagination = false,
    className = "!py-8 sm:!py-12 md:!py-0 !px-4 sm:px-6 md:!px-10 lg:!px-[120px]",
    alignmentClass = "items-center",
    heightClass,
    /** When true, title carries its own font sizes (e.g. department hero: prefix line + name line). */
    stackedDepartmentHero = false,
    /** Use Cancer Care hospital–style gradient baked into `background-image` (not img + overlays). */
    cancerCareHeroGradient = false,
    /**
     * Hospital CMS pages: never use the stock `HERO_FALLBACK_IMAGE` when `heroImageUrl` is empty.
     * Uses brand gradient / solid layer only (set via `setHero` from hospital layouts).
     */
    suppressDefaultHeroImage = false,
    /**
     * Single-image hero: collapse to a fixed strip on scroll (same behavior as `CommonHeroImageSlider`).
     * Opt-in so existing `bgImage` heroes stay unchanged.
     */
    heroCollapseOnScroll = false,
    /** From `setHero`; when false, disables collapse even if `heroCollapseOnScroll` is true. */
    heroScrollCompact,
    /** Optional overlay gradient for mobile + desktop tint bands over the background image. */
    overlayGradient,
    /** Apply the strong left-to-right blue gradient on desktop too (matches mobile). */
    leftBlueGradient = false,
}) => {
    const accessibility = useAccessibility();
    const { heroData, setHeroCompact } = useHero();
    const scale = accessibility?.fontScale ?? 1;
    const isScaled = scale !== 1;
    const [imgError, setImgError] = useState(false);

    const sectionRef = useRef(null);
    const compactEnterScrollRef = useRef(HERO_SCROLL_COMPACT_ENTER);
    /** In-flow document top of hero; do not derive from sticky “stuck” frames mid-scroll. */
    const heroFlowTopDocRef = useRef(null);

    const scrollStripEnabled =
        Boolean(heroCollapseOnScroll) && heroScrollCompact !== false;
    const compact = scrollStripEnabled && Boolean(heroData.compact);
    const compactTitleSolidStrip = scrollStripEnabled && compact && Boolean(title);

    const mobileGradient = overlayGradient || HERO_PHOTO_GRADIENT_MOBILE;
    const desktopGradient = leftBlueGradient
        ? mobileGradient
        : overlayGradient || HERO_PHOTO_GRADIENT_DESKTOP;

    const getCompactEnterScrollY = useCallback(() => compactEnterScrollRef.current, []);

    const resolvedImagePosition =
        heroObjectPosition === "top"
            ? "50% 0%"
            : heroObjectPosition || heroImagePosition;

    /** Tighter vertical crop while compact: anchor lower in frame. */
    const compactImagePosition = "42% 54%";

    useEffect(() => {
        setImgError(false);
    }, [bgImage]);

    const useStockFallback = !suppressDefaultHeroImage && (imgError || !bgImage);
    const displayBgImage = useStockFallback ? HERO_FALLBACK_IMAGE : bgImage;
    const showPhotoLayer =
        cancerCareHeroGradient ||
        (!suppressDefaultHeroImage && displayBgImage) ||
        (suppressDefaultHeroImage && bgImage && !imgError);

    const expandedHeight =
        heightClass ||
        "min-h-[220px] sm:min-h-[280px] md:min-h-[400px] h-auto sm:h-[400px] md:h-[500px] lg:h-[600px]";

    /** Document scrollY past which the full hero is considered “passed” → compact strip. */
    useLayoutEffect(() => {
        if (!scrollStripEnabled || compact) return undefined;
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
    }, [
        scrollStripEnabled,
        compact,
        expandedHeight,
        heightClass,
        bgImage,
        displayBgImage,
        cancerCareHeroGradient,
        suppressDefaultHeroImage,
        imgError,
    ]);

    useEffect(() => {
        if (!scrollStripEnabled) {
            setHeroCompact(false);
            return undefined;
        }
        return subscribeHeroScrollCompact(setHeroCompact, { getCompactEnterScrollY });
    }, [scrollStripEnabled, setHeroCompact, getCompactEnterScrollY]);

    const backdropBase = compactTitleSolidStrip
        ? "absolute inset-0 w-full h-full overflow-hidden rounded-b-xl"
        : cancerCareHeroGradient
          ? "absolute inset-0 w-full h-full"
          : `absolute inset-0 w-full h-full bg-[rgba(0,0,0,0.35)]${
                scrollStripEnabled && compact && !cancerCareHeroGradient
                    ? " overflow-hidden rounded-b-xl"
                    : ""
            }`;

    return (
        <section
            ref={sectionRef}
            className={`
        asram-hero-banner relative w-full overflow-x-hidden
        ${
            scrollStripEnabled
                ? "overflow-hidden [overflow-anchor:none] transition-[max-height] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] motion-reduce:transition-none"
                : ""
        }
        ${
            scrollStripEnabled
                ? compact
                    ? `${HERO_COMPACT_STRIP_HEIGHT_CLASS}`
                    : `${expandedHeight} ${STRIP_EXPAND_CAP}`
                : expandedHeight
        }
        overflow-hidden
        flex flex-col
        ${scrollStripEnabled && compact ? "pointer-events-none" : ""}
      `}
        >
            <div className={backdropBase}>
                {compactTitleSolidStrip ? (
                    <div
                        className="absolute inset-0 w-full h-full"
                        style={{ backgroundColor: COMPACT_TITLE_STRIP_BG }}
                        aria-hidden
                    />
                ) : cancerCareHeroGradient ? (
                    <div
                        className="absolute inset-0 w-full h-full"
                        style={{
                            backgroundImage: `${CANCER_CARE_HERO_GRADIENT}, url('${displayBgImage}')`,
                            backgroundSize: "cover",
                            backgroundRepeat: "no-repeat",
                            /* Per-layer positions: gradient fill, photo anchored (avoid bg-center overriding) */
                            backgroundPosition: `center center, ${resolvedImagePosition}`,
                        }}
                    />
                ) : suppressDefaultHeroImage && (!bgImage || imgError) ? (
                    <>
                        <div className="absolute inset-0 w-full h-full bg-[#223F7F]" aria-hidden />
                        <div
                            className="absolute inset-0 block md:hidden"
                            style={{ background: mobileGradient }}
                        />
                        <div
                            className="absolute inset-0 hidden md:block"
                            style={{ background: desktopGradient }}
                        />
                    </>
                ) : (
                    <>
                        {showPhotoLayer && displayBgImage ? (
                            <img
                                src={displayBgImage}
                                alt=""
                                loading="eager"
                                fetchPriority="high"
                                decoding="sync"
                                onError={() => setImgError(true)}
                                className="w-full h-full object-cover"
                                style={{
                                    objectPosition:
                                        scrollStripEnabled && compact
                                            ? compactImagePosition
                                            : resolvedImagePosition,
                                }}
                            />
                        ) : null}

                        <div
                            className="absolute inset-0 block md:hidden"
                            style={{ background: mobileGradient }}
                        />

                        <div
                            className="absolute inset-0 hidden md:block"
                            style={{ background: desktopGradient }}
                        />
                    </>
                )}
            </div>

            <PageSection
                sectionClassName={`relative z-10 min-h-0 w-full ${
                    scrollStripEnabled && compact
                        ? `flex flex-1 flex-col justify-center ${HERO_COMPACT_STRIP_INNER_PADDING_CLASS}`
                        : `flex h-full ${alignmentClass} min-h-[inherit]`
                }`}
                className={`${scrollStripEnabled && compact ? "!py-0 md:!py-0 !px-0" : className}`}
                bg="transparent"
            >
                <div
                    className={`pointer-events-auto asram-content-wrapper cancercare-hero w-full text-white flex flex-col max-w-full min-w-0 ${
                        stackedDepartmentHero ? "items-start text-left" : ""
                    } ${
                        scrollStripEnabled && compact && !stackedDepartmentHero
                            ? `min-h-0 items-start overflow-hidden py-0 text-left ${ACADEMICS_SHELL_CLASS}`
                            : stackedDepartmentHero
                              ? ""
                              : "items-center text-center md:block md:text-left"
                    }`}
                    data-scale={scale}
                    style={isScaled ? { "--cancercare-scale": scale, "--hero-scale": scale } : undefined}
                >
                    {title ? (
                        <h1
                            className={`
                text-white
                ${
                    stackedDepartmentHero
                        ? "mb-0 font-montserrat w-full max-w-[1200px] text-left"
                        : compact && scrollStripEnabled
                          ? HERO_COMPACT_STRIP_TITLE_H1_CLASS
                          : "text-[1.375rem] sm:text-[1.75rem] md:text-[2.5rem] lg:text-[3.125rem] xl:text-[3.75rem] leading-[1.15] sm:leading-[1.2] md:leading-[1.1] lg:leading-[3.375rem] mb-4 sm:mb-6 font-montserrat"
                }
                ${isScaled && !stackedDepartmentHero && !(scrollStripEnabled && compact) ? "hero-title-scaled" : ""}
              `}
                        >
                            {title}
                        </h1>
                    ) : null}
                    {children && !(scrollStripEnabled && compact) ? (
                        <div
                            className={`w-full max-w-full min-w-0 ${isScaled ? "hero-text-scaled" : ""}`}
                            style={isScaled ? { ["--hero-scale"]: scale } : undefined}
                        >
                            {children}
                        </div>
                    ) : null}
                </div>
            </PageSection>

            {showPagination && (
                <div className="hidden md:block">
                    {/* <CarouselSlideIcon activeIndex={0} /> */}
                </div>
            )}
        </section>
    );
};

export default CommonHeroPrevious;
