import { useCallback } from "react";
import { UtensilsCrossed } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import SectionHeader from "../components/ui/SectionHeader";
import Skeleton from "../components/ui/Skeleton";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalMenu } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { formatDay } from "../utils/format";

// Free-text `items` is stored one dish per line — split into a list, drop blanks.
function itemLines(items) {
  return String(items ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function PortalMenu() {
  const { activeStudentId } = usePortalAuth();

  const loadMenu = useCallback(() => getPortalMenu(activeStudentId, "week"), [activeStudentId]);
  const menu = usePortalResource(loadMenu, Boolean(activeStudentId));
  const days = menu.data ?? [];

  return (
    <PageShell>
      <PageTitle title="Ovqat" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {menu.loading ? (
          [0, 1, 2].map((index) => <Skeleton key={index} className="h-28 rounded-card" />)
        ) : menu.error ? (
          <PortalErrorState onRetry={menu.reload} />
        ) : days.length === 0 ? (
          <Card>
            <EmptyState icon={UtensilsCrossed} text="Menyu hali yo'q" />
          </Card>
        ) : (
          days.map((day) => (
            <Card key={day.id}>
              <SectionHeader title={formatDay(day.date)} />
              <ul className="mt-2.5 flex flex-col gap-2">
                {itemLines(day.items).map((line, index) => (
                  <li key={index} className="flex items-center gap-2.5 text-[15px] text-ink">
                    <i className="h-2 w-2 flex-none rounded-full bg-brand-light" />
                    {line}
                  </li>
                ))}
              </ul>
              {day.note && (
                <p className="mt-3 rounded-btn bg-tint-butter px-3.5 py-2.5 text-[14px] text-ink">{day.note}</p>
              )}
            </Card>
          ))
        )}
      </div>
    </PageShell>
  );
}
