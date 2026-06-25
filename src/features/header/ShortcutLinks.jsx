import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { T } from "@/theme";
import ProfileDropdown from "./ProfileDropdown";
import CommitteesMegaMenu from "./CommitteesMegaMenu";
import { getAsramMainSiteUrl, navigateToAsramMainSite } from "@/config/asramMainSiteUrl";

const COMMITTEES_ACTIVE_PATHS = [
  "/nursing-committees",
  "/antiragging-committee",
  "/grievance-redressal-committee",
  "/gender-harassment-committee",
  "/scientific-research-committee",
  "/internal-complaints-committee",
];

const PAY_PORTAL_URL = "https://pay.asram.edu.in/";

const shortcutRowAlign = "min-h-[28px] sm:min-h-[32px]";

const linkTextSizes = `
  ${T.font.family}
  ${T.font.weight.medium}
  text-[0.625rem] sm:text-[0.75rem] md:text-[0.875rem]
  leading-[0.875rem] sm:leading-[1rem] md:leading-[1.125rem]
`;

const Chevron = ({ open }) => (
  <svg
    className={`h-4 w-4 flex-shrink-0 transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const DropdownPanel = ({ children, style, panelRef }) => (
  <div
    ref={panelRef}
    role="menu"
    style={style}
    className="min-w-[220px] max-w-[min(100vw-2rem,320px)] rounded-[10px] border border-[#D8DFEF] bg-white py-2 shadow-[0_14px_28px_rgba(0,0,0,0.18)]"
  >
    {children}
  </div>
);

const menuRowCls = `block w-full px-4 py-2.5 text-left text-[0.95rem] font-semibold text-[#223F7F] hover:bg-[#EEF2F7] transition-colors ${T.font.family}`;

/** Top navy bar — same layout as AsramMedicalWebsite-FE ShortcutLinks. */
const ShortcutLinks = ({ disabledLabels = [] }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const [resourcesMenuOpen, setResourcesMenuOpen] = useState(false);
  const resourcesMenuRef = useRef(null);
  const accreditationButtonRef = useRef(null);
  const accreditationPanelRef = useRef(null);
  const [accreditationDropdownCoords, setAccreditationDropdownCoords] = useState({ top: 0, left: 0 });

  const asramMainSiteUrl = getAsramMainSiteUrl();

  const updateAccreditationDropdownCoords = useCallback(() => {
    if (!accreditationButtonRef.current) return;
    const rect = accreditationButtonRef.current.getBoundingClientRect();
    setAccreditationDropdownCoords({ top: rect.bottom + 8, left: rect.left });
  }, []);

  useEffect(() => {
    if (!resourcesMenuOpen) return undefined;
    const onPointerDown = (event) => {
      const t = event.target;
      const inTrigger = resourcesMenuRef.current?.contains(t);
      const inPanel = accreditationPanelRef.current?.contains(t);
      if (!inTrigger && !inPanel) setResourcesMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [resourcesMenuOpen]);

  useEffect(() => {
    if (!resourcesMenuOpen) return undefined;
    updateAccreditationDropdownCoords();
    window.addEventListener("resize", updateAccreditationDropdownCoords);
    window.addEventListener("scroll", updateAccreditationDropdownCoords, true);
    return () => {
      window.removeEventListener("resize", updateAccreditationDropdownCoords);
      window.removeEventListener("scroll", updateAccreditationDropdownCoords, true);
    };
  }, [resourcesMenuOpen, updateAccreditationDropdownCoords]);

  const closeAllDropdowns = () => setResourcesMenuOpen(false);

  const isPathActive = (prefix) =>
    prefix && (currentPath === prefix || currentPath.startsWith(`${prefix}/`));

  const resourcesMenuItems = [
    { label: "AISHE", path: "/iqac-naac?t=aishe" },
    { label: "NAAC", path: "/naac-corner" },
    { label: "NABL", path: "/nabl-certification" },
    { label: "NABH", path: "/nabh-certification" },
    { label: "Quality Department", path: "/iqac-naac" },
    { label: "ISO", path: "/iso-certification" },
  ];

  const resourcesMenuActive = resourcesMenuItems.some(
    (item) => !disabledLabels.includes(item.label) && item.path && isPathActive(item.path.split("?")[0])
  );
  const committeesActive = COMMITTEES_ACTIVE_PATHS.some((p) => isPathActive(p));

  const triggerBase = `
    relative inline-flex items-center gap-1
    ${shortcutRowAlign}
    ${linkTextSizes}
    text-white whitespace-nowrap py-0
    hover:opacity-95
  `;

  const linkBase = `
    relative inline-flex items-center
    ${shortcutRowAlign}
    ${linkTextSizes}
    text-white whitespace-nowrap py-0
    hover:opacity-95
  `;

  const underline = (active) => `
    absolute bottom-0 left-0 h-[2px] bg-white rounded-full transition-all duration-300
    ${active ? "w-full" : "w-0 group-hover:w-full"}
  `;

  const rowGap =
    "inline-flex w-full max-w-full flex-nowrap items-center justify-center gap-x-2 sm:gap-x-3 md:gap-x-4 lg:gap-x-5";

  return (
    <div className="flex w-full min-w-0 max-w-full justify-center overflow-x-auto overflow-y-visible py-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className={rowGap}>
        <Link to="/library" className={`${linkBase} shrink-0 group`} onClick={closeAllDropdowns}>
          Library
          <span className={underline(isPathActive("/library"))} aria-hidden />
        </Link>
        <a
          href={PAY_PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkBase} group`}
          onClick={closeAllDropdowns}
        >
          Pay
          <span className={underline(false)} aria-hidden />
        </a>
        <Link to="/careers" className={`${linkBase} shrink-0 group`} onClick={closeAllDropdowns}>
          Careers
          <span className={underline(isPathActive("/careers"))} aria-hidden />
        </Link>
        <Link to="/mcContactUs" className={`${linkBase} group`} onClick={closeAllDropdowns}>
          Contact
          <span className={underline(isPathActive("/mcContactUs"))} aria-hidden />
        </Link>
        <Link to="/faculty" className={`${linkBase} shrink-0 group`} onClick={closeAllDropdowns}>
          Faculty
          <span className={underline(isPathActive("/faculty"))} aria-hidden />
        </Link>

        <div className={`flex shrink-0 items-center px-2 sm:px-3 md:px-4 ${shortcutRowAlign}`}>
          {asramMainSiteUrl ? (
            <a
              href={asramMainSiteUrl}
              className={`flex shrink-0 items-center justify-center ${shortcutRowAlign} group`}
              onClick={(e) => {
                e.preventDefault();
                closeAllDropdowns();
                navigateToAsramMainSite(asramMainSiteUrl);
              }}
            >
              <img src="/assets/asram/asramwhite.svg" alt="ASRAM" className="h-7 w-auto sm:h-8" />
            </a>
          ) : (
            <Link
              to="/"
              className={`flex shrink-0 items-center justify-center ${shortcutRowAlign} group`}
              onClick={closeAllDropdowns}
            >
              <img src="/assets/asram/asramwhite.svg" alt="ASRAM" className="h-7 w-auto sm:h-8" />
            </Link>
          )}
        </div>

        <div className="relative flex shrink-0 items-center" ref={resourcesMenuRef}>
          <button
            ref={accreditationButtonRef}
            type="button"
            className={`${triggerBase} group`}
            aria-haspopup="menu"
            aria-expanded={resourcesMenuOpen}
            onClick={() => {
              const next = !resourcesMenuOpen;
              if (next) requestAnimationFrame(updateAccreditationDropdownCoords);
              setResourcesMenuOpen(next);
            }}
          >
            Accreditation
            <Chevron open={resourcesMenuOpen} />
            <span className={underline(resourcesMenuOpen || resourcesMenuActive)} aria-hidden />
          </button>
          {resourcesMenuOpen &&
            createPortal(
              <DropdownPanel
                panelRef={accreditationPanelRef}
                style={{
                  position: "fixed",
                  top: accreditationDropdownCoords.top,
                  left: accreditationDropdownCoords.left,
                  zIndex: 200,
                }}
              >
                {resourcesMenuItems.map((item) => {
                  const path = disabledLabels.includes(item.label) ? null : item.path;
                  if (!path) {
                    return (
                      <span key={item.label} className={`${menuRowCls} cursor-default opacity-50`} aria-disabled>
                        {item.label}
                      </span>
                    );
                  }
                  return (
                    <Link
                      key={item.label}
                      to={path}
                      role="menuitem"
                      className={menuRowCls}
                      onClick={closeAllDropdowns}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </DropdownPanel>,
              document.body
            )}
        </div>

        <div className={`relative flex shrink-0 items-center ${shortcutRowAlign}`}>
          <CommitteesMegaMenu
            triggerClassName={triggerBase}
            isActive={committeesActive}
            onBeforeOpen={() => setResourcesMenuOpen(false)}
          />
        </div>
        <Link to="/nursing-admissions" className={`${linkBase} shrink-0 group`} onClick={closeAllDropdowns}>
          Admissions
          <span className={underline(isPathActive("/nursing-admissions"))} aria-hidden />
        </Link>
        <div className={`flex shrink-0 items-center ${shortcutRowAlign}`}>
          <ProfileDropdown />
        </div>
      </div>
    </div>
  );
};

export default ShortcutLinks;
