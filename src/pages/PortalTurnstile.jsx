import { useCallback, useMemo } from "react";
import { DoorOpen, LogIn, LogOut } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Skeleton from "../components/ui/Skeleton";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalTurnstile } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { formatClock, formatDay } from "../utils/format";
import { cn } from "../utils/cn";
import { isoDayOf } from "../utils/portalSchedule";

// Group events (already time-desc from the server) into one row per day.
function groupByDate(events) {
  const groups = [];
  let current = null;
  events.forEach((event) => {
    const key = isoDayOf(event.event_time);
    if (!current || current.key !== key) {
      current = { key, date: event.event_time, events: [] };
      groups.push(current);
    }
    // Within a day the visit reads left to right, so oldest first.
    current.events.unshift(event);
  });
  return groups;
}

export default function PortalTurnstile() {
  const { activeStudentId } = usePortalAuth();

  const enabled = Boolean(activeStudentId);
  const loadEvents = useCallback(() => getPortalTurnstile(activeStudentId), [activeStudentId]);
  const turnstile = usePortalResource(loadEvents, enabled);

  const groups = useMemo(() => groupByDate(turnstile.data ?? []), [turnstile.data]);

  return (
    <PageShell>
      <PageTitle title="Kirdi-chiqdi" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {turnstile.loading ? (
          <Skeleton className="h-64 rounded-card" />
        ) : turnstile.error ? (
          <PortalErrorState onRetry={turnstile.reload} />
        ) : groups.length === 0 ? (
          <Card>
            <EmptyState icon={DoorOpen} text="Hali yozuv yo'q" />
          </Card>
        ) : (
          <Card>
            {groups.map((group) => (
              <div
                key={group.key}
                className="flex items-center gap-3 border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0"
              >
                <b className="flex-none text-[15px] font-medium text-ink">{formatDay(group.date)}</b>
                <span className="flex min-w-0 flex-1 flex-wrap justify-end gap-1.5">
                  {group.events.map((event) => {
                    const out = event.direction === "out";
                    const Icon = out ? LogOut : LogIn;
                    return (
                      <span
                        key={event.id}
                        aria-label={`${out ? "Chiqdi" : "Kirdi"} ${formatClock(event.event_time)}`}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 font-display text-[15px] font-semibold",
                          out ? "bg-surface-sunken text-ink-soft" : "bg-tint-mint text-teal",
                        )}
                      >
                        <Icon size={15} strokeWidth={2.2} />
                        {formatClock(event.event_time)}
                      </span>
                    );
                  })}
                </span>
              </div>
            ))}
          </Card>
        )}
      </div>
    </PageShell>
  );
}
