/**
 * Scroll-driven compact hero: thresholds + brief scroll suppression after toggling
 * `compact` so layout/scroll anchoring cannot re-enter the handler in a feedback loop
 * (sticky hero + document height change + z-index flips → “shaking” banner).
 */
const perfNow = () =>
    typeof performance !== "undefined" && typeof performance.now === "function"
        ? performance.now()
        : Date.now();

/** Fallback enter scroll (px) if hero height is not measured yet. */
export const HERO_SCROLL_COMPACT_ENTER = 200;
/** Minimum enter threshold when using measured hero height. */
export const HERO_SCROLL_COMPACT_MIN_ENTER = 100;
/**
 * When using measured hero bounds, compact turns on once `scrollY` exceeds
 * `round(heroTopDocY + heroHeight * this)`. Lower = earlier compact strip while
 * more of the tall hero is still on screen; higher waits until the banner is
 * almost fully scrolled away (legacy was ~0.88).
 */
export const HERO_SCROLL_COMPACT_ENTER_HEIGHT_FRACTION = 0.58;
/** Stay compact until almost back at top — wide gap vs ENTER avoids threshold chatter. */
export const HERO_SCROLL_COMPACT_EXIT = 4;
/**
 * While `scrollY` is within this distance of the document top, we re-read the hero’s
 * document Y for the compact enter gate. For `position: sticky` heroes, `rect.top +
 * scrollY` grows with scroll while stuck, which would inflate the gate after the first
 * trip unless we freeze the in-flow top from a “near top” measurement.
 */
export const HERO_SCROLL_COMPACT_FLOW_TOP_REFRESH_MAX_SCROLL = 100;
/** Ignore scroll-driven updates while layout / max-height transition settles (ms). */
export const HERO_SCROLL_SUPPRESS_MS = 320;

/**
 * @param {(compact: boolean) => void} setHeroCompact
 * @param {{ getCompactEnterScrollY?: () => number }=} options
 *   When `getCompactEnterScrollY` is set, compact activates once `scrollY` exceeds that
 *   document scroll position (see {@link HERO_SCROLL_COMPACT_ENTER_HEIGHT_FRACTION}). Otherwise
 *   uses {@link HERO_SCROLL_COMPACT_ENTER}.
 */
export function subscribeHeroScrollCompact(setHeroCompact, options = {}) {
    const lastCompact = { current: false };
    const suppressUntil = { current: 0 };
    let rafId = 0;

    const resolveEnterY = () => {
        const raw = options.getCompactEnterScrollY?.();
        if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) {
            return Math.max(HERO_SCROLL_COMPACT_MIN_ENTER, Math.round(raw));
        }
        return HERO_SCROLL_COMPACT_ENTER;
    };

    const compute = (y) => {
        if (lastCompact.current) return y >= HERO_SCROLL_COMPACT_EXIT;
        return y > resolveEnterY();
    };

    const tick = () => {
        if (perfNow() < suppressUntil.current) return;
        const y = window.scrollY;
        const next = compute(y);
        if (lastCompact.current !== next) {
            lastCompact.current = next;
            suppressUntil.current = perfNow() + HERO_SCROLL_SUPPRESS_MS;
            setHeroCompact(next);
        }
    };

    const onScroll = () => {
        if (perfNow() < suppressUntil.current) return;
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        lastCompact.current = false;
        setHeroCompact(false);
    };
}
