import React, { useState, useEffect, useCallback, useRef } from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { useAccessibility } from "@/context/AccessibilityContext";

const preventSingleWordLastLine = (text) => {
    if (typeof text !== "string") return text;
    const trimmed = text.trim();
    const parts = trimmed.split(/\s+/);
    if (parts.length < 3) return trimmed;
    return `${parts.slice(0, -2).join(" ")} ${parts[parts.length - 2]}\u00A0${parts[parts.length - 1]}`;
};

const CommonHeroVideoAndImage = ({
    bgImage,
    bgVideo,
    heroSlides,
    imageContent,
    className = "!py-12 md:!py-0 !lg:pl-[120px] !lg:pr-[120px]",
    alignmentClass = "items-center",
    heightClass,
    videoDuration,
}) => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [videoStarted, setVideoStarted] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef(null);
    const slideCount = heroSlides?.length || 0;
    const accessibility = useAccessibility();

    // Show image for 2 seconds, then start video
    useEffect(() => {
        if (!bgVideo) return;
        const timer = setTimeout(() => {
            setVideoStarted(true);
            if (videoRef.current) {
                videoRef.current.currentTime = 1.0;
                videoRef.current.play();
            }
        }, 4000);
        return () => clearTimeout(timer);
    }, [bgVideo]);

    const togglePlay = useCallback(() => {
        if (!videoRef.current) return;
        if (isPlaying) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
    }, [isPlaying]);

    const toggleMute = useCallback(() => {
        if (!videoRef.current) return;
        videoRef.current.muted = !isMuted;
        setIsMuted(!isMuted);
    }, [isMuted]);

    // Auto-cycle slides based on video time
    // Sync slides with video time updates
    const handleTimeUpdate = useCallback(() => {
        if (!videoRef.current || slideCount === 0) return;

        const currentTime = videoRef.current.currentTime;
        const duration = videoRef.current.duration;

        // Custom loop point
        if (videoDuration && currentTime >= videoDuration) {
            videoRef.current.currentTime = 1.0;
            videoRef.current.play();
            setActiveSlide(0);
            return;
        }

        // Check if slides have explicit timestamps
        const hasTimestamps = typeof heroSlides[0] === 'object' && 'start' in heroSlides[0];

        if (hasTimestamps) {
            // Find the slide that matches the current time
            const currentSlideIndex = heroSlides.findIndex(slide =>
                currentTime >= slide.start && currentTime < slide.end
            );

            if (currentSlideIndex !== -1 && currentSlideIndex !== activeSlide) {
                setActiveSlide(currentSlideIndex);
            }
        } else if (duration > 0) {
            // Fallback to equal distribution
            const slideDuration = duration / slideCount;
            const currentSlideIndex = Math.floor(currentTime / slideDuration);

            if (currentSlideIndex !== activeSlide && currentSlideIndex < slideCount) {
                setActiveSlide(currentSlideIndex);
            }
        }
    }, [slideCount, activeSlide, heroSlides]);

    // Ensure slides reset when video loops
    const handleVideoEnded = useCallback(() => {
        if (videoRef.current) {
            videoRef.current.currentTime = 1.0;
            videoRef.current.play();
        }
        setActiveSlide(0);
    }, []);

    return (
        <section
            className={`
                asram-hero-banner relative w-full
                ${heightClass ? heightClass : "min-h-[250px] h-auto sm:h-[400px] md:h-[500px] lg:h-[600px]"}
                overflow-hidden
                flex flex-col
            `}
        >
            {/* ============================= */}
            {/* BACKGROUND IMAGE + VIDEO      */}
            {/* ============================= */}
            <div className="absolute inset-0 w-full h-full bg-[rgba(0,0,0,0.35)]">
                {bgImage && (
                    <img
                        src={bgImage}
                        alt="Hero Background"
                        loading="eager"
                        fetchPriority="high"
                        decoding="sync"
                        className={`
                            absolute inset-0 w-full h-full object-cover object-[50%_15%] sm:object-center
                            ${videoStarted ? 'opacity-0' : 'opacity-100'}
                        `}
                    />
                )}
                <video
                    ref={videoRef}
                    src={bgVideo}
                    muted={isMuted}
                    playsInline
                    poster={bgImage}
                    className={`
                        w-full h-full object-cover object-[50%_15%] sm:object-center
                        ${videoStarted ? 'opacity-100' : 'opacity-0'}
                    `}
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={handleVideoEnded}
                    onPlaying={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                />

                {/* Unified Gradient Overlay (Desktop Style for All) */}
                <div
                    className={`absolute inset-0 ${videoStarted && isPlaying ? 'opacity-0' : 'opacity-100'}`}
                    style={{
                        background: "linear-gradient(289deg, rgba(255, 255, 255, 0) 100%, rgba(210, 212, 221, 0.33) 59%, #223f7f 30%)"
                    }}
                />
            </div>

            {/* ============================= */}
            {/* PLAY / PAUSE BUTTON           */}
            {/* ============================= */}
            {videoStarted && (
                <button
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    className="absolute top-5 left-5 z-20 w-[36px] h-[36px] rounded-full flex items-center justify-center bg-black/80 text-white hover:bg-black transition-colors duration-200 cursor-pointer"
                >
                    {isPlaying ? (
                        <svg width="14" height="14" viewBox="0 0 16 20" fill="currentColor">
                            <rect x="1" y="0" width="4" height="20" rx="1" />
                            <rect x="11" y="0" width="4" height="20" rx="1" />
                        </svg>
                    ) : (
                        <svg width="14" height="14" viewBox="0 0 18 20" fill="currentColor" className="ml-0.5">
                            <path d="M2 1.13976C2 0.455399 2.74742 0.0370225 3.33147 0.400466L16.4671 8.26071C17.0262 8.60874 17.0262 11.3913 16.4671 11.7393L3.33147 19.5995C2.74742 19.963 2 19.5446 2 18.8603V1.13976Z" />
                        </svg>
                    )}
                </button>
            )}

            {/* ============================= */}
            {/* HERO CONTENT                  */}
            {/* ============================= */}
            {videoStarted && (
                <button
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="absolute top-5 right-5 z-20 w-[36px] h-[36px] rounded-full flex items-center justify-center bg-black/80 text-white hover:bg-black transition-colors duration-200 cursor-pointer"
                >
                    {isMuted ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none" />
                            <line x1="23" y1="9" x2="17" y2="15" />
                            <line x1="17" y1="9" x2="23" y2="15" />
                        </svg>
                    ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none" />
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                        </svg>
                    )}
                </button>
            )}

            {/* ============================= */}
            {/* HERO CONTENT                  */}
            {/* ============================= */}
            <PageSection
                sectionClassName={`relative z-10 h-full flex ${alignmentClass} min-h-[inherit]`}
                className={className}
                bg="transparent"
            >
                <div
                    className="asram-content-wrapper w-full min-h-[inherit] flex flex-col"
                    data-scale={accessibility?.fontScale ?? 1}
                    style={accessibility ? { "--cancercare-scale": accessibility.fontScale } : undefined}
                >
                    <>
                        {activeSlide >= 0 && videoStarted ? (
                            <div
                                key="slides"
                                className="cancercare-hero w-full text-white flex items-center justify-center min-h-[inherit]"
                            >
                                <h1
                                    className="
                                    text-white font-montserrat font-bold
                                    text-[clamp(18px,5vw,24px)] sm:text-[2rem]
                                    md:text-[2.75rem]
                                    lg:text-[3.5rem]
                                    leading-[1.2] sm:leading-[1.1]
                                    whitespace-normal
                                    text-center
                                    px-4 sm:px-0
                                "
                                    style={{ textShadow: "0 2px 12px rgba(0,0,0,0.6), 0 0 40px rgba(0,0,0,0.3)" }}
                                >
                                    {preventSingleWordLastLine(
                                        typeof heroSlides[activeSlide] === "object"
                                            ? heroSlides[activeSlide].text
                                            : heroSlides[activeSlide]
                                    )}
                                </h1>
                            </div>
                        ) : (
                            <div
                                key="image-content"
                                className="cancercare-hero w-full text-white flex flex-col items-center text-center md:block md:text-left"
                            >
                                {imageContent}
                            </div>
                        )}
                    </>
                </div>
            </PageSection>
        </section>
    );
};

export default CommonHeroVideoAndImage;
