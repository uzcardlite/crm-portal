import { useCallback } from "react";
import { Star } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Skeleton from "../components/ui/Skeleton";
import SectionHeader from "../components/ui/SectionHeader";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalReactions, getPortalStars } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { formatDay } from "../utils/format";

// The stars total is the sum of every reaction a teacher has given — this
// screen is that same number, plus the list it is built from.
export default function PortalStars() {
  const { activeStudentId } = usePortalAuth();
  const enabled = Boolean(activeStudentId);

  const loadStars = useCallback(() => getPortalStars(activeStudentId), [activeStudentId]);
  const loadReactions = useCallback(() => getPortalReactions(activeStudentId), [activeStudentId]);
  const stars = usePortalResource(loadStars, enabled);
  const reactions = usePortalResource(loadReactions, enabled);

  const loading = stars.loading || reactions.loading;
  const total = stars.data?.total ?? 0;
  const rows = reactions.data ?? [];

  return (
    <PageShell>
      <PageTitle title="Yulduzchalar" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {stars.error ? (
          <PortalErrorState title="Yulduzchalarni yuklab bo'lmadi" onRetry={stars.reload} />
        ) : loading ? (
          <Skeleton className="h-[132px] rounded-[26px]" />
        ) : (
          <section className="flex items-center gap-4 rounded-[26px] bg-navy-grad p-5 text-white shadow-float">
            <span className="grid h-[72px] w-[72px] flex-none place-items-center rounded-[22px] bg-white/[.1]">
              <Star size={38} className="fill-[#F8C84E] text-[#F8C84E]" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <b className="block font-display text-[44px] font-semibold leading-none">{total}</b>
              <span className="mt-1.5 block text-[14px] text-[#93B8F8]">yulduz</span>
            </span>
            {stars.data?.rank && (
              <span className="flex-none text-right">
                <b className="block font-display text-[24px] font-semibold leading-none">
                  {stars.data.rank}-o'rin
                </b>
                {stars.data.group_size && (
                  <span className="mt-1.5 block text-[14px] text-[#93B8F8]">
                    {stars.data.group_size} tadan
                  </span>
                )}
              </span>
            )}
          </section>
        )}

        <Card>
          <SectionHeader title="Ustozlardan" />

          {reactions.error ? (
            <PortalErrorState title="Ro'yxatni yuklab bo'lmadi" onRetry={reactions.reload} />
          ) : loading ? (
            <div className="mt-3 flex flex-col gap-2">
              {[0, 1, 2].map((index) => (
                <Skeleton key={index} className="h-12 w-full" />
              ))}
            </div>
          ) : rows.length === 0 ? (
            <EmptyState icon={Star} text="Hali yulduz yo'q" />
          ) : (
            <div className="mt-1.5">
              {rows.map((row) => (
                <div
                  key={row.id}
                  className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0"
                >
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-tint-butter text-[20px]">
                    {row.emoji}
                  </span>
                  <span className="min-w-0 flex-1">
                    <b className="block truncate text-[15px] font-medium text-ink">
                      {row.note || row.teacher_name}
                    </b>
                    <span className="block truncate text-[13px] text-ink-faint">
                      {[row.note ? row.teacher_name : row.group_name, formatDay(row.created_at)]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                  <b className="flex-none font-display text-[17px] font-semibold text-amber">
                    +{row.points}
                  </b>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </PageShell>
  );
}
