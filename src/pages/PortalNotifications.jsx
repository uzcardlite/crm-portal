import { useCallback, useMemo, useState } from "react";
import { Bell, Check, GraduationCap, Megaphone, UserCheck } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import SectionHeader from "../components/ui/SectionHeader";
import Skeleton from "../components/ui/Skeleton";
import { cn } from "../utils/cn";
import { getPortalAnnouncements, getPortalSummary } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { formatClock, formatDay, formatMoney } from "../utils/format";

// What happened, newest first: the centre's announcements folded in with the
// child's own events. Teacher reactions will land here too once they exist —
// the shape of a row is already the one they need.
const ICON = {
  announcement: { Icon: Megaphone, tone: "bg-tint-butter text-amber" },
  attendance: { Icon: UserCheck, tone: "bg-tint-mint text-teal" },
  payment: { Icon: Check, tone: "bg-tint-mint text-teal" },
  grade: { Icon: GraduationCap, tone: "bg-brand-soft text-brand" },
};

// The API writes these labels with raw values in them — "Davomat: present",
// "To'lov: 450000.00 so'm" — so they are read back into parent-facing words.
const ATTENDANCE_TITLE = { present: "Keldi", absent: "Kelmadi", late: "Kechikdi" };

function eventTitle({ type, label }) {
  const value = String(label ?? "").split(":").pop().trim();
  if (type === "attendance") return ATTENDANCE_TITLE[value] || label;
  if (type === "payment") {
    const amount = parseFloat(value);
    return Number.isFinite(amount) ? formatMoney(amount) : label;
  }
  return label;
}

const KINDS = [
  { key: "announcement", label: "E'lonlar" },
  { key: "attendance", label: "Davomat" },
  { key: "payment", label: "To'lov" },
  { key: "grade", label: "Baholar" },
];

const STORAGE_KEY = "portal.notifications.hiddenKinds";

// Which kinds a parent wants to see, remembered on this device only — there is
// no server-side preference yet, so a phone changes what it shows, not what
// the centre sends.
function loadHidden() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export default function PortalNotifications() {
  const { activeStudentId } = usePortalAuth();
  const enabled = Boolean(activeStudentId);
  const [hidden, setHidden] = useState(loadHidden);

  function toggleKind(key) {
    setHidden((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // Private mode or a full quota — the toggle still works this visit.
      }
      return next;
    });
  }

  const loadSummary = useCallback(() => getPortalSummary(activeStudentId), [activeStudentId]);
  const loadAnnouncements = useCallback(() => getPortalAnnouncements(), []);

  const summary = usePortalResource(loadSummary, enabled);
  const announcements = usePortalResource(loadAnnouncements, enabled);

  const allRows = useMemo(() => {
    const items = [];

    (announcements.data ?? []).forEach((item) => {
      items.push({
        id: `ann-${item.id}`,
        kind: "announcement",
        title: item.title,
        detail: item.body,
        at: item.created_at,
      });
    });

    (summary.data?.recent_events ?? []).forEach((event, index) => {
      items.push({
        id: `event-${event.type}-${event.date}-${index}`,
        kind: ICON[event.type] ? event.type : "grade",
        title: eventTitle(event),
        detail: null,
        at: event.date,
      });
    });

    return items.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  }, [announcements.data, summary.data]);

  const rows = useMemo(
    () => allRows.filter((row) => !hidden.has(row.kind)),
    [allRows, hidden],
  );

  const loading = summary.loading || announcements.loading;

  // Everything is grouped under the day it happened, so a parent reads it the
  // way they remember it rather than as one undifferentiated list.
  const days = useMemo(() => {
    const groups = [];
    rows.forEach((row) => {
      const day = formatDay(row.at);
      const last = groups[groups.length - 1];
      if (last?.day === day) last.rows.push(row);
      else groups.push({ day, rows: [row] });
    });
    return groups;
  }, [rows]);

  return (
    <PageShell>
      <PageTitle title="Bildirishnomalar" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        <div className="flex flex-wrap gap-2">
          {KINDS.map((kind) => {
            const on = !hidden.has(kind.key);
            return (
              <button
                key={kind.key}
                type="button"
                onClick={() => toggleKind(kind.key)}
                aria-pressed={on}
                className={cn(
                  "h-10 rounded-xl px-3.5 text-[14px] font-semibold transition-colors",
                  on ? "bg-plate text-white" : "bg-surface text-ink-faint shadow-card",
                )}
              >
                {kind.label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <Skeleton className="h-64 rounded-card" />
        ) : rows.length === 0 ? (
          <Card>
            <EmptyState icon={Bell} text="Hozircha bo'sh" />
          </Card>
        ) : (
          days.map((group) => (
            <Card key={group.day}>
              <SectionHeader title={group.day} />
              <div className="mt-1.5">
                {group.rows.map((row) => {
                  const { Icon, tone } = ICON[row.kind] || ICON.grade;
                  return (
                    <div
                      key={row.id}
                      className="flex items-start gap-3 border-t border-line py-3 first:border-t-0 last:pb-0"
                    >
                      <span className={cn("grid h-10 w-10 flex-none place-items-center rounded-xl", tone)}>
                        <Icon size={18} strokeWidth={2.2} />
                      </span>
                      <span className="min-w-0 flex-1 self-center">
                        <b className="block text-[15px] font-medium leading-snug text-ink">{row.title}</b>
                        {row.detail && (
                          <span className="mt-0.5 line-clamp-2 text-[14px] leading-snug text-ink-faint">
                            {row.detail}
                          </span>
                        )}
                      </span>
                      {String(row.at).includes("T") && (
                        <span className="flex-none pt-0.5 text-[13px] text-ink-faint tnum">
                          {formatClock(row.at)}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          ))
        )}
      </div>
    </PageShell>
  );
}
