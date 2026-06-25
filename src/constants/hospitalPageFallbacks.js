/** Stock hero background when a hospital page omits `heroImageUrl` in CMS. */
export const HOSPITAL_HERO_FALLBACK_IMAGE = "/assets/academics/medicalprogramhero.png";

/** Variant-specific local hero backgrounds used by hospital landing pages when CMS omits `heroImageUrl`. */
export const HOSPITAL_HERO_VARIANT_FALLBACK_IMAGES = {
    general: "/assets/broadspecialityhospital/broadspecialityhero.png",
    super: "/assets/broadspecialityhospital/broadspecialityhero.png",
    cancer: "https://c.animaapp.com/mlkj90toeWhZTI/img/hero-section.png",
};

/** Used with `HospitalHeroTitle` when CMS omits both title lines. */
export const HOSPITAL_HERO_TITLE_FALLBACK = {
    general: { fallbackRegular: "ASRAM", fallbackBold: "General Hospital" },
    super: { fallbackRegular: "ASRAM", fallbackBold: "Super Speciality Hospital" },
    cancer: { fallbackRegular: "ASRAM", fallbackBold: "Cancer Care Centre" },
};
