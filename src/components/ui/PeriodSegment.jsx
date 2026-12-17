import { cn } from "../../utils/cn";

// Bu oy / Chorak / Yil, and the group filter. One white track, the chosen one
// on the dark plate. `null` is a valid key ("all").
export default function PeriodSegment({ periods, value, onChange }) {
  return (
    <div className="flex gap-1 rounded-2xl bg-surface p-1 shadow-card">
      {periods.map((period) => (
        <button
          key={String(period.key)}
          type="button"
          onClick={() => onChange(period.key)}
          aria-pressed={period.key === value}
          className={cn(
            "h-10 min-w-0 flex-1 truncate rounded-xl px-2 text-[14px] font-semibold transition-colors",
            period.key === value ? "bg-plate text-white" : "text-ink-soft",
          )}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
}
