/**
 * Nav / feature flags: enabled on local dev and asram.orfus.in staging only.
 * Explicitly off on public production (asram.edu.in and its subdomains).
 */
export function isAsramPreviewFeaturesHost() {
    if (typeof window === "undefined") return false;
    const h = String(window.location.hostname || "").toLowerCase();

    if (h === "asram.edu.in" || h === "www.asram.edu.in" || h.endsWith(".asram.edu.in")) {
        return false;
    }

    if (import.meta.env.DEV) return true;

    return (
        h === "localhost" ||
        h === "127.0.0.1" ||
        h === "::1" ||
        h === "asram.orfus.in" ||
        h === "www.asram.orfus.in" ||
        h.endsWith(".asram.orfus.in")
    );
}

/** Public college sites: mega menu Departments (and related) stay inert here. */
export function isAsramPublicCollegeHost() {
    if (typeof window === "undefined") return false;
    const h = String(window.location.hostname || "").toLowerCase();
    if (h === "asram.edu.in" || h === "www.asram.edu.in" || h.endsWith(".asram.edu.in")) return true;
    return false;
}

/**
 * Academic department listing (`/departments`) and CMS department detail routes (`/departments/:slug`).
 * Disabled on legacy public production hosts only — enabled for asram.edu.in.
 */
export function isDepartmentPagesDisabledHost() {
    return false;
}
