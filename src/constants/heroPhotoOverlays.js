/**
 * Photo-based hero overlays — same as `LibraryPage`, `DepartmentsHubPage`, and `CommonHero` /
 * `CommonHeroPrevious` (mobile + desktop tint bands over the background image).
 */
export const HERO_PHOTO_GRADIENT_MOBILE =
    "linear-gradient(90deg, #223F7F 0%, rgba(34, 63, 127, 0.85) 35%, rgba(34, 63, 127, 0.1) 100%)";

export const HERO_PHOTO_GRADIENT_DESKTOP =
    "linear-gradient(289deg, rgba(255, 255, 255, 0) 100%, rgba(210, 212, 221, 0.33) 59%, #223f7f 30%)";

/** Medical home hero slider overlay — use for matching tint on other heroes (e.g. committees). */
export const MEDICAL_HERO_OVERLAY_GRADIENT =
    "linear-gradient(294deg, rgba(255, 255, 255, 0) 10%, rgba(71, 71, 83, 0.23) 50%, #223f7f 83%)";

/** Title depth on medical hero banner headings. */
export const MEDICAL_HERO_TITLE_TEXT_SHADOW =
    "0 2px 12px rgba(0,0,0,0.6), 0 0 40px rgba(0,0,0,0.3)";

/** Department listing and department detail heroes (not faculty profile sub-routes). */
export const isDepartmentHeroPathname = (pathname = "") => {
    if (pathname === "/departments") return true;
    if (!pathname.startsWith("/departments/")) return false;
    if (pathname.includes("/faculty/")) return false;
    return true;
};

/** Shared min-heights for Library-style content heroes (news, departments hub, etc.). */
export const STANDARD_CONTENT_HERO_HEIGHT_CLASS =
    "min-h-[280px] sm:min-h-[380px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]";
