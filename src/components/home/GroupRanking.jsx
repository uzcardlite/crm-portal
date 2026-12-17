import { useState } from "react";
import { Trophy } from "lucide-react";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

// Top three, then the child's own row. With two groups the parent can see
// where their child is strong and where they are not.
const MEDAL = {
  1: "bg-[linear-gradient(150deg,#F9DC7F,#E0A92B)] text-[#4A3300]",
  2: "bg-[linear-gradient(150deg,#E8EAF1,#B8BECF)] text-[#2F3546]",
  3: "bg-[linear-gradient(150deg,#F0BE95,#CB8452)] text-[#43220D]",
};

function Row({ position, name, score, me }) {
  return (
    <div className={cn("flex items-center gap-3 rounded-2xl px-3 py-2.5", me && "bg-brand-soft")}>
      <span
        className={cn(
          "grid h-8 w-8 flex-none place-items-center rounded-full font-display text-[14px] font-bold tnum",
          MEDAL[position] || "bg-surface-sunken text-ink-soft",
        )}
      >
        {position}
      </span>
      <span
        className={cn(
          "min-w-0 flex-1 truncate text-[15px]",
          me ? "font-semibold text-brand" : "font-medium text-ink",
        )}
      >
        {name}
      </span>
      <span className="flex-none font-display text-[16px] font-semibold text-ink tnum">{score}%</span>
    </div>
  );
}

export default function GroupRanking({ groups = [] }) {
  const [index, setIndex] = useState(0);
  // The other child may be in fewer groups than the one just looked at.
  const group = groups[index] ?? groups[0];

  return (
    <Card>
      <SectionHeader
        title="Reyting"
        aside={group ? `${group.me.position} / ${group.total_students}` : null}
      />

      {!group ? (
        <EmptyState icon={Trophy} text="Hali baho yetarli emas" />
      ) : (
        <>
          {groups.length > 1 && (
            <div className="mt-3 flex gap-1 rounded-btn bg-surface-sunken p-1">
              {groups.map((item) => (
                <button
                  key={item.group_id}
                  type="button"
                  onClick={() => setIndex(groups.indexOf(item))}
                  aria-pressed={item === group}
                  className={cn(
                    "h-9 min-w-0 flex-1 truncate rounded-[10px] px-2 text-[13px] font-semibold transition-colors",
                    item === group ? "bg-surface text-ink shadow-card dark:bg-plate" : "text-ink-faint",
                  )}
                >
                  {item.group_name}
                </button>
              ))}
            </div>
          )}

          <div className="-mx-1 mt-2.5 flex flex-col gap-0.5">
            {group.top.map((student) => (
              <Row
                key={student.student_id}
                position={student.position}
                name={student.full_name}
                score={student.score}
                me={student.student_id === group.me.student_id}
              />
            ))}
            {/* Only append the child's own row when they are NOT already one of
                the three above — otherwise they'd show up twice. */}
            {!group.top.some((student) => student.student_id === group.me.student_id) && (
              <Row
                position={group.me.position}
                name={group.me.full_name}
                score={group.me.score}
                me
              />
            )}
          </div>
        </>
      )}
    </Card>
  );
}
