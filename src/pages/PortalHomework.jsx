import { useCallback, useMemo } from "react";
import { BookOpen, Check, X } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Pill from "../components/ui/Pill";
import Skeleton from "../components/ui/Skeleton";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalHomework } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { formatDay } from "../utils/format";
import { toIsoDate } from "../utils/portalSchedule";

export default function PortalHomework() {
  const { activeStudentId } = usePortalAuth();
  const todayIso = useMemo(() => toIsoDate(new Date()), []);

  const enabled = Boolean(activeStudentId);
  const loadHomework = useCallback(() => getPortalHomework(activeStudentId), [activeStudentId]);
  const homework = usePortalResource(loadHomework, enabled);

  // Backend order is not guaranteed — sort by due_date descending here.
  const items = useMemo(
    () =>
      [...(homework.data ?? [])].sort((a, b) =>
        String(b.due_date ?? "").localeCompare(String(a.due_date ?? "")),
      ),
    [homework.data],
  );

  return (
    <PageShell>
      <PageTitle title="Uy vazifasi" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {homework.loading ? (
          [0, 1, 2].map((index) => <Skeleton key={index} className="h-28 rounded-card" />)
        ) : homework.error ? (
          <PortalErrorState onRetry={homework.reload} />
        ) : items.length === 0 ? (
          <Card>
            <EmptyState icon={BookOpen} text="Hali vazifa yo'q" />
          </Card>
        ) : (
          items.map((task) => {
            // A due date in the past is de-emphasised, not hidden — it is still
            // useful history for the parent.
            const overdue = task.due_date && String(task.due_date).slice(0, 10) < todayIso;
            return (
              <Card key={task.id}>
                <div className="flex items-start justify-between gap-3">
                  <span className="min-w-0 truncate text-[14px] font-medium text-brand">
                    {task.group_name}
                  </span>
                  {/* The teacher's check; until they mark it, the due date. */}
                  {task.done === true ? (
                    <Pill tone="teal">
                      <Check size={14} strokeWidth={2.8} /> Bajardi
                    </Pill>
                  ) : task.done === false ? (
                    <Pill tone="rose">
                      <X size={14} strokeWidth={2.8} /> Bajarmagan
                    </Pill>
                  ) : (
                    task.due_date && (
                      <Pill tone={overdue ? "neutral" : "amber"}>{formatDay(task.due_date)}</Pill>
                    )
                  )}
                </div>
                <h2 className="mt-1.5 font-display text-[18px] font-semibold leading-snug text-ink">
                  {task.title}
                </h2>
                {task.description && (
                  <p className="mt-1.5 whitespace-pre-line text-[15px] leading-relaxed text-ink-soft">
                    {task.description}
                  </p>
                )}
                {task.attachment_url && (
                  <a href={task.attachment_url} target="_blank" rel="noreferrer">
                    <img
                      src={task.attachment_url}
                      alt="Vazifa rasmi"
                      loading="lazy"
                      className="mt-3 max-h-64 w-full rounded-2xl bg-surface-sunken object-contain"
                    />
                  </a>
                )}
              </Card>
            );
          })
        )}
      </div>
    </PageShell>
  );
}
