/** `/news` listing hero — ASRAM news banner. */
export const NEWS_INDEX_HERO_BG = "/assets/nursingspec/SRI_0694.JPG";

/**
 * `/news/:id` article hero + `/events` — shared banner (`public/assets/news`).
 */
export const NEWS_EVENTS_HERO_BG = "/assets/news/news_events_banner-Dwa2OTSA.avif";

/** Same min-heights as Library / Departments content heroes. */
export const NEWS_EVENTS_HERO_HEIGHT_CLASS =
  "min-h-[300px] h-auto sm:h-[500px] md:h-[600px] lg:h-[620px]";

/**
 * Passed to `CommonHeroPrevious` as `heroObjectPosition` so the news/events collage
 * stays anchored to the top under `object-cover` (avoids cropping heads at sm+).
 */
export const NEWS_EVENTS_HERO_OBJECT_POSITION = "top";
