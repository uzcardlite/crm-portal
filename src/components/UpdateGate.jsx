import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { APP_VERSION } from "../constants/version";

// Where the latest version metadata lives (always fetched from the live web,
// even from inside the offline-first bundled app).
const VERSION_URL = "https://portal.ncrm.uz/app-version.json";

function cmp(a, b) {
  const pa = String(a).split(".").map((n) => parseInt(n, 10) || 0);
  const pb = String(b).split(".").map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i += 1) {
    if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  }
  return 0;
}

// Two jobs in one place:
//  • New bundled app (loaded locally): checks for a newer store version and
//    invites the parent to update.
//  • Old app (still loading portal.ncrm.uz remotely, from before the switch
//    to a local bundle): invites them to install the new official app.
// The Google Play build (VITE_DISTRIBUTION=play) sees neither: Play updates it,
// and Play policy forbids apps from pointing to an APK outside the store.
// A browser tab sees neither. Dismissible; re-appears next launch.
export default function UpdateGate() {
  const [info, setInfo] = useState(null); // {url, notes}
  const [mode, setMode] = useState(null); // "update" | "migrate"
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const cap = typeof window !== "undefined" ? window.Capacitor : undefined;
    if (!cap?.isNativePlatform?.()) return; // only inside the app
    if (import.meta.env.VITE_DISTRIBUTION === "play") return;
    const remote = /portal\.ncrm\.uz/i.test(window.location.hostname);

    let alive = true;
    fetch(VERSION_URL, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (!alive || !d) return;
        if (remote) {
          // Old app — nudge to the new official build, but only once the new
          // app is actually published (flip "migrate": true in app-version.json).
          if (d.migrate) {
            setMode("migrate");
            setInfo(d);
          }
        } else if (cmp(d.version, APP_VERSION) > 0) {
          setMode("update");
          setInfo(d);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!mode || dismissed || !info?.url) return null;

  const isMigrate = mode === "migrate";
  return (
    <div className="fixed inset-x-0 top-0 z-[9998] flex justify-center px-3 pt-[max(0.5rem,env(safe-area-inset-top))]">
      <div className="flex w-full max-w-md items-center gap-3 rounded-card bg-surface p-3 text-ink shadow-float">
        <span className="grid h-10 w-10 flex-none place-items-center rounded-btn bg-brand-soft text-brand">
          <Download size={19} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold leading-tight">
            {isMigrate ? "Yangi ilova" : "Yangi versiya"}
          </div>
          <div className="truncate text-[13px] text-ink-faint">{info.notes || info.version}</div>
        </div>
        <a
          href={info.url}
          target="_blank"
          rel="noreferrer"
          className="grid h-10 flex-none place-items-center rounded-btn bg-brand px-4 text-[14px] font-semibold text-white"
        >
          Yuklash
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Yopish"
          className="grid h-10 w-8 flex-none place-items-center text-ink-faint"
        >
          <X size={17} />
        </button>
      </div>
    </div>
  );
}
