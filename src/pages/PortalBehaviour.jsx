import { useCallback, useMemo } from "react";
import { Smile } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Skeleton from "../components/ui/Skeleton";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalBehaviour } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { formatDay } from "../utils/format";
import { cn } from "../utils/cn";

// A signed integer as a display string: +5, −3, 0.
function signed(value) {
  const number = Number(value ?? 0);
  return number > 0 ? `+${number}` : String(number).replace("-", "−");
}

// Positive points read green, negative read red, zero stays neutral.
function tintOf(value) {
  const number = Number(value ?? 0);
  if (number > 0) return "bg-tint-mint text-teal";
  if (number < 0) return "bg-tint-rose text-rose";
  return "bg-surface-sunken text-ink-soft";
}

function Total({ label, value }) {
  return (
    <section className={cn("rounded-card p-4", tintOf(value))}>
      <span className="text-[14px] font-medium">{label}</span>
      <b className="mt-2.5 block font-display text-[28px] font-semibold leading-none">{signed(value)}</b>
    </section>
  );
}

export default function PortalBehaviour() {
  const { activeStudentId } = usePortalAuth();

  const enabled = Boolean(activeStudentId);
  const loadBehaviour = useCallback(() => getPortalBehaviour(activeStudentId), [activeStudentId]);
  const behaviour = usePortalResource(loadBehaviour, enabled);

  // Backend order is not guaranteed — sort by date descending here.
  const items = useMemo(
    () =>
      [...(behaviour.data ?? [])].sort((a, b) =>
        String(b.date ?? "").localeCompare(String(a.date ?? "")),
      ),
    [behaviour.data],
  );

  const now = useMemo(() => new Date(), []);
  const currentMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  // Two running totals: this calendar month and all-time.
  const totals = useMemo(() => {
    let thisMonth = 0;
    let overall = 0;
    items.forEach((entry) => {
      const points = Number(entry.points ?? 0);
      overall += points;
      if (String(entry.date).slice(0, 7) === currentMonthPrefix) thisMonth += points;
    });
    return { thisMonth, overall };
  }, [items, currentMonthPrefix]);

  return (
    <PageShell>
      <PageTitle title="Axloq" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {behaviour.loading ? (
          <>
            <Skeleton className="h-24 rounded-card" />
            <Skeleton className="h-64 rounded-card" />
          </>
        ) : behaviour.error ? (
          <PortalErrorState onRetry={behaviour.reload} />
        ) : items.length === 0 ? (
          <Card>
            <EmptyState icon={Smile} text="Hammasi joyida" />
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Total label="Bu oy" value={totals.thisMonth} />
              <Total label="Jami" value={totals.overall} />
            </div>

            <Card>
              {items.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-start gap-3 border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <span
                    className={cn(
                      "grid h-11 min-w-11 flex-none place-items-center rounded-xl px-2 font-display text-[17px] font-semibold",
                      tintOf(entry.points),
                    )}
                  >
                    {signed(entry.points)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <b className="truncate text-[15px] font-medium text-ink">{entry.group_name}</b>
                      <span className="flex-none text-[13px] text-ink-faint">{formatDay(entry.date)}</span>
                    </span>
                    {entry.note && (
                      <span className="mt-0.5 block whitespace-pre-line text-[14px] leading-snug text-ink-soft">
                        {entry.note}
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </Card>
          </>
        )}
      </div>
    </PageShell>
  );
}
