import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { T } from "@/theme";

const COMMITTEES_HOME = "/nursing-committees";

const COMMITTEES_MENU = {
  leftText:
    "Academic, administrative, student welfare, and quality assurance committees ensuring effective institutional governance, academic excellence, and continuous institutional development.",
  columns: [
    {
      heading: "Committees",
      links: [
        { label: "Anti-Ragging", path: "/antiragging-committee" },
        { label: "Grievance Redressal", path: "/grievance-redressal-committee" },
        { label: "Gender Harassment", path: "/gender-harassment-committee" },
      ],
    },
    {
      heading: "Quick Links",
      links: [
        {
          label: "Sexual Harassment of Women",
          path: `${COMMITTEES_HOME}#prevention-prohibition-redressal`,
          nowrap: true,
        },
        { label: "POSH ACT 2013", path: `${COMMITTEES_HOME}#posh-act-2013` },
        { label: "Internal Complaints", path: "/internal-complaints-committee" },
      ],
    },
  ],
};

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

const isLinkActive = (pathname, hash, linkPath) => {
  const [base, fragment] = String(linkPath).split("#");
  if (fragment) {
    return pathname === base && hash === `#${fragment}`;
  }
  return pathname === linkPath || pathname.startsWith(`${linkPath}/`);
};

const CommitteesMegaMenu = ({ baseClass, triggerClassName, isActive, onBeforeOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [panelTop, setPanelTop] = useState(0);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const updatePosition = () => {
    if (!triggerRef.current) return;
    let anchor = null;
    let node = triggerRef.current.parentElement;
    while (node && node !== document.body) {
      const pos = window.getComputedStyle(node).position;
      if (pos === "sticky" || pos === "fixed") {
        anchor = node;
      }
      node = node.parentElement;
    }
    if (!anchor) anchor = triggerRef.current.closest("header");
    const rect = (anchor ?? triggerRef.current).getBoundingClientRect();
    setPanelTop(rect.bottom);
  };

  const open = () => {
    if (typeof onBeforeOpen === "function") onBeforeOpen();
    updatePosition();
    setIsOpen(true);
  };

  const closeNow = () => {
    setIsOpen(false);
  };

  const handleTriggerClick = () => {
    if (pathname !== COMMITTEES_HOME) {
      navigate(COMMITTEES_HOME);
    }
    if (isOpen) {
      closeNow();
    } else {
      open();
    }
  };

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
    const handleResize = () => updatePosition();
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const triggerCls = `${triggerClassName || baseClass || ""} group inline-flex items-center gap-1`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={triggerCls}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={handleTriggerClick}
      >
        Committees
        <ChevronDown isOpen={isOpen} />
        <span
          className={`absolute bottom-0 left-0 h-[2px] bg-white rounded-full transition-all duration-300 ${
            isActive || isOpen ? "w-full" : "w-0 group-hover:w-full"
          }`}
          aria-hidden
        />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className="fixed left-0 right-0 z-[200] hidden lg:block border-t border-[#E5E7EB] shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
            style={{
              top: panelTop,
              backgroundColor: "#F8FAFC",
            }}
          >
            <div
              className="absolute right-0 top-0 h-full w-[70%]"
              style={{ backgroundColor: "#FFFFFF" }}
            />

            <div className="w-full max-w-[1440px] mx-auto flex relative">
              <div
                className="flex-none flex flex-col"
                style={{
                  width: "579px",
                  paddingTop: "24px",
                  paddingBottom: "28px",
                  paddingLeft: "120px",
                  paddingRight: "78px",
                  backgroundColor: "#F7F9FC",
                }}
              >
                <p
                  className={`${T.font.family} text-[1rem] leading-[1.8125rem]`}
                  style={{
                    color: "#191919CC",
                    width: "381px",
                    marginBottom: "20px",
                    textAlign: "justify",
                  }}
                >
                  {COMMITTEES_MENU.leftText}
                </p>
              </div>
              <div
                className="flex-1 relative"
                style={{
                  paddingTop: "24px",
                  paddingBottom: "28px",
                  paddingLeft: "78px",
                  paddingRight: "120px",
                }}
              >
                <div className="grid grid-cols-2 gap-[120px] relative">
                  {COMMITTEES_MENU.columns.map((col, colIdx) => (
                    <div
                      key={col.heading}
                      className="flex flex-col"
                      style={{ minWidth: 0, maxWidth: "100%" }}
                    >
                      <h3
                        className={`${T.font.family} font-bold text-[1.375rem] leading-[2.125rem]`}
                        style={{
                          color: "#191919BF",
                          marginBottom: "20px",
                          marginTop: "-4px",
                        }}
                      >
                        {col.heading}
                      </h3>
                      <ul className="space-y-[16px]">
                        {col.links.map((link) => {
                          const isItemActive = isLinkActive(pathname, hash, link.path);
                          return (
                            <li key={link.label}>
                              <Link
                                to={link.path}
                                onClick={closeNow}
                                className={`${T.font.family} font-semibold text-[1.125rem] leading-[1.5rem] block group/link relative w-fit${link.nowrap ? " whitespace-nowrap" : ""}`}
                                style={{
                                  color: "#223F7F",
                                  letterSpacing: "-0.2px",
                                  whiteSpace: link.nowrap ? "nowrap" : "normal",
                                  maxWidth: link.nowrap ? "none" : "100%",
                                  overflowWrap: link.nowrap ? "normal" : "break-word",
                                  wordBreak: link.nowrap ? "normal" : "normal",
                                }}
                              >
                                {link.label}
                                <span
                                  className={`absolute bottom-[-5px] left-0 h-[2px] bg-[#008C8C] transition-all duration-300 ease-out ${
                                    isItemActive
                                      ? "w-1/2"
                                      : "w-0 group-hover/link:w-1/2"
                                  }`}
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      {colIdx === COMMITTEES_MENU.columns.length - 1 ? (
                        <div className="mt-2" />
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default CommitteesMegaMenu;
