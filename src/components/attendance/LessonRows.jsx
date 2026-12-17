import { useState } from "react";
import { ArrowDown, ArrowUp, CalendarX } from "lucide-react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import PeriodSegment from "../ui/PeriodSegment";
import Pill from "../ui/Pill";
import SectionHeader from "../ui/SectionHeader";

// One row per lesson that has already happened, with the gate times under it.
// This is the block that turns "present" into "arrived at 13:52, left at 15:38".
const WEEKDAY = {
  mon: "Du", tue: "Se", wed: "Ch", thu: "Pa", fri: "Ju", sat: "Sh", sun: "Ya",
};

// A whole month of rows buries the chart below it; the rest is one tap away.
const COLLAPSED = 6;

function statusOf(lesson) {
  if (lesson.status === "present") return { tone: "teal", label: "Keldi" };
  if (lesson.status === "late") {
    return { tone: "amber", label: lesson.lateBy ? `${lesson.lateBy} daq kech` : "Kechikdi" };
  }
  if (lesson.status === "absent") return { tone: "rose", label: "Kelmadi" };
  return { tone: "neutral", label: "—" };
}

function LessonRow({ lesson }) {
  const status = statusOf(lesson);
  const movedFrom =
    lesson.kind === "moved" && lesson.moved_from ? Number(String(lesson.moved_from).slice(8, 10)) : null;

  return (
    <div className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0">
      <span className="grid h-12 w-11 flex-none content-center rounded-xl bg-surface-sunken text-center">
        <b className="font-display text-[17px] font-semibold leading-none text-ink">
          {Number(String(lesson.date).slice(8, 10))}
        </b>
        <span className="mt-1 text-[11px] font-medium leading-none text-ink-faint">
          {WEEKDAY[lesson.weekday] || ""}
        </span>
      </span>

      <span className="min-w-0 flex-1">
        <b className="block truncate text-[15px] font-medium text-ink">{lesson.group_name}</b>
        <span className="mt-0.5 flex items-center gap-2.5 whitespace-nowrap text-[13px] text-ink-faint tnum">
          {lesson.gate?.in || lesson.gate?.out ? (
            <>
              {lesson.gate.in && (
                <span className="inline-flex items-center gap-1" aria-label={`Keldi ${lesson.gate.in}`}>
                  <ArrowDown size={13} strokeWidth={2.6} className="text-teal" />
                  {lesson.gate.in}
                </span>
              )}
              {lesson.gate.out && (
                <span className="inline-flex items-center gap-1" aria-label={`Ketdi ${lesson.gate.out}`}>
                  <ArrowUp size={13} strokeWidth={2.6} />
                  {lesson.gate.out}
                </span>
              )}
            </>
          ) : (
            lesson.time
          )}
          {lesson.kind === "extra" && <span className="truncate">qo'shimcha</span>}
          {movedFrom && <span className="truncate">{movedFrom}-sanadan</span>}
        </span>
      </span>

      <Pill tone={status.tone}>{status.label}</Pill>
    </div>
  );
}

export default function LessonRows({ rows = [], groups = [], filter, onFilter }) {
  const [expanded, setExpanded] = useState(false);
  const matching = filter ? rows.filter((lesson) => lesson.group_name === filter) : rows;
  const shown = expanded ? matching : matching.slice(0, COLLAPSED);
  const hidden = matching.length - shown.length;

  return (
    <>
      {groups.length > 1 && (
        <PeriodSegment
          periods={[{ key: null, label: "Barchasi" }, ...groups]}
          value={filter}
          onChange={onFilter}
        />
      )}

      <Card>
        <SectionHeader title="Darslar" aside={matching.length > 0 ? matching.length : null} />

        {matching.length === 0 ? (
          <EmptyState icon={CalendarX} text="Bu oyda dars yo'q" />
        ) : (
          <div className="mt-1.5">
            {shown.map((lesson) => (
              <LessonRow key={`${lesson.group_id}-${lesson.date}`} lesson={lesson} />
            ))}
            {hidden > 0 && (
              <Button variant="secondary" className="mt-1.5 w-full" onClick={() => setExpanded(true)}>
                Yana {hidden}
              </Button>
            )}
          </div>
        )}
      </Card>
    </>
  );
}
