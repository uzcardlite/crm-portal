import { CalendarX, Check, Clock, Minus, X } from "lucide-react";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

const WEEKDAYS = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"];

// The icon carries the meaning as well as the colour, so no legend is needed.
const DAY = {
  present: { icon: Check, className: "bg-tint-mint text-teal" },
  late: { icon: Clock, className: "bg-tint-butter text-amber" },
  absent: { icon: X, className: "bg-tint-rose text-rose" },
  upcoming: { icon: Minus, className: "bg-surface-sunken text-ink-faint/50" },
};

// This week's lessons, one square each.
export default function WeekStrip({ days = [] }) {
  return (
    <Card>
      <SectionHeader title="Shu hafta" />
      {days.length === 0 ? (
        <EmptyState icon={CalendarX} text="Bu hafta dars yo'q" />
      ) : (
        <div className="mt-3 flex gap-1.5">
          {days.map((day) => {
            const { icon: Icon, className } = DAY[day.status] ?? DAY.upcoming;
            return (
              <span key={day.date} title={day.label} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                <span className={cn("grid h-11 w-full place-items-center rounded-xl", className)}>
                  <Icon size={18} strokeWidth={2.8} />
                </span>
                <span
                  className={cn(
                    "text-[12px] tnum",
                    day.today ? "font-bold text-brand" : "font-medium text-ink-faint",
                  )}
                >
                  {WEEKDAYS[day.weekday]}
                </span>
              </span>
            );
          })}
        </div>
      )}
    </Card>
  );
}
