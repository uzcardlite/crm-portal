import { Capacitor } from "@capacitor/core";
import { StatusBar, Style } from "@capacitor/status-bar";

// Status-bar icons that can be read over the current theme. Capacitor names a
// style after the background: Style.Light = dark icons for a light screen.
// No-op on web.
export function setupNativeStatusBar() {
  if (!Capacitor.isNativePlatform()) {
    return;
  }
  const isDark = document.documentElement.classList.contains("dark");
  StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light }).catch(() => {});
}
