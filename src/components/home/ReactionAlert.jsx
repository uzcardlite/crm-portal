import { useEffect, useState } from "react";
import { cn } from "../../utils/cn";

const VISIBLE_MS = 4000;
const EXIT_MS = 250;

// The moment a reaction lands, this slides down over the top bar and settles
// — the "drop-in" keyframe was already sitting in the design system waiting
// for exactly this. Auto-dismisses; a tap dismisses it early.
export default function ReactionAlert({ reaction, onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!reaction) return undefined;
    setLeaving(false);
    const leaveTimer = setTimeout(() => setLeaving(true), VISIBLE_MS);
    const doneTimer = setTimeout(() => onDone?.(), VISIBLE_MS + EXIT_MS);
    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
    };
  }, [reaction, onDone]);

  if (!reaction) return null;

  return (
    <div
      role="status"
      className={cn(
        "fixed inset-x-0 top-3 z-50 mx-auto w-full max-w-lg px-4 transition-all duration-[250ms] ease-in",
        leaving ? "-translate-y-3 opacity-0" : "animate-drop-in",
      )}
    >
      <button
        type="button"
        onClick={() => setLeaving(true)}
        className="flex w-full items-center gap-3 rounded-card bg-surface p-3.5 text-left shadow-float"
      >
        <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-tint-butter text-[20px]">
          {reaction.emoji}
        </span>
        <span className="min-w-0 flex-1">
          <b className="block truncate font-display text-[16px] font-semibold text-ink">
            {reaction.teacher_name || "Ustoz"}
          </b>
          {reaction.note && (
            <span className="line-clamp-2 text-[14px] leading-snug text-ink-soft">
              {reaction.note}
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
