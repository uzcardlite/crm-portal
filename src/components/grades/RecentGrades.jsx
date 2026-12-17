import { ClipboardList } from "lucide-react";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";
import { formatDayMonth } from "../../utils/format";

function badgeTone(percent) {
  if (percent === null) return "bg-surface-sunken text-ink-soft";
  if (percent >= 90) return "bg-tint-mint text-teal";
  if (percent >= 80) return "bg-brand-soft text-brand";
  if (percent >= 70) return "bg-tint-butter text-amber";
  return "bg-tint-rose text-rose";
}

function when(date, todayIso) {
  if (date === todayIso) return "Bugun";
  const days = Math.round((new Date(todayIso) - new Date(date)) / 86400000);
  return days === 1 ? "Kecha" : formatDayMonth(date);
}

// A mark on its own says nothing a parent can act on: each row carries the
// subject and what the mark was for.
export default function RecentGrades({ grades = [] }) {
  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <Card>
      <SectionHeader title="So'nggi baholar" />

      {grades.length === 0 ? (
        <EmptyState icon={ClipboardList} text="Hali baho yo'q" />
      ) : (
        <div className="mt-1.5">
          {grades.map((grade) => (
            <div
              key={grade.id}
              className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0"
            >
              <span
                className={cn(
                  "grid h-11 w-11 flex-none place-items-center rounded-xl font-display text-[17px] font-semibold",
                  badgeTone(grade.percent),
                )}
              >
                {grade.score}
              </span>
              <span className="min-w-0 flex-1">
                <b className="block truncate text-[15px] font-medium text-ink">{grade.subject}</b>
                <span className="block truncate text-[13px] text-ink-faint">{grade.title}</span>
              </span>
              <span className="flex-none text-[13px] text-ink-faint">{when(grade.date, todayIso)}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
