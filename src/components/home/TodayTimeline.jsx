import { BookOpen, Clock, LogIn, LogOut, Star } from "lucide-react";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

// The child's day as it happens: through the gate, into the lesson, a reaction
// from the teacher, back out.
const KIND = {
  gate_in: { icon: LogIn, className: "bg-tint-mint text-teal" },
  lesson: { icon: BookOpen, className: "bg-brand-soft text-brand" },
  reaction: { icon: Star, className: "bg-tint-butter text-amber" },
  gate_out: { icon: LogOut, className: "bg-surface-sunken text-ink-soft" },
};

export default function TodayTimeline({ events = [] }) {
  return (
    <Card>
      <SectionHeader title="Bugun" />

      {events.length === 0 ? (
        <EmptyState icon={Clock} text="Hali hech narsa yo'q" />
      ) : (
        <div className="mt-2 flex flex-col">
          {events.map((event, index) => {
            const { icon: Icon, className } = KIND[event.kind] ?? KIND.lesson;
            return (
              <div key={`${event.time}-${index}`} className="flex items-center gap-3 py-2">
                <span className={cn("grid h-10 w-10 flex-none place-items-center rounded-xl", className)}>
                  <Icon size={18} strokeWidth={2.2} />
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block truncate text-[15px] font-medium text-ink">{event.title}</b>
                  {/* The gate's own name says nothing a parent needs; a
                      teacher's comment does. */}
                  {event.kind === "reaction" && event.detail && (
                    <span className="block truncate text-[13px] text-ink-faint">{event.detail}</span>
                  )}
                </span>
                <span className="flex-none font-display text-[15px] font-semibold text-ink tnum">
                  {event.time}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
