import { cn } from "../../utils/cn";

// One or two words on the left, at most a short count or state on the right.
export default function SectionHeader({ title, aside, className }) {
  return (
    <div className={cn("flex items-center justify-between gap-2", className)}>
      <h2 className="font-display text-[18px] font-semibold text-ink">{title}</h2>
      {aside && (
        <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-faint">
          {aside}
        </span>
      )}
    </div>
  );
}
