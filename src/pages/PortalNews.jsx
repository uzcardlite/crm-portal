import { useCallback } from "react";
import { Megaphone } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Skeleton from "../components/ui/Skeleton";
import PortalErrorState from "../components/portal/PortalErrorState";
import { getPortalNews } from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { formatDay } from "../utils/format";

export default function PortalNews() {
  const { activeStudentId } = usePortalAuth();

  const loadNews = useCallback(() => getPortalNews(activeStudentId), [activeStudentId]);
  const news = usePortalResource(loadNews, Boolean(activeStudentId));
  const items = news.data ?? [];

  return (
    <PageShell>
      <PageTitle title="Yangiliklar" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        {news.loading ? (
          [0, 1, 2].map((index) => <Skeleton key={index} className="h-28 rounded-card" />)
        ) : news.error ? (
          <PortalErrorState onRetry={news.reload} />
        ) : items.length === 0 ? (
          <Card>
            <EmptyState icon={Megaphone} text="Hali yangilik yo'q" />
          </Card>
        ) : (
          items.map((item) => (
            <Card key={item.id}>
              <span className="text-[13px] text-ink-faint">
                {formatDay(item.published_at || item.created_at)}
              </span>
              <h2 className="mt-0.5 font-display text-[18px] font-semibold leading-snug text-ink">
                {item.title}
              </h2>
              <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </Card>
          ))
        )}
      </div>
    </PageShell>
  );
}
