import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";
import { getFontScale, setPreferences } from "@/utils/preferencesStorage";

const AccessibilityContext = createContext(null);

export const useAccessibility = () => {
    const context = useContext(AccessibilityContext);
    return context;
};

const FONT_STEP = 0.1;
const MIN_SCALE = 0.1;
const DEFAULT_SCALE = 1;

export const AccessibilityProvider = ({ children }) => {
    const [fontScale, setFontScale] = useState(() => {
        const saved = getFontScale();
        if (typeof saved === "number" && saved >= MIN_SCALE) return saved;
        return DEFAULT_SCALE;
    });

    useEffect(() => {
        setPreferences({ fontScale });
        document.documentElement.style.setProperty('--global-font-scale', fontScale);
    }, [fontScale]);

    const canDecrease = fontScale > MIN_SCALE;
    const canIncrease = true;
    const canReset = fontScale !== DEFAULT_SCALE;

    const handleFontSizeIncrease = useCallback(() => {
        setFontScale((s) => s + FONT_STEP);
    }, []);

    const handleFontSizeDecrease = useCallback(() => {
        setFontScale((s) => Math.max(MIN_SCALE, s - FONT_STEP));
    }, []);

    const handleFontSizeReset = useCallback(() => {
        setFontScale(DEFAULT_SCALE);
    }, []);

    const value = useMemo(
        () => ({
            fontScale,
            setFontScale,
            canDecrease,
            canIncrease,
            canReset,
            handleFontSizeIncrease,
            handleFontSizeDecrease,
            handleFontSizeReset,
        }),
        [fontScale, canDecrease, canIncrease, canReset, handleFontSizeIncrease, handleFontSizeDecrease, handleFontSizeReset]
    );

    return (
        <AccessibilityContext.Provider value={value}>
            {children}
        </AccessibilityContext.Provider>
    );
};
