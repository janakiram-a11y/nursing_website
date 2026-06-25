import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { T } from "@/theme";

const PROGRAM_ITEMS = [
  { label: "B.Sc.", path: "/nursing-academics/bsc-nursing" },
  { label: "P.B.B.Sc", path: "/nursing-academics/post-basic-bsc-nursing" },
  { label: "M.Sc.", path: "/nursing-academics/msc-nursing" },
];

const ChevronDown = ({ isOpen }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}
    aria-hidden
  >
    <path
      d="M2.5 4.5L6 8L9.5 4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PANEL_WIDTH = 260;
const VIEWPORT_MARGIN = 16;

const ProgramsDropdown = ({ isActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const closeTimer = useRef(null);

  const updatePosition = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1440;
    const left = Math.max(
      VIEWPORT_MARGIN,
      Math.min(rect.left, viewportWidth - PANEL_WIDTH - VIEWPORT_MARGIN)
    );
    setCoords({ top: rect.bottom + 8, left });
  };

  const open = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    updatePosition();
    setIsOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsOpen(false), 180);
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const closeNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setIsOpen(false);
  };

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleScroll = (e) => {
      if (menuRef.current && menuRef.current.contains(e.target)) return;
      setIsOpen(false);
    };
    const handleResize = () => setIsOpen(false);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const baseTriggerClasses = `${T.font.family} text-[1rem] leading-[1.25rem] transition-all duration-300 relative group h-full flex items-center select-none academics-nav-link cursor-pointer whitespace-nowrap`;
  const activeColor =
    isActive || isOpen
      ? `text-[#223F7F] ${T.font.weight.bold} academics-nav-item--active`
      : `${T.font.weight.medium} text-[#4A5565] hover:text-[#223F7F]`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`${baseTriggerClasses} ${activeColor} gap-[6px]`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onMouseEnter={open}
        onMouseLeave={scheduleClose}
        onFocus={open}
        onBlur={scheduleClose}
        onClick={() => (isOpen ? closeNow() : open())}
      >
        <span className="relative py-1">
          Courses
          <span
            className={`academics-nav-underline absolute bottom-0 left-0 h-[2px] bg-[#223F7F] transition-all duration-300 ease-out ${
              isActive || isOpen ? "w-3/4" : "w-0 group-hover:w-3/4"
            }`}
          />
        </span>
        <ChevronDown isOpen={isOpen} />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className="fixed z-[9999]"
            style={{ top: coords.top, left: coords.left }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div
              className="bg-white border border-[#223F7F] rounded-[10px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] py-2"
              style={{ width: PANEL_WIDTH }}
            >
              {PROGRAM_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={closeNow}
                  className={`flex items-center justify-between gap-3 px-4 py-3 text-[0.9375rem] ${T.font.family} ${T.font.weight.semibold} transition-colors border-b border-gray-50 last:border-0 text-[#223F7F] hover:bg-[#FBECEA]`}
                >
                  <span>{item.label}</span>
                  <span className="text-[#223F7F] opacity-80">
                    <ChevronRight />
                  </span>
                </Link>
              ))}
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default ProgramsDropdown;
