import { Capacitor } from "@capacitor/core";
import { StatusBar, Style } from "@capacitor/status-bar";

// Dark icons over the light UI (Capacitor's Style.Light = "light background").
// No-op on web.
export function setupNativeStatusBar() {
  if (!Capacitor.isNativePlatform()) {
    return;
  }
  StatusBar.setStyle({ style: Style.Light }).catch(() => {});
}
