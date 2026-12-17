// Single source of truth for the light/dark theme. The initial class is set by
// the inline script in index.html (before first paint); these helpers keep the
// React side in sync and persist the user's choice.
import { setupNativeStatusBar } from "./nativeStatusBar";

const THEME_KEY = "crm_theme";
const BAR_COLOR = { light: "#F5F6FB", dark: "#0E101A" };
const systemDark = () => window.matchMedia?.("(prefers-color-scheme: dark)");

function savedTheme() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

// Stored choice wins; otherwise the phone's own setting.
export function getTheme() {
  return savedTheme() ?? (systemDark()?.matches ? "dark" : "light");
}

const listeners = new Set();

function applyTheme(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR_COLOR[theme]);
  // Re-sync the native (APK) status-bar icon color to the new theme.
  setupNativeStatusBar();
  listeners.forEach((notify) => notify());
}

export function subscribeTheme(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function setTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Private mode — the choice still holds for this visit.
  }
  applyTheme(theme);
}

// Until the parent picks a theme, the app follows the phone as it changes.
export function watchSystemTheme() {
  systemDark()?.addEventListener?.("change", () => {
    if (!savedTheme()) applyTheme(getTheme());
  });
}
