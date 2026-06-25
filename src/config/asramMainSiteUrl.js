/** Parent ASRAM portal — top-bar logo target from nursing college subsites. */
export const ASRAM_MAIN_SITE_ORFUS = "https://asram.orfus.in/";
export const ASRAM_MAIN_SITE_EDU = "https://asram.edu.in/";

/**
 * External ASRAM home URL for the top-bar logo, or `null` to use in-app `/`.
 * - nursing.orfus.in (and other *.orfus.in) → https://asram.orfus.in/
 * - nursing.asram.edu.in (and other *.asram.edu.in) → https://asram.edu.in/
 */
export function getAsramMainSiteUrl() {
    if (typeof window === "undefined") return null;
    const h = String(window.location.hostname || "").toLowerCase().replace(/\.$/, "");

    if (h === "nursing.asram.edu.in" || h.endsWith(".asram.edu.in")) {
        return ASRAM_MAIN_SITE_EDU;
    }
    if (h === "nursing.orfus.in" || h.endsWith(".orfus.in")) {
        return ASRAM_MAIN_SITE_ORFUS;
    }
    return null;
}

export function navigateToAsramMainSite(url) {
    if (!url || typeof window === "undefined") return;
    try {
        window.top.location.assign(url);
    } catch {
        window.location.assign(url);
    }
}
