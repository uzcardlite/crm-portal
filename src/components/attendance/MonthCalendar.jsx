import { ChevronLeft, ChevronRight } from "lucide-react";
import Card from "../ui/Card";
import { cn } from "../../utils/cn";

const WEEKDAYS = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];

const DAY = {
  present: "bg-tint-mint text-teal",
  late: "bg-tint-butter text-amber",
  absent: "bg-tint-rose text-rose",
  upcoming: "bg-surface-sunken text-ink-soft",
};

// Two groups can meet on one day; the cell shows the one that needs attention.
const WEIGHT = { absent: 3, late: 2, present: 1, upcoming: 0 };

function NavButton({ label, icon: Icon, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full bg-surface-sunken text-ink disabled:opacity-35"
      {...props}
    >
      <Icon size={18} strokeWidth={2.4} />
    </button>
  );
}

// The month as a calendar: lesson days are coloured, the rest stay plain.
export default function MonthCalendar({ cursor, days = [], monthLabel, canGoForward, onBack, onForward }) {
  const byDay = new Map();
  days.forEach((lesson) => {
    const known = byDay.get(lesson.day);
    if (!known || WEIGHT[lesson.status] > WEIGHT[known.status]) byDay.set(lesson.day, lesson);
  });

  // Monday-first: how many blank cells come before the 1st.
  const offset = (new Date(cursor.year, cursor.month - 1, 1).getDay() + 6) % 7;
  const length = new Date(cursor.year, cursor.month, 0).getDate();
  const now = new Date();
  const today =
    now.getFullYear() === cursor.year && now.getMonth() + 1 === cursor.month ? now.getDate() : null;

  return (
    <Card>
      <div className="flex items-center gap-2">
        <h2 className="flex-1 font-display text-[18px] font-semibold text-ink">{monthLabel}</h2>
        <NavButton label="Oldingi oy" icon={ChevronLeft} onClick={onBack} />
        <NavButton label="Keyingi oy" icon={ChevronRight} onClick={onForward} disabled={!canGoForward} />
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1.5 text-center">
        {WEEKDAYS.map((name) => (
          <span key={name} className="pb-0.5 text-[12px] font-medium text-ink-faint">
            {name}
          </span>
        ))}
        {Array.from({ length }, (_, index) => {
          const day = index + 1;
          const lesson = byDay.get(day);
          return (
            <span
              key={day}
              title={lesson?.label}
              style={day === 1 ? { gridColumnStart: offset + 1 } : undefined}
              className={cn(
                "grid h-10 place-items-center rounded-xl text-[14px] font-semibold tnum",
                lesson ? DAY[lesson.status] : "font-medium text-ink-faint/60",
                day === today && "ring-2 ring-brand",
              )}
            >
              {day}
            </span>
          );
        })}
      </div>
    </Card>
  );
}
