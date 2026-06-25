import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import { useLocation } from "react-router-dom";

const HeroContext = createContext();

export const useHero = () => {
    const context = useContext(HeroContext);
    if (!context) {
        throw new Error("useHero must be used within a HeroProvider");
    }
    return context;
};

export const HeroProvider = ({ children }) => {
    const { pathname } = useLocation();
    const [heroData, setHeroData] = useState({
        title: null,
        bgImage: null,
        children: null,
        isVisible: false,
        path: "",
    });

    const setHero = useCallback((data) => {
        setHeroData({
            title: null,
            bgImage: null,
            children: null,
            compact: false,
            ...data,
            isVisible: true,
            path: pathname,
            /** When true (default), image-slider hero can collapse on scroll. */
            heroScrollCompact: data.heroScrollCompact ?? true,
        });
    }, [pathname]);

    const hideHero = useCallback(() => {
        setHeroData({
            title: null,
            bgImage: null,
            children: null,
            isVisible: false,
            path: "",
            compact: false,
        });
    }, []);

    const setHeroCompact = useCallback((compact) => {
        setHeroData((prev) => {
            const next = Boolean(compact);
            if (prev.compact === next) return prev;
            return { ...prev, compact: next };
        });
    }, []);

    const value = useMemo(
        () => ({ heroData, setHero, hideHero, setHeroCompact }),
        [heroData, setHero, hideHero, setHeroCompact]
    );

    return (
        <HeroContext.Provider value={value}>
            {children}
        </HeroContext.Provider>
    );
};
