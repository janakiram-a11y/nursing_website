import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { T } from "@/theme";

const ChevronDownIcon = () => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M1.84013 5.95438C2.0511 5.74348 2.33719 5.625 2.6355 5.625C2.93381 5.625 3.21991 5.74348 3.43088 5.95438L8.99963 11.5231L14.5684 5.95438C14.7806 5.74946 15.0647 5.63606 15.3597 5.63863C15.6547 5.64119 15.9368 5.7595 16.1454 5.96809C16.354 6.17667 16.4723 6.45884 16.4749 6.75381C16.4774 7.04878 16.3641 7.33296 16.1591 7.54513L9.795 13.9093C9.58403 14.1202 9.29794 14.2386 8.99963 14.2386C8.70132 14.2386 8.41522 14.1202 8.20425 13.9093L1.84013 7.54513C1.62922 7.33417 1.51074 7.04807 1.51074 6.74976C1.51074 6.45145 1.62922 6.16535 1.84013 5.95438Z"
            fill="#3A3A3A"
        />
    </svg>
);

const MENU_GAP_PX = 8;
const VIEWPORT_PAD_PX = 12;

const CustomDropdown = ({ options, value, onChange, placeholder, className = "", compact = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [menuLayout, setMenuLayout] = useState(null);
    const rootRef = useRef(null);
    const buttonRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (rootRef.current && !rootRef.current.contains(event.target)) {
                const menuEl = document.getElementById(`dropdown-menu-${rootRef.current.dataset.dropdownId}`);
                if (menuEl && menuEl.contains(event.target)) return;
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const updateMenuLayout = () => {
        const btn = buttonRef.current;
        if (!btn) return;

        const rect = btn.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom - MENU_GAP_PX - VIEWPORT_PAD_PX;
        const spaceAbove = rect.top - MENU_GAP_PX - VIEWPORT_PAD_PX;
        const openUp = !compact && spaceBelow < 180 && spaceAbove > spaceBelow;
        const available = Math.max(120, openUp ? spaceAbove : spaceBelow);
        const maxHeight = compact ? undefined : Math.min(280, available);

        setMenuLayout({
            left: rect.left,
            width: rect.width,
            top: openUp ? rect.top - MENU_GAP_PX : rect.bottom + MENU_GAP_PX,
            transform: openUp ? "translateY(-100%)" : "none",
            maxHeight,
        });
    };

    useLayoutEffect(() => {
        if (!isOpen) {
            setMenuLayout(null);
            return undefined;
        }

        updateMenuLayout();
        window.addEventListener("resize", updateMenuLayout);
        window.addEventListener("scroll", updateMenuLayout, true);

        return () => {
            window.removeEventListener("resize", updateMenuLayout);
            window.removeEventListener("scroll", updateMenuLayout, true);
        };
    }, [isOpen, compact, options.length]);

    const selectedOption = options.find((opt) => opt.value === value);
    const displayLabel =
        selectedOption && value !== "all" && value !== "" ? selectedOption.label : placeholder;

    const optionClass = compact
        ? "px-4 py-2 text-[0.8125rem] leading-snug"
        : "px-[20px] py-[10px] text-[0.875rem] leading-snug";

    const dropdownId = useRef(
        `dd-${Math.random().toString(36).slice(2, 9)}`
    ).current;

    const menu =
        isOpen && menuLayout
            ? createPortal(
                  <div
                      id={`dropdown-menu-${dropdownId}`}
                      role="listbox"
                      className={`fixed z-[200] overflow-y-auto overscroll-contain rounded-[10px] border border-[#07070710] bg-white py-1 shadow-[0px_4px_20px_rgba(0,0,0,0.12)] ${
                          compact ? "" : "custom-scrollbar"
                      }`}
                      style={{
                          left: menuLayout.left,
                          width: menuLayout.width,
                          top: menuLayout.top,
                          transform: menuLayout.transform,
                          maxHeight: menuLayout.maxHeight,
                      }}
                  >
                      {options.map((option) => (
                          <div
                              key={option.value}
                              role="option"
                              aria-selected={value === option.value}
                              onClick={() => {
                                  onChange(option.value);
                                  setIsOpen(false);
                              }}
                              className={`cursor-pointer border-b border-[#00000005] font-medium transition-colors last:border-0 ${T.font.family} ${optionClass} ${
                                  value === option.value
                                      ? "bg-[#223F7F] text-white"
                                      : "text-[#3A3A3A] hover:bg-[#223F7F] hover:text-white"
                              }`}
                          >
                              {option.label}
                          </div>
                      ))}
                  </div>,
                  document.body
              )
            : null;

    return (
        <>
            <div className={`relative ${className}`} ref={rootRef} data-dropdown-id={dropdownId}>
                <button
                    ref={buttonRef}
                    type="button"
                    onClick={() => setIsOpen((open) => !open)}
                    className={`flex w-full min-h-[50px] items-center justify-between rounded-[10px] border border-[#07070733] bg-white px-[20px] shadow-sm transition-all hover:border-[#223F7F] focus:outline-none md:min-h-[44px] md:!h-[44px] !h-[50px] ${
                        isOpen ? "border-[#223F7F] ring-1 ring-[#223F7F]" : ""
                    }`}
                >
                    <span className={`${T.font.family} truncate text-[1rem] font-medium text-[#3A3A3A]`}>
                        {displayLabel}
                    </span>
                    <div className={`mt-[2px] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
                        <ChevronDownIcon />
                    </div>
                </button>
            </div>
            {menu}
        </>
    );
};

export default CustomDropdown;
