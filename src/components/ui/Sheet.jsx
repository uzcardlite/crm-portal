import { useEffect } from "react";
import { cn } from "../../utils/cn";

// Bottom sheet used for anything opened from a row — a friend's profile, a
// picker. Dismisses on the scrim and on Escape, so it is never a trap.
export default function Sheet({ open, onClose, children, className }) {
  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === "Escape") onClose?.();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Yopish"
        onClick={onClose}
        className="fixed inset-0 z-40 animate-fade-in bg-overlay/50"
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 animate-sheet-up rounded-t-[28px] bg-surface px-4 pb-6 pt-[10px] shadow-sheet",
          className,
        )}
      >
        <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-10 rounded-full bg-line" />
        {children}
      </div>
    </>
  );
}
