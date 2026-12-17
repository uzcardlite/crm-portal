import Card from "../ui/Card";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

// Six months side by side; the one being viewed is solid blue.
export default function MonthBars({ months = [] }) {
  const hasData = months.some((month) => month.percent !== null);
  if (!hasData) return null;

  return (
    <Card>
      <SectionHeader title="Oylar" />
      <div className="mt-4 flex gap-2">
        {months.map((month) => (
          <div key={month.key} className="flex flex-1 flex-col items-center gap-2">
            <span
              className={cn(
                "h-4 text-[12px] font-semibold leading-4 tnum",
                month.current ? "text-brand" : "text-ink-faint",
              )}
            >
              {month.percent === null ? "" : `${month.percent}%`}
            </span>
            <span className="relative h-24 w-5 overflow-hidden rounded-lg bg-surface-sunken">
              <i
                className={cn(
                  "absolute inset-x-0 bottom-0 rounded-lg",
                  month.current ? "bg-brand" : "bg-brand-light",
                )}
                style={{ height: `${month.percent ?? 0}%` }}
              />
            </span>
            <span
              className={cn(
                "text-[12px]",
                month.current ? "font-bold text-ink" : "font-medium text-ink-faint",
              )}
            >
              {month.label}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
