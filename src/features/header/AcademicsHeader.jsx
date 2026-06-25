import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { T } from "@/theme";
const AsramLogoFull = "/assets/asram/ASymbol.png";
const AsramBlueLogo = "/assets/asram/asrambluelogo.png";

const AsramLogo = "/assets/asram/asramcolredlogo.png";
import ShortcutLinks from "./ShortcutLinks";
import ModernHamburger from "@/features/common/ui/ModernHamburger";
import ProgramsDropdown from "./ProgramsDropdown";

import { Link, useLocation } from "react-router-dom";

import { useCollegeContext } from "@/context/CollegeContext";
import { useAccessibility } from "@/context/AccessibilityContext";
import { useHero } from "@/context/HeroContext";
import FontSizeControls from "@/components/common/FontSizeControls";
import { isDepartmentPagesDisabledHost } from "@/config/asramPreviewFeaturesHost";
import { isNonStickyTopBarRoute } from "@/config/headerRouteBehavior";

/* =======================
   SEARCH ICON (SVG)
======================= */
const SearchSvgIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M17.4997 17.5034L13.8831 13.8867"
      stroke="currentColor"
      strokeWidth="1.66667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.16728 15.8333C12.8492 15.8333 15.8339 12.8486 15.8339 9.16667C15.8339 5.48477 12.8492 2.5 9.16728 2.5C5.48538 2.5 2.50061 5.48477 2.50061 9.16667C2.50061 12.8486 5.48538 15.8333 9.16728 15.8333Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* =======================
   NAV ITEM COMPONENT
======================= */
/** Pass through the route when the current nav item has one. */
const resolveNavPath = (item) => item.path ?? null;
const isDepartmentsPath = (pathname) => pathname.startsWith("/departments");
const matchesPath = (pathname, base) =>
  pathname === base || pathname.startsWith(`${base}/`);
const isNavItemActive = (item, pathname) => {
  if (Array.isArray(item.activeMatch) && item.activeMatch.length > 0) {
    return item.activeMatch.some((base) => matchesPath(pathname, base));
  }
  const to = resolveNavPath(item);
  if (to == null) return false;
  if (item.label === "Departments") return isDepartmentsPath(pathname);
  return matchesPath(pathname, to);
};

const NavItem = ({ label, to, isActive, onClick, disabledNav }) => {
  const baseClasses = `${T.font.family} text-[1rem] leading-[1.25rem] transition-all duration-300 relative group h-full flex items-center select-none academics-nav-link`;
  const activeClasses = `text-[#223F7F] ${T.font.weight.bold}`;
  const inactiveClasses = `${T.font.weight.medium} text-[#4A5565] hover:text-[#223F7F]`;
  const linkPointer = "cursor-pointer";
  const staticPointer = "cursor-default hover:text-[#4A5565]";

  if (!to) {
    return (
      <span
        className={`${baseClasses} ${inactiveClasses} ${staticPointer} whitespace-nowrap ${disabledNav ? "opacity-70" : ""}`}
        aria-disabled={disabledNav ? "true" : undefined}
      >
        <span className="relative py-1">{label}</span>
      </span>
    );
  }

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`${baseClasses} ${linkPointer} ${isActive ? activeClasses : inactiveClasses} ${isActive ? "academics-nav-item--active" : ""} whitespace-nowrap`}
    >
      <span className="relative py-1">
        {label}
        <span
          className={`academics-nav-underline absolute bottom-0 left-0 h-[2px] bg-[#223F7F] transition-all duration-300 ease-out ${isActive ? "w-3/4" : "w-0 group-hover:w-3/4"}`}
        />
      </span>
    </Link>
  );
};

const AcademicsHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { activeCollege, setActiveCollege } = useCollegeContext();
  const accessibility = useAccessibility();
  const { heroData } = useHero();
  const isHeroCompact = Boolean(heroData?.compact);
  const nonStickyTopBarRoute = isNonStickyTopBarRoute(location.pathname);
  const [pageScrolled, setPageScrolled] = useState(false);
  /** Careers, news, academics, home, etc.: top bar hides on scroll. Other routes: compact hero only. */
  const hideTopBar =
    (nonStickyTopBarRoute && pageScrolled) ||
    (!nonStickyTopBarRoute && isHeroCompact);
  const topBarRef = useRef(null);
  const [topBarHeight, setTopBarHeight] = useState(46);

  useEffect(() => {
    if (!nonStickyTopBarRoute) {
      setPageScrolled(false);
      return undefined;
    }
    const onScroll = () => {
      setPageScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname, nonStickyTopBarRoute]);

  useLayoutEffect(() => {
    const el = topBarRef.current;
    if (!el) return undefined;
    const update = () => {
      const h = el.getBoundingClientRect().height;
      if (h > 0) setTopBarHeight((prev) => (prev !== h ? h : prev));
    };
    update();
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update);
      ro.observe(el);
    }
    window.addEventListener("resize", update);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  // Sync context if current path is explicit
  React.useEffect(() => {
    if (
      location.pathname.startsWith("/medical") ||
      location.pathname.startsWith("/departments/school-of-medicine")
    ) {
      setActiveCollege("medical");
    } else if (
      location.pathname.startsWith("/college-of-allied") ||
      location.pathname.startsWith("/allied-academics") ||
      location.pathname.startsWith("/allied-acdemics") ||
      location.pathname.startsWith("/allied-research") ||
      location.pathname.startsWith("/departments/school-of-allied-sciences")
    ) {
      setActiveCollege("healthscience");
    } else if (
      location.pathname.startsWith("/nursing") ||
      location.pathname.startsWith("/campus-life") ||
      location.pathname.startsWith("/departments/school-of-nursing")
    ) {
      setActiveCollege("nursing");
    }
  }, [location.pathname, setActiveCollege]);

  const isMedical = activeCollege === "medical";
  const isHealthScience = activeCollege === "healthscience";

  const departmentsPath = !isDepartmentPagesDisabledHost()
    ? isMedical
      ? "/departments/school-of-medicine"
      : isHealthScience
        ? "/departments/school-of-allied-sciences"
        : "/departments/school-of-nursing"
    : null;

  // Departments stay disabled only on hosts where those routes are intentionally turned off.
  const navItems = isMedical
    ? [
        { label: "Academics", path: "/medical-academics" },
        { label: "Research", path: "/medical-research" },
        { label: "Departments", path: departmentsPath },
        { label: "News", path: "/news" },
      ]
    : isHealthScience
      ? [
          { label: "Academics", path: "/allied-academics" },
          { label: "Research", path: "/allied-research" },
          { label: "Departments", path: departmentsPath },
          { label: "News", path: "/news" },
        ]
      : [
          { label: "About", path: "/about-nursing" },
          { label: "Academics", path: "/nursing-academics" },
          { label: "Research", path: "/nursing-research" },
          {
            label: "Courses",
            path: "/nursing-academics",
            activeMatch: ["/nursing-acdemics"],
          },
          { label: "News", path: "/news" },
        ];

  return (
    <div
      data-asram-header
      className="asram-header sticky z-[100] w-full transition-[top] duration-300 ease-out"
      style={{ top: hideTopBar ? `-${topBarHeight}px` : "0px" }}
    >
      {/* ================= TOP BLUE BAR ================= */}
      <div
        ref={topBarRef}
        data-asram-topbar
        className="w-full"
        style={{ backgroundColor: T.color.text.secondary }}
      >
        <div
          className="
            w-full
            max-w-[1440px]
            mx-auto
            px-5 sm:px-6 md:px-10 lg:px-[120px]
            flex justify-between items-center
            min-h-[46px] h-auto py-2
          "
        >
          <ShortcutLinks
          /* rightOfLogo={accessibility && (
              <div className="asram-top-bar-left flex items-center shrink-0">
                <FontSizeControls variant="light" size="sm" layout="zoom" />
              </div>
            )} */
          />
        </div>
      </div>

      {/* ================= MAIN NAV ================= */}
      <nav className="academics-header-nav w-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)] relative z-[100]">
        <div
          className="
            w-full
            max-w-[1440px]
            mx-auto
            px-4 sm:px-6 md:px-10 lg:px-[120px]
            h-[70px] md:h-[84px]
            flex items-center justify-between
          "
        >
          {/* ================= MOBILE LEFT: HAMBURGER ================= */}
          <div className="md:hidden flex items-center mr-[10px]">
            <ModernHamburger
              isOpen={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            />
          </div>

          {/* ================= CENTER LOGO (Mobile) ================= */}
          <div className="flex-1 flex justify-center md:justify-start overflow-hidden min-w-0">
            <div className="flex items-center gap-[4px] md:gap-[5.6px]">
              <Link to="/">
                <img
                  loading="eager"
                  decoding="async"
                  src={AsramLogoFull}
                  alt="Asram Icon"
                  className="w-[38px] h-[38px] md:w-[46.43px] md:h-[46px] object-contain flex-shrink-0 transition-all duration-300"
                />
              </Link>
              <Link to="/">
                <div className="flex flex-col items-start justify-center">
                  <span
                    className={`${T.font.family} ${T.font.weight.bold} text-[0.8125rem] md:text-[0.9375rem] xl:text-[1.0625rem] text-[#223F7F] leading-normal mb-[1px] md:mb-[1.2px] transition-all duration-300`}
                  >
                    Alluri Sitarama Raju Academy of Medical Sciences
                  </span>
                  <span
                    className={`${T.font.family} ${T.font.weight.bold} text-[0.7813rem] md:text-[0.9313rem] text-[#223F7F] leading-[1.2] md:leading-[1.25] mt-[1px] md:mt-[1.2px] whitespace-nowrap transition-all duration-300`}
                  >
                    College of Nursing
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* ================= RIGHT SIDE — DESKTOP NAV + FONT SIZE ================= */}
          <div className="flex items-center gap-[20px]">
            {/* DESKTOP NAV — no zoom here (zoom is in top bar beside logo) */}
            <div className="hidden md:flex flex-nowrap items-center gap-[24px] lg:gap-[40px] h-full shrink-0">
              {navItems.map((item, index) => {
                if (
                  !isMedical &&
                  !isHealthScience &&
                  item.label === "Courses"
                ) {
                  return (
                    <ProgramsDropdown
                      key={index}
                      isActive={isNavItemActive(item, location.pathname)}
                    />
                  );
                }
                const to = resolveNavPath(item);
                return (
                  <NavItem
                    key={index}
                    label={item.label}
                    to={to}
                    isActive={isNavItemActive(item, location.pathname)}
                    disabledNav={
                      item.label === "Departments" &&
                      isDepartmentPagesDisabledHost()
                    }
                  />
                );
              })}
            </div>

            {/* SEARCH ICON */}
            {/* <button className="flex items-center justify-center md:ml-[10px] text-[#4A5565] hover:text-[${T.color.text.secondary}] transition">
              <SearchSvgIcon className="w-[20px] h-[20px]" />
            </button> */}
          </div>
        </div>

        {/* ================= MOBILE MENU OVERLAY ================= */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110]"
            onClick={() => setMenuOpen(false)}
          ></div>
        )}

        {/* ================= MOBILE SLIDE-IN MENU (LEFT DRAWER) ================= */}
        <div
          className={`
    fixed top-0 left-0 
    h-full w-[78%] max-w-[320px]
    bg-[#223F7F]             /* NEW drawer background */
    shadow-lg 
    z-[120]
    p-[24px]
    flex flex-col gap-[20px]
    transform transition-transform duration-300 ease-out
    ${menuOpen ? "translate-x-0" : "-translate-x-full"}
  `}
        >
          {/* LOGO SMALL */}
          <Link
            to="/"
            className="flex items-center mb-6 w-full justify-center"
            onClick={() => setMenuOpen(false)}
          >
            <div className="flex items-center gap-[4px] justify-center md:w-[189.4px]">
              <img
                loading="eager"
                fetchPriority="high"
                decoding="async"
                src={AsramBlueLogo}
                alt="Asram Latest Logo"
                className="h-[46px] object-contain flex-shrink-0 transition-all duration-300 rounded-[8px]"
              />
            </div>
          </Link>

          {/* NAV LINKS */}
          <div className="flex flex-col gap-[20px] mt-[10px]">
            {navItems.map((item, index) => {
              const path = resolveNavPath(item);
              const isActive = isNavItemActive(item, location.pathname);
              if (path == null) {
                const isDisabledItem =
                  item.label === "Departments" &&
                  isDepartmentPagesDisabledHost();
                return (
                  <span
                    key={index}
                    className={`
                    ${T.font.family}
                    ${T.font.weight.semibold}
                    text-[1.125rem]
                    leading-[1.5rem]
                    ${isDisabledItem ? "text-white/70" : "text-white/90"}
                    cursor-default
                  `}
                    aria-disabled={isDisabledItem ? "true" : undefined}
                  >
                    {item.label}
                  </span>
                );
              }
              return (
                <Link
                  key={index}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={`
                    ${T.font.family}
                    ${T.font.weight.semibold}
                    text-[1.125rem]
                    leading-[1.5rem]
                    ${isActive ? "text-yellow-400 font-bold" : "text-white hover:text-gray-200"}
                  `}
                >
                  {item.label}
                </Link>
              );
            })}
            {/* Font size in mobile drawer — zoom (same as AsramMainHeader) */}
            {accessibility && (
              <div className="flex items-center gap-2 pt-2 border-t border-white/20">
                <span
                  className={`${T.font.family} text-[0.875rem] text-white/80`}
                >
                  Text size
                </span>
                <FontSizeControls variant="light" size="sm" layout="zoom" />
              </div>
            )}
          </div>

          {/* FOOTER INSIDE DRAWER */}
          <div className="mt-auto pt-[20px] border-t border-white/20">
            <p
              className={`
        ${T.font.family}
        text-[0.875rem]
        leading-[1.25rem]
        text-white/70            /* NEW footer text color */
      `}
            >
              © ASRAM{" "}
              {isMedical
                ? "School of Medicine"
                : isHealthScience
                  ? "School of Allied Sciences"
                  : "School of Nursing"}{" "}
              2024
            </p>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default AcademicsHeader;
