import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Megaphone, Plus, Search, X } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import Avatar from "../components/ui/Avatar";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import PeriodSegment from "../components/ui/PeriodSegment";
import Skeleton from "../components/ui/Skeleton";
import SectionHeader from "../components/ui/SectionHeader";
import Sheet from "../components/ui/Sheet";
import ThreadRow from "../components/chat/ThreadRow";
import PortalErrorState from "../components/portal/PortalErrorState";
import { toast } from "../components/ui/Toast";
import {
  createPortalChatThread,
  getPortalAnnouncements,
  getPortalChatTeachers,
  getPortalChatThreads,
} from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { getErrorMessage } from "../utils/apiError";
import bellImage from "../assets/3d/eslatma.webp";
import { formatDay } from "../utils/format";

const FILTERS = [
  { key: "all", label: "Barchasi" },
  { key: "teachers", label: "Ustozlar" },
  { key: "centre", label: "Markaz" },
];

// Teachers the parent writes to, and the centre's own announcements pinned
// above them — a schedule change should never be buried between two chats.
export default function PortalChat() {
  const { activeStudentId } = usePortalAuth();
  const enabled = Boolean(activeStudentId);

  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [picker, setPicker] = useState(false);
  const [openingId, setOpeningId] = useState(null);

  const loadThreads = useCallback(() => getPortalChatThreads(activeStudentId), [activeStudentId]);
  const loadTeachers = useCallback(() => getPortalChatTeachers(activeStudentId), [activeStudentId]);
  const loadAnnouncements = useCallback(() => getPortalAnnouncements(), []);

  const threads = usePortalResource(loadThreads, enabled);
  const teachers = usePortalResource(loadTeachers, enabled);
  const announcements = usePortalResource(loadAnnouncements, enabled);

  // The thread row does not carry the teacher's name yet, so it is matched by
  // group; when the API starts sending it, this falls away.
  const teacherByGroup = useMemo(() => {
    const map = {};
    (teachers.data ?? []).forEach((teacher) => {
      map[teacher.group_name] = teacher.teacher_name;
    });
    return map;
  }, [teachers.data]);

  const rows = useMemo(() => {
    const all = threads.data ?? [];
    const text = query.trim().toLowerCase();
    if (!text) return all;
    return all.filter((thread) =>
      [thread.group_name, teacherByGroup[thread.group_name], thread.last_message_body]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(text)),
    );
  }, [threads.data, query, teacherByGroup]);

  const latestAnnouncement = (announcements.data ?? [])[0];
  const started = new Set((threads.data ?? []).map((thread) => thread.group_name));
  const canStart = (teachers.data ?? []).filter((teacher) => !started.has(teacher.group_name));

  function openWith(teacher) {
    setOpeningId(teacher.teacher_id);
    createPortalChatThread(activeStudentId, teacher.teacher_id)
      .then(() => {
        setPicker(false);
        threads.reload?.();
      })
      .catch((error) => toast.error(getErrorMessage(error, "Suhbatni ochib bo'lmadi")))
      .finally(() => setOpeningId(null));
  }

  return (
    <PageShell>
      <PageTitle title="Chatlar" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        <label className="flex h-12 items-center gap-2.5 rounded-2xl bg-surface px-4 text-ink-faint shadow-card">
          <Search size={18} strokeWidth={2.2} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Qidirish"
            aria-label="Ustoz yoki xabar qidirish"
            className="w-full bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-faint"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Tozalash">
              <X size={18} strokeWidth={2.2} />
            </button>
          )}
        </label>

        <PeriodSegment periods={FILTERS} value={filter} onChange={setFilter} />

        {filter !== "teachers" && latestAnnouncement && (
          <Link
            to="/notifications"
            className="relative flex min-h-[92px] items-center overflow-hidden rounded-card bg-tint-butter p-4"
          >
            <span className="min-w-0 flex-1 pr-20">
              <span className="block text-[13px] font-medium text-ink-soft">
                E'lon · {formatDay(latestAnnouncement.created_at)}
              </span>
              <b className="mt-1 line-clamp-2 font-display text-[17px] font-semibold leading-snug text-ink">
                {latestAnnouncement.title}
              </b>
            </span>
            <img src={bellImage} alt="" className="absolute right-3 top-1/2 h-[68px] w-[68px] -translate-y-1/2 object-contain" />
          </Link>
        )}
        {filter === "centre" && !latestAnnouncement && !announcements.loading && (
          <Card>
            <EmptyState icon={Megaphone} text="Hali e'lon yo'q" />
          </Card>
        )}

        {filter !== "centre" && (
          <Card>
            <SectionHeader
              title="Ustozlar"
              aside={
                canStart.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setPicker(true)}
                    className="flex h-9 items-center gap-1 rounded-xl bg-brand-soft px-3 text-[14px] font-semibold text-brand"
                  >
                    <Plus size={16} strokeWidth={2.4} /> Yangi
                  </button>
                ) : null
              }
            />

            {threads.loading ? (
              <div className="mt-3 flex flex-col gap-3">
                {[0, 1, 2].map((index) => (
                  <Skeleton key={index} className="h-[62px]" />
                ))}
              </div>
            ) : threads.error ? (
              <PortalErrorState title="Suhbatlarni yuklab bo'lmadi" onRetry={threads.reload} />
            ) : rows.length === 0 ? (
              <EmptyState icon={MessageCircle} text={query ? "Hech narsa topilmadi" : "Hali suhbat yo'q"} />
            ) : (
              <div className="-mb-2 mt-1">
                {rows.map((thread) => (
                  <ThreadRow
                    key={thread.id}
                    thread={thread}
                    teacherName={thread.teacher_name || teacherByGroup[thread.group_name]}
                  />
                ))}
              </div>
            )}
          </Card>
        )}
      </div>

      <Sheet open={picker} onClose={() => setPicker(false)}>
        <SectionHeader title="Kimga?" />
        <div className="mt-3 flex flex-col gap-2">
          {canStart.map((teacher) => (
            <button
              key={teacher.teacher_id}
              type="button"
              disabled={openingId === teacher.teacher_id}
              onClick={() => openWith(teacher)}
              className="flex items-center gap-3 rounded-2xl bg-surface-sunken p-3 text-left disabled:opacity-50"
            >
              <Avatar size="md" />
              <span className="min-w-0 flex-1">
                <b className="block truncate font-display text-[16px] font-semibold text-ink">
                  {teacher.teacher_name}
                </b>
                <span className="block truncate text-[13px] text-ink-faint">{teacher.group_name}</span>
              </span>
            </button>
          ))}
        </div>
      </Sheet>
    </PageShell>
  );
}
