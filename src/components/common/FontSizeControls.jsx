import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { useAccessibility } from "@/context/AccessibilityContext";

/**
 * Font size: segmented control — one pill with [ A− | 100% | A+ ]
 * Or layout="zoom": circular magnifying-glass style [ zoom-out | % | zoom-in ]
 */
const variants = {
  light: {
    track: "bg-white/10 rounded-full overflow-hidden border border-white/25 shadow-inner",
    divider: "w-px bg-white/25 shrink-0",
    btn: "text-white/95 hover:bg-white/15 hover:text-white",
    btnActive: "bg-white/25 text-white",
    disabled: "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-white/95",
    label: "text-white/60",
    circle: "bg-transparent text-white/95 hover:bg-white/10 hover:text-white",
    circleDisabled: "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent",
  },
  dark: {
    track: "bg-[#223F7F]/8 rounded-full overflow-hidden border border-[#223F7F]/25 shadow-sm",
    divider: "w-px bg-[#223F7F]/25 shrink-0",
    btn: "text-[#223F7F] hover:bg-[#223F7F]/12 hover:text-[#223F7F]",
    btnActive: "bg-[#223F7F]/18 text-[#223F7F]",
    disabled: "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[#223F7F]",
    label: "text-[#223F7F]/60",
    circle: "bg-transparent text-[#223F7F] hover:bg-[#223F7F]/10",
    circleDisabled: "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent",
  },
};

const sizes = {
  sm: "h-6 text-[0.625rem] sm:text-[0.6875rem] font-medium",
  md: "h-7 text-[0.6875rem] sm:text-[0.75rem] font-medium",
};

export default function FontSizeControls({ variant = "light", size = "sm", showLabel = false, layout = "pill", className = "" }) {
  const accessibility = useAccessibility();
  const [zoomOpen, setZoomOpen] = useState(false);
  const zoomContainerRef = useRef(null);
  const triggerRef = useRef(null);
  const zoomCloseTimeoutRef = useRef(null);
  const [popoverCoords, setPopoverCoords] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!zoomOpen) return;
    const handleClickOutside = (e) => {
      const inTrigger = zoomContainerRef.current && zoomContainerRef.current.contains(e.target);
      const inPopover = e.target.closest("[data-zoom-popover]");
      if (inTrigger || inPopover) return;
      setZoomOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [zoomOpen]);

  useLayoutEffect(() => {
    if (!zoomOpen || layout !== "zoom" || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setPopoverCoords({ top: rect.bottom + 6, left: rect.left });
  }, [zoomOpen, layout]);

  if (!accessibility) return null;

  const v = variants[variant];
  const s = sizes[size];
  const isAtDefault = !accessibility.canReset;
  const percentLabel = `${Math.round(accessibility.fontScale * 100)}%`;

  /* Zoom layout: single button; on hover/focus show popover (like language dropdown), or toggle on click */
  if (layout === "zoom") {
    const triggerClass = `w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-none ring-0 focus:ring-0 focus:outline-none transition-all duration-150 ${v.circle} ${v.circleDisabled}`;
    const noShadowStyle = { boxShadow: "none", outline: "none" };

    const openZoom = () => {
      if (zoomCloseTimeoutRef.current) {
        clearTimeout(zoomCloseTimeoutRef.current);
        zoomCloseTimeoutRef.current = null;
      }
      setZoomOpen(true);
    };
    const closeZoomDelayed = () => {
      zoomCloseTimeoutRef.current = setTimeout(() => setZoomOpen(false), 200);
    };

    const popoverContent = zoomOpen && (
      <div
        data-zoom-popover
        className="zoom-popover fixed z-[99999] flex items-center gap-3 px-4 py-3 bg-[#fafafa] border border-[#e5e7eb] rounded-xl shadow-lg min-w-[220px]"
        role="dialog"
        aria-label="Zoom controls"
        style={{ top: popoverCoords.top, left: popoverCoords.left }}
        onMouseEnter={openZoom}
        onMouseLeave={closeZoomDelayed}
      >
        <span className="zoom-popover-label text-[#374151] text-base font-medium tabular-nums min-w-[3.25rem]">{percentLabel}</span>
        <button
          type="button"
          onClick={accessibility.handleFontSizeDecrease}
          aria-label="Decrease text size"
          disabled={!accessibility.canDecrease}
          className="zoom-popover-minus w-11 h-11 flex items-center justify-center rounded-lg text-[#374151] hover:bg-[#e5e7eb] disabled:opacity-40 disabled:cursor-not-allowed text-xl font-medium leading-none"
        >
          −
        </button>
        <button
          type="button"
          onClick={accessibility.handleFontSizeIncrease}
          aria-label="Increase text size"
          disabled={!accessibility.canIncrease}
          className="zoom-popover-plus w-11 h-11 flex items-center justify-center rounded-lg text-[#374151] hover:bg-[#e5e7eb] disabled:opacity-40 disabled:cursor-not-allowed text-xl font-medium leading-none"
        >
          +
        </button>
        <div className="zoom-popover-divider w-px h-8 bg-[#e5e7eb] shrink-0" aria-hidden />
        <button
          type="button"
          onClick={() => { accessibility.handleFontSizeReset(); setZoomOpen(false); }}
          aria-label="Reset text size"
          disabled={!accessibility.canReset}
          className="zoom-popover-reset px-4 py-2.5 rounded-lg text-base font-medium border border-[#223F7F] text-[#223F7F] bg-transparent hover:bg-[#223F7F]/10 disabled:opacity-40 disabled:cursor-not-allowed min-h-[44px]"
        >
          Reset
        </button>
      </div>
    );

    return (
      <>
        <div
          ref={zoomContainerRef}
          className={`relative inline-flex ${className}`}
          role="group"
          aria-label="Text size"
          onMouseEnter={() => window.matchMedia("(hover: hover)").matches && openZoom()}
          onMouseLeave={() => window.matchMedia("(hover: hover)").matches && closeZoomDelayed()}
        >
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setZoomOpen((o) => !o)}
            onFocus={openZoom}
            onBlur={() => {
              zoomCloseTimeoutRef.current = setTimeout(() => {
                const inPopover = document.querySelector("[data-zoom-popover]")?.contains(document.activeElement);
                if (!inPopover) setZoomOpen(false);
              }, 150);
            }}
            aria-label="Text size / Zoom"
            aria-expanded={zoomOpen}
            aria-haspopup="true"
            title="Text size"
            className={`${triggerClass} font-size-zoom-trigger`}
            style={noShadowStyle}
          >
            <svg className="font-size-zoom-trigger-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>
        </div>
        {typeof document !== "undefined" && popoverContent && createPortal(popoverContent, document.body)}
      </>
    );
  }

  const btnBase = `flex-1 min-w-0 flex items-center justify-center transition-all duration-150 ${v.btn} ${v.disabled} ${s} whitespace-nowrap`;

  return (
    <div className={`inline-flex flex-col gap-1.5 ${className}`} role="group" aria-label="Text size">
      {showLabel && (
        <span className={`text-[0.625rem] uppercase tracking-widest font-medium ${v.label}`}>
          Text size
        </span>
      )}
      <div className={`flex items-stretch w-[88px] sm:w-[96px] ${v.track}`}>
        <button
          type="button"
          onClick={accessibility.handleFontSizeDecrease}
          aria-label="Decrease text size"
          disabled={!accessibility.canDecrease}
          title="Smaller text"
          className={btnBase}
        >
          A−
        </button>
        <div className={v.divider} aria-hidden />
        <button
          type="button"
          onClick={accessibility.handleFontSizeReset}
          aria-label="Reset text size to default"
          disabled={!accessibility.canReset}
          title={isAtDefault ? "Default size" : "Reset to default size"}
          className={`${btnBase} ${isAtDefault ? v.btnActive : ""}`}
        >
          {percentLabel}
        </button>
        <div className={v.divider} aria-hidden />
        <button
          type="button"
          onClick={accessibility.handleFontSizeIncrease}
          aria-label="Increase text size"
          disabled={!accessibility.canIncrease}
          title="Larger text"
          className={btnBase}
        >
          A+
        </button>
      </div>
    </div>
  );
}
