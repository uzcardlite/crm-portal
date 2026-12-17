import { useCallback, useMemo, useState } from "react";
import { CalendarX } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Skeleton from "../components/ui/Skeleton";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalSchedule } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { cn } from "../utils/cn";
import { dayKeyFromDate } from "../utils/portalSchedule";

// The week as a strip of seven days and, under it, the chosen day's lessons.
const DAYS = [
  { key: "mon", label: "Dushanba", short: "Du" },
  { key: "tue", label: "Seshanba", short: "Se" },
  { key: "wed", label: "Chorshanba", short: "Ch" },
  { key: "thu", label: "Payshanba", short: "Pa" },
  { key: "fri", label: "Juma", short: "Ju" },
  { key: "sat", label: "Shanba", short: "Sh" },
  { key: "sun", label: "Yakshanba", short: "Ya" },
];

const TINTS = ["bg-tint-sky", "bg-tint-lilac", "bg-tint-mint", "bg-tint-butter"];

// This week's dates, Monday first, to sit under the day names.
function weekDates(now) {
  const monday = now.getDate() - ((now.getDay() + 6) % 7);
  return DAYS.map((_, index) =>
    new Date(now.getFullYear(), now.getMonth(), monday + index).getDate(),
  );
}

export default function PortalSchedule() {
  const { activeStudentId } = usePortalAuth();
  const load = useCallback(() => getPortalSchedule(activeStudentId), [activeStudentId]);
  const schedule = usePortalResource(load, Boolean(activeStudentId));

  const now = useMemo(() => new Date(), []);
  const today = dayKeyFromDate(now);
  const dates = useMemo(() => weekDates(now), [now]);
  const [selected, setSelected] = useState(today);

  const byDay = useMemo(() => {
    const map = Object.fromEntries(DAYS.map((day) => [day.key, []]));
    (schedule.data ?? []).forEach((group) => {
      // `sessions` carries the per-day time; a group without it falls back to
      // its own default so an older response still lands on the right days.
      const sessions =
        group.sessions?.length > 0
          ? group.sessions
          : (group.days ?? []).map((day) => ({ day, time: group.time, duration_minutes: group.duration_minutes }));

      sessions.forEach((session) => {
        if (!map[session.day]) return;
        map[session.day].push({
          id: `${group.group_id}-${session.day}`,
          group_name: group.group_name,
          teacher_name: group.teacher_name,
          room_name: group.room_name,
          time: session.time || group.time,
          duration: session.duration_minutes || group.duration_minutes,
        });
      });
    });

    Object.values(map).forEach((rows) =>
      rows.sort((a, b) => String(a.time ?? "").localeCompare(String(b.time ?? ""))),
    );
    return map;
  }, [schedule.data]);

  const total = Object.values(byDay).reduce((sum, rows) => sum + rows.length, 0);
  const rows = byDay[selected];

  return (
    <PageShell>
      <PageTitle title="Jadval" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {schedule.loading ? (
          <>
            <Skeleton className="h-[84px] rounded-card" />
            <Skeleton className="h-40 rounded-card" />
          </>
        ) : schedule.error ? (
          <PortalErrorState title="Jadvalni yuklab bo'lmadi" onRetry={schedule.reload} />
        ) : total === 0 ? (
          <Card>
            <EmptyState icon={CalendarX} text="Hali jadval yo'q" />
          </Card>
        ) : (
          <>
            <Card padding="p-2" className="flex gap-1">
              {DAYS.map((day, index) => {
                const active = day.key === selected;
                return (
                  <button
                    key={day.key}
                    type="button"
                    onClick={() => setSelected(day.key)}
                    aria-pressed={active}
                    aria-label={`${day.label}, ${byDay[day.key].length} dars`}
                    className={cn(
                      "flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl py-2 transition-colors",
                      active ? "bg-brand text-white" : "text-ink",
                    )}
                  >
                    <span className={cn("text-[12px]", active ? "text-white/85" : "text-ink-faint")}>
                      {day.short}
                    </span>
                    <b
                      className={cn(
                        "font-display text-[18px] font-semibold leading-none",
                        !active && day.key === today && "text-brand",
                      )}
                    >
                      {dates[index]}
                    </b>
                    <i
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        byDay[day.key].length === 0 ? "bg-transparent" : active ? "bg-white" : "bg-brand-light",
                      )}
                    />
                  </button>
                );
              })}
            </Card>

            {rows.length === 0 ? (
              <Card>
                <EmptyState icon={CalendarX} text="Dam olish kuni" />
              </Card>
            ) : (
              rows.map((row, index) => (
                <section
                  key={row.id}
                  className={cn("flex items-center gap-4 rounded-card p-4", TINTS[index % TINTS.length])}
                >
                  <span className="flex-none text-center">
                    <b className="block font-display text-[24px] font-semibold leading-none text-ink">
                      {row.time || "—"}
                    </b>
                    {row.duration && (
                      <span className="mt-1.5 block text-[13px] text-ink-soft tnum">{row.duration} daq</span>
                    )}
                  </span>
                  <span className="h-11 w-px flex-none bg-ink/10" />
                  <span className="min-w-0 flex-1">
                    <b className="block truncate font-display text-[18px] font-semibold text-ink">
                      {row.group_name}
                    </b>
                    <span className="mt-0.5 block truncate text-[14px] text-ink-soft">
                      {[row.teacher_name, row.room_name].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                </section>
              ))
            )}
          </>
        )}
      </div>
    </PageShell>
  );
}
