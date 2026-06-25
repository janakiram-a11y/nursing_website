import React, { useState, useEffect, useCallback } from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { useAccessibility } from "@/context/AccessibilityContext";
import { RAJA_RAM_MOHAN_ROY_WIKIPEDIA_URL } from "@/constants/rajaRamMohanRoyHeroSlide";

const HERO_CTA_BUTTON_CLASS =
    "relative z-[60] inline-flex cursor-pointer items-center justify-center rounded-[6px] border-0 bg-black px-6 py-3 font-montserrat text-[1rem] font-medium text-white no-underline transition-colors hover:bg-[#1a1a1a] md:px-8 md:py-3.5 md:text-[1.125rem]";

const NEW_TAB_LINK_REL = "noopener noreferrer";

const getHeroCtaHref = (cta) => {
    if (!cta) return null;
    if (typeof cta.href === "string" && cta.href.trim()) return cta.href.trim();
    if (typeof cta.to === "string" && cta.to.trim()) {
        const to = cta.to.trim();
        return /^https?:\/\//i.test(to) ? to : to.startsWith("/") ? to : `/${to}`;
    }
    return null;
};

function HeroSlideCta({ cta, fallbackHref, wrapperClassName = "relative z-[60] flex w-full justify-start" }) {
    const href = getHeroCtaHref(cta) || fallbackHref;
    if (!href || !cta?.label) return null;
    return (
        <div className={wrapperClassName}>
            <a
                href={href}
                target="_blank"
                rel={NEW_TAB_LINK_REL}
                className={HERO_CTA_BUTTON_CLASS}
                onClick={(e) => e.stopPropagation()}
            >
                {cta.label}
            </a>
        </div>
    );
}

const SLIDE_INTERVAL_MS = 4000;

const preventSingleWordLastLine = (text) => {
    if (typeof text !== "string") return text;
    const trimmed = text.trim();
    const parts = trimmed.split(/\s+/);
    if (parts.length < 3) return trimmed;
    return `${parts.slice(0, -2).join(" ")} ${parts[parts.length - 2]}\u00A0${parts[parts.length - 1]}`;
};

const CommonHeroImageSlider = ({
    heroBgImages = [],
    heroSlides = [],
    imageContent,
    className = "!py-12 md:!py-0 !lg:pl-[120px] !lg:pr-[120px]",
    alignmentClass = "items-center",
    heightClass,
    heroSlideIntervalMs,
}) => {
    const accessibility = useAccessibility();
    const [activeIndex, setActiveIndex] = useState(0);

    const count = heroBgImages.length;

    const slideEntry = (idx) => {
        const s = heroSlides[idx];
        if (s == null) return null;
        return typeof s === "object" && s !== null ? s : { text: s };
    };

    const slideText = (idx) => {
        const entry = slideEntry(idx);
        if (!entry?.text) return "";
        return preventSingleWordLastLine(entry.text);
    };

    const slideTitleLines = (idx) => {
        const entry = slideEntry(idx);
        if (!entry) return null;
        if (Array.isArray(entry.titleLines) && entry.titleLines.length > 0) {
            return entry.titleLines;
        }
        const text = entry.text;
        if (typeof text === "string" && text.includes("\n")) {
            return text.split("\n").map((line) => line.trim()).filter(Boolean);
        }
        return null;
    };

    const slideDescription = (idx) => {
        const entry = slideEntry(idx);
        if (!entry?.description) return null;
        const { description } = entry;
        if (Array.isArray(description)) return description.filter(Boolean);
        if (typeof description === "string") return [description];
        return null;
    };

    const slideCta = (idx) => {
        const entry = slideEntry(idx);
        if (!entry?.cta || typeof entry.cta !== "object") return null;
        const { label, to, href } = entry.cta;
        if (!label || (!to && !href)) return null;
        return { label, to, href };
    };

    const slideLabel = (idx) => {
        const entry = slideEntry(idx);
        const raw = entry?.slideLabel ?? entry?.badge;
        if (typeof raw !== "string") return null;
        const trimmed = raw.trim();
        return trimmed || null;
    };

    const slideLayout = (idx) => {
        const layout = slideEntry(idx)?.slideLayout;
        return typeof layout === "string" ? layout : null;
    };

    const slideSubtitle = (idx) => {
        const sub = slideEntry(idx)?.subtitle;
        return typeof sub === "string" && sub.trim() ? sub.trim() : null;
    };

    const slideObjectPosition = (idx) => {
        const pos = slideEntry(idx)?.objectPosition;
        return typeof pos === "string" && pos.trim() ? pos.trim() : null;
    };

    const slideDurationMs = useCallback(
        (idx) => {
            const entry = slideEntry(idx);
            if (entry && Number.isFinite(entry.slideDurationMs) && entry.slideDurationMs > 0) {
                return Math.round(entry.slideDurationMs);
            }
            if (Number.isFinite(heroSlideIntervalMs) && heroSlideIntervalMs > 0) {
                return Math.round(heroSlideIntervalMs);
            }
            return SLIDE_INTERVAL_MS;
        },
        [heroSlides, heroSlideIntervalMs]
    );

    useEffect(() => {
        if (count < 2) return undefined;
        const id = window.setTimeout(() => {
            setActiveIndex((prev) => (prev + 1) % count);
        }, slideDurationMs(activeIndex));
        return () => window.clearTimeout(id);
    }, [activeIndex, count, slideDurationMs]);

    const goToSlide = useCallback(
        (idx) => {
            if (idx === activeIndex || idx < 0 || idx >= count) return;
            setActiveIndex(idx);
        },
        [activeIndex, count]
    );

    const activeDescription = slideDescription(activeIndex);
    const activeCta = slideCta(activeIndex);
    const activeSlideLabel = slideLabel(activeIndex);
    const activeIsCommemorativeSlide = slideLayout(activeIndex) === "commemorative";
    const activeSubtitle = slideSubtitle(activeIndex);
    const activeHidesHeroGradient = activeIsCommemorativeSlide;

    return (
        <section
            className={`
                asram-hero-banner asram-hero-image-slider relative w-full
                ${heightClass ? heightClass : "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]"}
                overflow-hidden
                flex flex-col
            `}
            aria-roledescription={count > 1 ? "carousel" : undefined}
            aria-label={count > 1 ? "Page highlights" : undefined}
        >
            <div
                className={`absolute inset-0 w-full h-full ${
                    activeHidesHeroGradient ? "bg-transparent" : "bg-[rgba(0,0,0,0.35)]"
                }`}
            >
                {heroBgImages.map((src, i) => {
                    const slidePos = slideObjectPosition(i);
                    return (
                        <img
                            key={src}
                            src={src}
                            alt=""
                            loading={i === 0 ? "eager" : "lazy"}
                            fetchPriority={i === 0 ? "high" : "auto"}
                            decoding="async"
                            className={`
                                absolute inset-0 w-full h-full object-cover
                                transition-opacity duration-700
                                ${slidePos ? "" : "object-[50%_15%] sm:object-center"}
                                ${i === activeIndex ? "opacity-100 z-[1]" : "opacity-0 z-0 pointer-events-none"}
                            `}
                            style={slidePos ? { objectPosition: slidePos } : undefined}
                        />
                    );
                })}

                <div
                    className={`absolute inset-0 z-[2] pointer-events-none transition-opacity duration-500 ease-out ${
                        activeHidesHeroGradient ? "opacity-0" : "opacity-100"
                    }`}
                    style={{
                        background:
                            "linear-gradient(294deg, rgba(255, 255, 255, 0) 10%, rgba(71, 71, 83, 0.23) 50%, #223f7f 83%)",
                    }}
                    aria-hidden
                />
            </div>

            {count > 1 && (
                <div
                    className="absolute bottom-6 sm:bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/10 bg-black/25 px-3 py-2 backdrop-blur-sm"
                    role="tablist"
                    aria-label="Hero banner slides"
                >
                    {heroBgImages.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            role="tab"
                            aria-selected={i === activeIndex}
                            aria-label={
                                slideLabel(i)
                                    ? `${slideLabel(i)} — slide ${i + 1} of ${count}`
                                    : `Slide ${i + 1} of ${count}`
                            }
                            onClick={() => goToSlide(i)}
                            className={`
                                h-2.5 rounded-full
                                focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent
                                ${i === activeIndex
                                    ? "w-9 bg-white shadow-[0_0_16px_rgba(255,255,255,0.55)] scale-100"
                                    : "w-2.5 bg-white/45 hover:bg-white/70 hover:scale-110"
                                }
                            `}
                        />
                    ))}
                </div>
            )}

            {activeIsCommemorativeSlide ? (
                <div className="asram-hero-commemorative-overlay absolute inset-0 z-[35]">
                    <div className="pointer-events-auto mx-auto flex h-full w-full max-w-[1440px] min-w-0 px-5 sm:px-6 md:px-10 lg:px-[120px]">
                        <div
                            className="asram-hero-commemorative-copy flex w-full max-w-[1200px] flex-col items-start gap-[22px] pt-8 text-left text-white sm:pt-12 md:pt-16 lg:pt-[90px]"
                            data-scale={accessibility?.fontScale ?? 1}
                            style={
                                accessibility
                                    ? { "--cancercare-scale": accessibility.fontScale }
                                    : undefined
                            }
                        >
                            <div className="flex w-full flex-col items-start gap-14 sm:gap-16 md:gap-[4.5rem]">
                                {activeSlideLabel ? (
                                    <span className="inline-flex shrink-0 items-center rounded-[9px] bg-white px-5 py-[8px] font-montserrat text-[0.875rem] font-bold leading-[1.125rem] text-[#223F7F]">
                                        {activeSlideLabel}
                                    </span>
                                ) : null}
                                <h1 className="asram-hero-slide-title font-montserrat text-[2rem] font-bold leading-[1.9rem] text-white sm:text-[2.75rem] sm:leading-[2.65rem] md:text-[3.75rem] md:leading-[3.625rem]">
                                    {slideTitleLines(activeIndex)?.map((line) => (
                                        <span key={line} className="block md:whitespace-nowrap">
                                            {preventSingleWordLastLine(line)}
                                        </span>
                                    )) ?? slideText(activeIndex)}
                                </h1>
                            </div>
                            {activeSubtitle ? (
                                <p className="font-montserrat text-[1.125rem] font-normal leading-[1.35] text-white sm:text-[1.375rem] md:text-[1.5rem] md:leading-[1.45]">
                                    {activeSubtitle}
                                </p>
                            ) : null}
                            {activeDescription ? (
                                <p className="max-w-[548px] font-montserrat text-[1rem] font-medium leading-[1.65] text-white sm:text-[1.125rem] sm:leading-[1.7] md:text-[1.375rem] md:leading-[1.875rem]">
                                    {activeDescription.join(" ")}
                                </p>
                            ) : null}
                            <HeroSlideCta
                                cta={activeCta}
                                fallbackHref={RAJA_RAM_MOHAN_ROY_WIKIPEDIA_URL}
                            />
                        </div>
                    </div>
                </div>
            ) : null}

            <PageSection
                sectionClassName={`relative z-10 h-full flex ${alignmentClass} min-h-[inherit]`}
                className={`${className} ${activeIsCommemorativeSlide ? "!hidden" : ""}`}
                bg="transparent"
            >
                <div
                    className="asram-content-wrapper w-full min-h-[inherit] flex flex-col"
                    data-scale={accessibility?.fontScale ?? 1}
                    style={accessibility ? { "--cancercare-scale": accessibility.fontScale } : undefined}
                >
                    {heroSlides.length > 0 && !activeIsCommemorativeSlide && (
                        <div className="cancercare-hero flex min-h-[inherit] w-full flex-col items-center justify-center text-white md:block md:text-left">
                            {activeSlideLabel ? (
                                <p className="mb-3 flex justify-center px-4 sm:px-0 md:mb-4 md:justify-start">
                                    <span
                                        className="inline-flex items-center gap-2 rounded-full border border-white/55 px-3 py-1 font-montserrat text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-[#1a1a1a] shadow-[0_4px_20px_rgba(245,158,11,0.55)] sm:px-4 sm:py-1.5 sm:text-[0.75rem]"
                                        style={{
                                            background:
                                                "linear-gradient(118deg, #FDE68A 0%, #FBBF24 38%, #F59E0B 72%, #EA580C 100%)",
                                        }}
                                    >
                                        <span
                                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1a1a1a]/80"
                                            aria-hidden
                                        />
                                        {activeSlideLabel}
                                    </span>
                                </p>
                            ) : null}
                            <h1
                                key={activeIndex}
                                className="
                                    asram-hero-slide-title
                                    max-w-[1000px] px-4 font-montserrat font-bold
                                    text-[clamp(18px,5vw,24px)] leading-[1.2] text-white
                                    whitespace-normal text-center
                                    sm:px-0 sm:text-[2rem] md:text-left md:text-[2.75rem] lg:text-[3.5rem] sm:leading-[1.1]
                                "
                                style={{
                                    textShadow:
                                        "0 2px 12px rgba(0,0,0,0.6), 0 0 40px rgba(0,0,0,0.3)",
                                }}
                            >
                                {slideTitleLines(activeIndex) ? (
                                    slideTitleLines(activeIndex).map((line) => (
                                        <span key={line} className="block">
                                            {preventSingleWordLastLine(line)}
                                        </span>
                                    ))
                                ) : (
                                    slideText(activeIndex)
                                )}
                            </h1>
                            {activeDescription ? (
                                <div className="mt-6 flex w-full max-w-[600px] flex-col items-center text-center md:items-start md:text-left">
                                    {activeDescription.map((line) => (
                                        <p
                                            key={line}
                                            className="mb-0 font-montserrat text-[1rem] font-medium leading-[1.36] text-white md:text-[1.375rem]"
                                        >
                                            {line}
                                        </p>
                                    ))}
                                </div>
                            ) : null}
                            <HeroSlideCta
                                cta={activeCta}
                                wrapperClassName="relative z-[60] mt-6 flex w-full justify-center md:justify-start"
                            />
                            {imageContent && !activeDescription && !activeCta && (
                                <div className="mt-6 flex w-full flex-col items-center text-center md:items-start md:text-left">
                                    {imageContent}
                                </div>
                            )}
                        </div>
                    )}
                    {!heroSlides.length && imageContent && (
                        <div className="cancercare-hero flex w-full flex-col items-center text-center text-white md:block md:text-left">
                            {imageContent}
                        </div>
                    )}
                </div>
            </PageSection>
        </section>
    );
};

export default CommonHeroImageSlider;
