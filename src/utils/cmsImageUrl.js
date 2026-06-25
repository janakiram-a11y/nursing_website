/**
 * CMS / API image helpers: treat null, "", "null", etc. as missing so we can restore
 * legacy static assets (pre–API) when the CMS field is empty.
 */
export function isPresentCmsImageUrl(url) {
    if (url == null) return false;
    const s = String(url).trim();
    if (!s) return false;
    const lower = s.toLowerCase();
    if (lower === "null" || lower === "undefined") return false;
    return true;
}

/** Legacy research hero (same path as `ResearchPage` / `MedicalResearchPage` constants). */
export const RESEARCH_HERO_FALLBACK_IMAGE = "/assets/research/asramresearchbanner.png";

/** Legacy hospital about image (`AboutHospital.jsx`). */
export const HOSPITAL_ABOUT_FALLBACK_IMAGE = "/assets/broadspecialityhospital/aboutbroadhospital.png";

/** Legacy infrastructure grid (`Infrastructure.jsx`), cycled when a row has no CMS image. */
export const HOSPITAL_INFRASTRUCTURE_FALLBACK_IMAGES = [
    "/assets/broadspecialityhospital/inf1.png",
    "/assets/broadspecialityhospital/inf2.png",
    "/assets/broadspecialityhospital/inf3.png",
];

export function getHospitalInfrastructureFallbackImage(index) {
    const i = Math.max(0, Number(index) || 0);
    const list = HOSPITAL_INFRASTRUCTURE_FALLBACK_IMAGES;
    return list[i % list.length];
}
