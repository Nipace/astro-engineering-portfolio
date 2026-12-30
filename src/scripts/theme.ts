import type { ThemePreference, ResolvedTheme } from "../types/theme";

export const THEME_STORAGE_KEY = "theme";
export const THEME_PREFERENCE_CHANGE_EVENT = "theme-preference-change";
export const DEFAULT_THEME: ThemePreference = "system";

const systemQuery = "(prefers-color-scheme: dark)";
let sessionPreference: ThemePreference | undefined;

/**
 * Returns the users stored theme preference
 * Falls back to default when unavailabe or invalid
 */
export function getThemePreference(): ThemePreference {
  // A failed write can leave a stale, readable value in storage.
  if (sessionPreference) return sessionPreference;

  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage may be disabled.
  }
  return DEFAULT_THEME;
}

/**
 * Resolves  a preference into an actual visual theme
 */
export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference !== "system") return preference;
  return window.matchMedia(systemQuery).matches ? "dark" : "light";
}

/**
 * Applies the resolved theme to the document.
 */
export function applyTheme(theme: ResolvedTheme): void {
  document.documentElement.dataset.theme = theme;
}

/**
 * Persists and applies the user's theme preference.
 */
export function setThemePreference(preference: ThemePreference): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference);
    sessionPreference = undefined;
  } catch {
    sessionPreference = preference;
  }

  applyTheme(resolveTheme(preference));
  document.dispatchEvent(new Event(THEME_PREFERENCE_CHANGE_EVENT));
}

/**
 * Initializes theme management and system preference monitoring.
 * Returns a function that removes registered listeners.
 */
export function initializeTheme(): () => void {
  const media = window.matchMedia(systemQuery);
  function onSystemChange() {
    if (getThemePreference() === "system") {
      applyTheme(media.matches ? "dark" : "light");
    }
  }

  applyTheme(resolveTheme(getThemePreference()));
  media.addEventListener("change", onSystemChange);
  return () => media.removeEventListener("change", onSystemChange);
}
