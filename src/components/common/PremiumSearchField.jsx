import React, { useEffect, useMemo, useRef } from "react";
import "./premium-search-field.css";

/**
 * PremiumSearchField
 *
 * Shared, polished search input used across listing pages (offices, departments, …).
 *
 * Visual features:
 *  - Glass background with a subtle multi-stop gradient surface
 *  - Animated conic-gradient border that wakes up on focus-within
 *  - Gradient icon badge with a gentle idle "breathe" pulse
 *  - `kbd` shortcut chip (⌘K / Ctrl K) that fades out once focused
 *  - Circular clear (×) button that appears only when a value is present
 *  - Live result pill ("Showing 5 of 12") shown when counts are supplied
 *
 * Behaviour:
 *  - Global keyboard shortcut: pressing `/` or Cmd/Ctrl+K from anywhere on
 *    the page focuses this input (when the user isn't already typing in
 *    another editable field).
 *  - Pressing Escape while focused clears the query and blurs the input.
 */
const PremiumSearchField = ({
    value,
    onChange,
    placeholder = "Search…",
    ariaLabel = "Search",
    resultCount,
    totalCount,
    resultNounSingular = "result",
    resultNounPlural = "results",
    enableShortcut = true,
    className = "",
}) => {
    const inputRef = useRef(null);

    useEffect(() => {
        if (!enableShortcut) return undefined;
        const isEditable = (el) => {
            if (!el) return false;
            const tag = (el.tagName || "").toLowerCase();
            return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable;
        };
        const handler = (e) => {
            const target = e.target;
            const cmdK = (e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K");
            const slash = e.key === "/" && !isEditable(target);
            if (cmdK || slash) {
                if (inputRef.current) {
                    e.preventDefault();
                    inputRef.current.focus();
                    inputRef.current.select?.();
                }
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [enableShortcut]);

    const handleKeyDown = (e) => {
        if (e.key === "Escape") {
            if (value) onChange("");
            e.currentTarget.blur();
        }
    };

    const handleClear = () => {
        onChange("");
        inputRef.current?.focus();
    };

    const hasValue = Boolean((value || "").length);
    const showCounts =
        typeof resultCount === "number" && typeof totalCount === "number" && totalCount > 0;
    const noun = useMemo(
        () => (resultCount === 1 ? resultNounSingular : resultNounPlural),
        [resultCount, resultNounSingular, resultNounPlural]
    );

    return (
        <div className={`premium-search-wrapper ${className}`}>
            <div
                className={`premium-search-field ${hasValue ? "is-filled" : ""}`}
                data-has-value={hasValue ? "true" : "false"}
            >
                <span className="premium-search-icon-slot" aria-hidden="true">
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle
                            cx="11"
                            cy="11"
                            r="7"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M20 20L16.65 16.65"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </span>
                <input
                    ref={inputRef}
                    type="search"
                    className="premium-search-input"
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    aria-label={ariaLabel}
                    autoComplete="off"
                    spellCheck="false"
                />
                {hasValue ? (
                    <button
                        type="button"
                        className="premium-search-clear"
                        onClick={handleClear}
                        aria-label="Clear search"
                    >
                        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                            <path
                                d="M3 3L11 11M11 3L3 11"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                ) : null}
            </div>
            {showCounts ? (
                <div className="premium-search-meta" aria-live="polite">
                    <span className="premium-search-meta-pill">
                        <span className="premium-search-meta-dot" aria-hidden="true" />
                        Showing <strong>{resultCount}</strong> of {totalCount} {noun}
                    </span>
                    {hasValue ? (
                        <span className="premium-search-meta-query" title={value}>
                            for <em>&ldquo;{value}&rdquo;</em>
                        </span>
                    ) : null}
                </div>
            ) : null}
        </div>
    );
};

export default PremiumSearchField;
