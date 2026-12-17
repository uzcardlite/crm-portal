import { useSyncExternalStore } from "react";
import { setTheme, subscribeTheme } from "../utils/theme";

const isDarkNow = () => document.documentElement.classList.contains("dark");

// The theme on screen, and a way to flip it.
export function useTheme() {
  const isDark = useSyncExternalStore(subscribeTheme, isDarkNow);
  return { isDark, toggle: () => setTheme(isDark ? "light" : "dark") };
}
