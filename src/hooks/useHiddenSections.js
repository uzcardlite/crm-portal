import { useMemo } from "react";
import { usePortalAuth } from "../context/PortalAuthContext";

// Screens a centre can switch off for parents (CRM → Farzandim → Ilova).
// Keyed by route; the backend sends the keys per child's centre.
export const SECTION_BY_PATH = {
  "/attendance": "attendance",
  "/grades": "grades",
  "/homework": "homework",
  "/payments": "payments",
  "/schedule": "schedule",
  "/chat": "chat",
};

export function sectionForPath(pathname) {
  const root = "/" + (pathname.split("/")[1] || "");
  return SECTION_BY_PATH[root] ?? null;
}

// { isHidden(keyOrPath) } for the active child's centre.
export function useHiddenSections() {
  const { activeStudent } = usePortalAuth();
  const list = activeStudent?.hidden_sections;
  return useMemo(() => {
    const hidden = new Set(list || []);
    return {
      hidden,
      isHidden: (keyOrPath) =>
        hidden.has(keyOrPath.startsWith("/") ? sectionForPath(keyOrPath) : keyOrPath),
    };
  }, [list]);
}
