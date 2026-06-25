// Single source of truth for department list — used by Departments page and Healthcare Specialties & Departments section.
// image: card/gallery image (department list); fallback to departmentsgallery.png when omitted
// heroImage: hero banner on department page; fallback to departmentsherospecific.png when omitted
export const departmentsList = [
    { title: "General Medicine", link: "/departments/general-medicine", image: "generalmeddep.png", heroImage: "generalmedicinebanner.png" },
    { title: "General Surgery", link: "/departments/general-surgery", image: "generalsurdep.png", heroImage: "generalsurgerybanner.png" },
    { title: "Pediatrics", link: "/departments/paediatrics", image: "pediatricsdep.png", heroImage: "pediatricsbanner.png" },
    { title: "ENT ", link: "/departments/ent", image: "entdep.png", heroImage: "entbanner.png" },
    { title: "Cardiology", link: "/departments/cardiology", image: "cardialogydep.png" },
    { title: "Orthopedics", link: "/departments/orthopaedics", image: "orthpedicsdep.png", heroImage: "orthopedicsbanner.png" },
    { title: "Neurology", link: "/departments/neurology", image: "neurologydep.png", heroImage: "neurologybanner.png"},
    { title: "Dermatology", link: "/departments/dvl", image: "dermatologydep.png", heroImage: "dermatologybanner.png" },
    { title: "Ophthalmology", link: "/departments/ophthalmology", image: "opthomologydep.png", heroImage: "opthalmologybanner.png" },
    { title: "Obstetrics & Gynecology", link: "/departments/obg", image: "obstreticsAndGynaecologydep.png", heroImage: "gynaecologybanner.png" },
    { title: "Anesthesiology", link: "/departments/anesthesiology", image: "anaestheologydep.png", heroImage: "anesthisiologybanner.png" },
    { title: "Psychiatry", link: "/departments/psychiatry", image: "psychiatrydep.png", heroImage: "psychiatrybanner.png" },
    { title: "Radiology", link: "/departments/radio-diagnosis", image: "radialogydep.png", heroImage: "radiologybanner.png"},
    { title: "Pathology", link: "/departments/pathology", image: "pathologydep.png" },
    { title: "Microbiology", link: "/departments/microbiology", image: "microbiologydep.png" },
    { title: "Biochemistry", link: "/departments/bio-chemistry", image: "biochemistrydep.png", heroImage: "biochemistrybanner.png" },
    { title: "Pharmacology", link: "/departments/pharmacology", image: "pharmacologydep.png" },
    { title: "Forensic Medicine", link: "/departments/forensic-medicine", image: "forensicdep.png", heroImage: "forensicmedicinebanner.png" },
    { title: "Physiology", link: "/departments/physiology" },
    { title: "Nephrology", link: "/departments/nephrology" },
    { title: "Anatomy", link: "/departments/anatomy" },
    { title: "Community Medicine", link: "/departments/community-medicine" },
    { title: "Emergency Medicine", link: "/departments/emergency-medicine" },
    { title: "Pulmonology", link: "/departments/respiratory-medicine" },
];

/** Fallback hero image when a department has no heroImage in public/assets/departments */
export const DEFAULT_HERO_IMAGE = "/assets/departments/departmentsherospecific.png";

/**
 * Overview section image used by legacy static department pages (pre–CMS API).
 * Same asset as `DepartmentOverview.jsx` across static routes.
 */
export const LEGACY_DEPARTMENT_OVERVIEW_IMAGE = "/assets/departments/generaloverview.png";

/** True when the API/CMS value is a non-empty, usable image URL string. */
export function isPresentDepartmentImageUrl(url) {
    if (url == null) return false;
    const s = String(url).trim();
    if (!s) return false;
    const lower = s.toLowerCase();
    if (lower === "null" || lower === "undefined") return false;
    return true;
}

/**
 * When CMS `overviewImageUrl` is missing, use the same overview image as legacy static department pages
 * (`generaloverview.png`), not the listing card asset.
 */
export function getDepartmentOverviewFallbackImage() {
    return LEGACY_DEPARTMENT_OVERVIEW_IMAGE;
}

/** Returns hero banner image path for a department by route slug, or default hero. */
export function getDepartmentHeroImage(slug) {
    const dept = departmentsList.find((d) => d.link === `/departments/${slug}`);
    return dept?.heroImage ? `/assets/departments/${dept.heroImage}` : DEFAULT_HERO_IMAGE;
}
