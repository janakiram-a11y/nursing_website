export const RAMMOHAN_RAO_HERO_IMAGE = "/assets/rammohanray.png";

export const RAJA_RAM_MOHAN_ROY_WIKIPEDIA_URL =
    "https://en.wikipedia.org/wiki/Raja_Ram_Mohan_Roy";

export const buildRajaRamMohanRoyHeroSlide = () => ({
    slideLayout: "commemorative",
    slideDurationMs: 6000,
    objectPosition: "50% 30%",
    slideLabel: "ASRAM Commemorates",
    titleLines: ["Raja Ram Mohan Roy"],
    subtitle: "Birth Anniversary - 22 May 1772",
    description:
        "An Indian social reformer who fought against Sati, supported women's rights, and promoted modern education and social equality in India.",
    cta: {
        label: "Learn More",
        href: RAJA_RAM_MOHAN_ROY_WIKIPEDIA_URL,
    },
});
