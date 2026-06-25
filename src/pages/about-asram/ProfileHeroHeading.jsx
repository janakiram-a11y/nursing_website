import React, { useLayoutEffect, useRef } from "react";
import { T } from "@/theme";

/**
 * Profile name scales to the largest font size that fits the text column width
 * so the heading aligns with justified body copy below (same right edge as the text block).
 */
const ProfileHeroHeading = ({ children }) => {
    const wrapRef = useRef(null);
    const h1Ref = useRef(null);

    useLayoutEffect(() => {
        const box = wrapRef.current;
        const el = h1Ref.current;
        if (!box || !el) return;

        const measure = () => {
            const maxW = box.clientWidth;
            if (maxW < 8) return;

            const MIN_PX = 17;
            const MAX_PX = 68;

            const fitNowrap = () => {
                el.style.whiteSpace = "nowrap";
                el.style.lineHeight = "1.12";
                let lo = MIN_PX;
                let hi = MAX_PX;
                for (let i = 0; i < 32; i++) {
                    const mid = (lo + hi) / 2;
                    el.style.fontSize = `${mid}px`;
                    void el.offsetWidth;
                    if (el.scrollWidth <= maxW + 0.5) lo = mid;
                    else hi = mid;
                }
                el.style.fontSize = `${lo}px`;
                while (el.scrollWidth > maxW && lo > MIN_PX) {
                    lo -= 0.5;
                    el.style.fontSize = `${lo}px`;
                }
                return lo;
            };

            fitNowrap();

            if (el.scrollWidth > maxW) {
                el.style.whiteSpace = "normal";
                el.style.textWrap = "balance";
                el.style.lineHeight = "1.15";
                let lo = MIN_PX;
                let hi = MAX_PX;
                for (let i = 0; i < 32; i++) {
                    const mid = (lo + hi) / 2;
                    el.style.fontSize = `${mid}px`;
                    void el.offsetWidth;
                    if (el.scrollWidth <= maxW + 0.5) lo = mid;
                    else hi = mid;
                }
                el.style.fontSize = `${lo}px`;
                while (el.scrollWidth > maxW && lo > MIN_PX) {
                    lo -= 0.5;
                    el.style.fontSize = `${lo}px`;
                }
            }
        };

        measure();
        const ro = new ResizeObserver(() => measure());
        ro.observe(box);
        return () => ro.disconnect();
    }, [children]);

    return (
        <div ref={wrapRef} className="w-full min-w-0">
            <h1
                ref={h1Ref}
                className={`${T.font.family} w-full font-bold text-[#223F7F] tracking-[0] mb-0 text-left`}
            >
                {children}
            </h1>
        </div>
    );
};

export default ProfileHeroHeading;
