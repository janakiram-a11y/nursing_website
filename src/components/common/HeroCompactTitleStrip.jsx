import React from "react";
import { ACADEMICS_SHELL_CLASS } from "@/constants/academicsLayout";
import {
    COMPACT_TITLE_STRIP_BG,
    HERO_COMPACT_STRIP_HEIGHT_CLASS,
    HERO_COMPACT_STRIP_INNER_PADDING_CLASS,
    HERO_COMPACT_STRIP_TITLE_H1_CLASS,
} from "@/constants/heroCompactStrip";

/**
 * Sticky navy title bar shown after scrolling past an inline page hero (admissions-style compact strip).
 */
const HeroCompactTitleStrip = ({ title }) => (
    <section
        className={`asram-hero-banner relative w-full overflow-hidden flex flex-col ${HERO_COMPACT_STRIP_HEIGHT_CLASS} pointer-events-none`}
    >
        <div
            className="absolute inset-0 w-full h-full overflow-hidden rounded-b-xl"
            style={{ backgroundColor: COMPACT_TITLE_STRIP_BG }}
            aria-hidden
        />
        <div
            className={`relative z-10 flex flex-1 flex-col justify-center ${HERO_COMPACT_STRIP_INNER_PADDING_CLASS} ${ACADEMICS_SHELL_CLASS}`}
        >
            {title ? <h1 className={HERO_COMPACT_STRIP_TITLE_H1_CLASS}>{title}</h1> : null}
        </div>
    </section>
);

export default HeroCompactTitleStrip;
