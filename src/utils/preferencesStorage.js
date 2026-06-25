/**
 * User preferences persisted in localStorage (cookie-like persistence).
 * Keys: fontScale, language
 */

const STORAGE_KEY = "asram_preferences";

const DEFAULTS = {
  fontScale: 1,
  language: "en",
};

function getStored() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getPreferences() {
  const stored = getStored();
  if (!stored) return { ...DEFAULTS };
  return {
    fontScale: typeof stored.fontScale === "number" ? stored.fontScale : DEFAULTS.fontScale,
    language: stored.language === "te" || stored.language === "en" ? stored.language : DEFAULTS.language,
  };
}

export function setPreferences(updates) {
  if (typeof window === "undefined") return;
  try {
    const current = getPreferences();
    const next = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (e) {
    console.warn("Failed to save preferences", e);
  }
}

export function getFontScale() {
  return getPreferences().fontScale;
}

export function getLanguage() {
  return getPreferences().language;
}
