import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";

const LOGIN_ORFUS = "https://login.orfus.in/";
const LOGIN_ASRAM_EDU = "https://login.asram.edu.in/";

function isLoopbackOrLocalDevHost(h) {
  return h === "localhost" || h === "127.0.0.1" || h === "::1" || h.endsWith(".localhost");
}
function isAsramOrfusSiteHost(h) {
  return h === "asram.orfus.in" || h === "www.asram.orfus.in" || h.endsWith(".asram.orfus.in");
}
function isAsramEduSiteHost(h) {
  return h === "asram.edu.in" || h === "www.asram.edu.in" || h.endsWith(".asram.edu.in") || h === "asram.orfus.in" || h === "www.asram.orfus.in" || h.endsWith(".asram.orfus.in");
}
function getExternalPortalLoginUrl() {
  if (typeof window === "undefined") return null;
  const h = String(window.location.hostname || "").toLowerCase().replace(/\.$/, "");
  if (isLoopbackOrLocalDevHost(h)) return LOGIN_ORFUS;
  if (isAsramEduSiteHost(h)) return LOGIN_ASRAM_EDU;
  if (isAsramOrfusSiteHost(h)) return LOGIN_ORFUS;
  return null;
}
function navigateToPortal(url) {
  if (!url || typeof window === "undefined") return;
  try {
    window.top.location.assign(url);
  } catch {
    window.location.assign(url);
  }
}

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, centerX: 0 });
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const timeoutRef = useRef(null);
  const { pathname } = useLocation();
  const externalLoginUrl = getExternalPortalLoginUrl();

  const updatePosition = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setCoords({ top: rect.bottom + 12, centerX: rect.left + rect.width / 2 });
    }
  };
  const handleMouseEnter = () => {
    if (window.matchMedia("(hover: hover)").matches) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      updatePosition();
      setIsOpen(true);
    }
  };
  const handleMouseLeave = () => {
    if (window.matchMedia("(hover: hover)").matches) {
      timeoutRef.current = setTimeout(() => setIsOpen(false), 200);
    }
  };
  const toggleDropdown = (e) => {
    e.stopPropagation();
    if (!isOpen) updatePosition();
    setIsOpen((prev) => !prev);
  };

  useEffect(() => () => timeoutRef.current && clearTimeout(timeoutRef.current), []);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && buttonRef.current && !buttonRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleScrollOrResize = () => isOpen && setIsOpen(false);
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("scroll", handleScrollOrResize, true);
      window.addEventListener("resize", handleScrollOrResize);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScrollOrResize, true);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isOpen]);

  const profileLinks = [
    { to: "/student-profile", label: "Student" },
    { to: "/faculties-profile", label: "Staff" },
    { to: "/parent-profile", label: "Parent" },
    { to: "/partner-profile", label: "Partner" },
  ];

  const linkClass = (path) =>
    `px-4 py-3 text-[0.875rem] transition-colors border-b border-gray-50 last:border-0 ${
      pathname === path ? "text-[#223F7F] font-bold bg-gray-50 font-montserrat" : "text-[#223F7F] hover:bg-gray-200 font-montserrat"
    }`;

  return (
    <div className="flex items-center justify-center h-full gap-1" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <button ref={buttonRef} className="profile-trigger-btn w-[32px] h-[32px] rounded-full flex items-center justify-center shadow-sm transform-none transition-none hover:scale-100" style={{ backgroundColor: "white" }} aria-label="Profile Menu" onClick={toggleDropdown}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M20 21C20 19.6044 20 18.9067 19.8278 18.3389C19.44 17.0605 18.4395 16.06 17.1611 15.6722C16.5933 15.5 15.8956 15.5 14.5 15.5H9.5C8.10444 15.5 7.40665 15.5 6.83886 15.6722C5.56045 16.06 4.56004 17.0605 4.17224 18.3389C4 18.9067 4 19.6044 4 21M16.5 7.5C16.5 9.98528 14.4853 12 12 12C9.51472 12 7.5 9.98528 7.5 7.5C7.5 5.01472 9.51472 3 12 3C14.4853 3 16.5 5.01472 16.5 7.5Z" stroke="#223F7F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="flex items-center justify-center cursor-pointer" onClick={toggleDropdown}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}>
          <path d="M2.5 4.5L6 8L9.5 4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {isOpen &&
        createPortal(
          <div ref={dropdownRef} className="absolute w-max min-w-[100px] bg-white rounded-l-[8px] rounded-br-[8px] rounded-tr-none shadow-[0_4px_20px_rgba(0,0,0,0.1)] py-2 border border-[#223F7F]" style={{ top: coords.top, left: coords.centerX, transform: "translateX(-50%)", zIndex: 9999, position: "fixed" }}>
            <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white transform rotate-45 border-t border-l border-[#223F7F]" style={{ zIndex: 1 }} />
            <div className="relative z-10 flex flex-col bg-white rounded-[8px]">
              {profileLinks.map(({ to, label }) =>
                externalLoginUrl ? (
                  <a key={to} href={externalLoginUrl} className={`${linkClass(to)} block no-underline`} onClick={(e) => {
                    const url = getExternalPortalLoginUrl();
                    setIsOpen(false);
                    if (!url) return;
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    e.stopPropagation();
                    navigateToPortal(url);
                  }} rel="noopener noreferrer">
                    {label}
                  </a>
                ) : (
                  <Link key={to} to={to} className={linkClass(to)} onClick={() => setIsOpen(false)}>
                    {label}
                  </Link>
                )
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default ProfileDropdown;
