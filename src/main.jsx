import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Native (Capacitor) only: hand the native launch splash off to the in-app UI
// for a seamless start now that the app ships as a local bundle (no more
// waiting on portal.ncrm.uz to load before anything appears). The app is
// light, so the status bar carries dark icons ("LIGHT" = light background).
const cap = typeof window !== "undefined" ? window.Capacitor : undefined;
if (cap?.isNativePlatform?.()) {
  const p = cap.Plugins || {};
  const applyStatusBar = () => {
    p.StatusBar?.setOverlaysWebView?.({ overlay: true });
    p.StatusBar?.setStyle?.({ style: "LIGHT" });
  };
  requestAnimationFrame(() => {
    p.SplashScreen?.hide?.({ fadeOutDuration: 200 });
    applyStatusBar();
  });
}
