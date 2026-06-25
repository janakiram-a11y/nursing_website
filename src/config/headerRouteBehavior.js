/**
 * Routes where the navy top bar slides away on scroll (main nav stays sticky).
 * Hero stays full height — no scroll-compact title strip on these listing pages.
 */
const NON_STICKY_TOPBAR_PREFIXES = [
  "/",
  "/nursing",
  "/about-nursing",
  "/campus-life",
  "/nursing-academics",
  "/nursing-acdemics",
  "/nursing-research",
  "/news",
  "/careers",
  "/faculty",
  "/mcContactUs",
  "/iqac-naac",
  "/mcIQACDetails",
];

/** Home, news, academics listing, etc.: pinned hero; content scrolls over banner. */
const PINNED_SCROLL_OVER_HERO_PREFIXES = [
  "/",
  "/nursing",
  "/about-nursing",
  "/campus-life",
  "/nursing-academics",
  "/nursing-acdemics",
  "/nursing-research",
  "/news",
  "/careers",
  "/faculty",
];

export const isNonStickyTopBarRoute = (pathname = "") =>
  NON_STICKY_TOPBAR_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

const nursingProgramSlugFromPathname = (pathname = "") => {
  for (const prefix of ["/nursing-academics/", "/nursing-acdemics/"]) {
    if (!pathname.startsWith(prefix)) continue;
    return pathname.slice(prefix.length).split("/").filter(Boolean)[0] || "";
  }
  return "";
};

/** `/nursing-academics/:slug` — inline NursingProgramHero + optional scroll-compact strip. */
export const isNursingProgramInlineHeroRoute = (pathname = "") =>
  Boolean(nursingProgramSlugFromPathname(pathname));

/** Listing heroes (not program slug pages): scroll hides top bar, no compact strip. */
export const isFullHeroRoute = (pathname = "") =>
  isNonStickyTopBarRoute(pathname) && !isNursingProgramInlineHeroRoute(pathname);

export const isPinnedScrollOverHeroRoute = (pathname = "") =>
  PINNED_SCROLL_OVER_HERO_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  ) && !isNursingProgramInlineHeroRoute(pathname);
