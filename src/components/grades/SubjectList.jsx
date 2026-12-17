import { GraduationCap } from "lucide-react";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

// Subjects strongest first, each with which way it moved.
export default function SubjectList({ subjects = [] }) {
  return (
    <Card>
      <SectionHeader title="Fanlar" />

      {subjects.length === 0 ? (
        <EmptyState icon={GraduationCap} text="Hali baho yo'q" />
      ) : (
        <div className="mt-3 flex flex-col gap-4">
          {subjects.map((subject) => (
            <div key={subject.subject}>
              <div className="flex items-baseline gap-2">
                <b className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">
                  {subject.subject}
                </b>
                {Boolean(subject.delta) && (
                  <span
                    className={cn(
                      "flex-none text-[13px] font-semibold",
                      subject.delta > 0 ? "text-teal" : "text-rose",
                    )}
                  >
                    {subject.delta > 0 ? "↑" : "↓"} {Math.abs(subject.delta)}%
                  </span>
                )}
                <span className="flex-none font-display text-[16px] font-semibold text-ink">
                  {subject.percent}%
                </span>
              </div>
              <span className="mt-2 block h-2 overflow-hidden rounded-full bg-surface-sunken">
                <i
                  className="block h-full rounded-full bg-brand"
                  style={{ width: `${Math.max(0, Math.min(100, subject.percent))}%` }}
                />
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
