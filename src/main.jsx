import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { setupNativeStatusBar } from "./utils/nativeStatusBar";
import { watchSystemTheme } from "./utils/theme";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

watchSystemTheme();

// Native (Capacitor) only: hand the native launch splash off to the in-app UI
// for a seamless start now that the app ships as a local bundle (no more
// waiting on portal.ncrm.uz to load before anything appears).
const cap = typeof window !== "undefined" ? window.Capacitor : undefined;
if (cap?.isNativePlatform?.()) {
  const p = cap.Plugins || {};
  requestAnimationFrame(() => {
    p.SplashScreen?.hide?.({ fadeOutDuration: 200 });
    p.StatusBar?.setOverlaysWebView?.({ overlay: true });
    setupNativeStatusBar();
  });
}
