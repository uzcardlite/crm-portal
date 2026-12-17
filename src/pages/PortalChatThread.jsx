import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, MessageCircle, Send } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import Avatar from "../components/ui/Avatar";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";
import PortalErrorState from "../components/portal/PortalErrorState";
import { toast } from "../components/ui/Toast";
import {
  createPortalAbsenceNotice,
  getPortalChatMessages,
  getPortalChatTeachers,
  getPortalChatThreads,
  getPortalGrades,
  markPortalChatRead,
  sendPortalChatMessage,
} from "../api/portal";
import { usePortalAuth } from "../context/PortalAuthContext";
import { usePortalResource } from "../hooks/usePortalResource";
import { getErrorMessage } from "../utils/apiError";
import { cn } from "../utils/cn";
import { formatClock, formatDay } from "../utils/format";
import { isoDayOf } from "../utils/portalSchedule";

// One conversation. Replies a parent sends most often sit above the field, so
// "bugun kelolmaydi" is one tap rather than a sentence typed at a bus stop.
const QUICK = ["Rahmat!", "Bugun kelolmaydi", "Savol bor"];

export default function PortalChatThread() {
  const { threadId } = useParams();
  const { activeStudentId } = usePortalAuth();
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef(null);

  const loadMessages = useCallback(() => getPortalChatMessages(threadId), [threadId]);
  const loadThreads = useCallback(() => getPortalChatThreads(activeStudentId), [activeStudentId]);
  const loadTeachers = useCallback(() => getPortalChatTeachers(activeStudentId), [activeStudentId]);
  const loadGrades = useCallback(() => getPortalGrades(activeStudentId), [activeStudentId]);

  const messages = usePortalResource(loadMessages, Boolean(threadId));
  const threads = usePortalResource(loadThreads, Boolean(activeStudentId));
  const teachers = usePortalResource(loadTeachers, Boolean(activeStudentId));
  const grades = usePortalResource(loadGrades, Boolean(activeStudentId));

  const thread = (threads.data ?? []).find((row) => String(row.id) === String(threadId));
  const teacherName = useMemo(() => {
    if (!thread?.group_name) return null;
    return (teachers.data ?? []).find((teacher) => teacher.group_name === thread.group_name)
      ?.teacher_name;
  }, [teachers.data, thread]);

  // This teacher's grades for this child, one per day — so the day a mark
  // came in shows as a card in the same conversation, not only in Baholash.
  const gradeByDate = useMemo(() => {
    const map = {};
    (grades.data ?? [])
      .filter((row) => row.group_name === thread?.group_name)
      .forEach((row) => {
        map[String(row.date).slice(0, 10)] = row;
      });
    return map;
  }, [grades.data, thread]);

  // Opening the conversation is what marks it read — the parent has seen it.
  useEffect(() => {
    if (!threadId) return;
    markPortalChatRead(threadId).catch(() => {});
  }, [threadId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages.data]);

  function send(body) {
    const text = body.trim();
    if (!text || sending) return;
    setSending(true);
    sendPortalChatMessage(threadId, text)
      .then(() => {
        setDraft("");
        messages.reload?.();
      })
      .catch((error) => toast.error(getErrorMessage(error, "Xabar yuborilmadi")))
      .finally(() => setSending(false));
  }

  // "Bugun kelolmaydi" is more than a sentence to the teacher — it also has to
  // land in Davomat as a real absence notice, not just sit in this thread.
  function sendQuick(text) {
    send(text);
    if (text !== "Bugun kelolmaydi") return;
    createPortalAbsenceNotice(threadId, text)
      .then(() => toast.success("Davomat bo'limiga ham yozib qo'yildi"))
      .catch((error) => toast.error(getErrorMessage(error, "Sababni yozib bo'lmadi")));
  }

  const rows = messages.data ?? [];

  return (
    <PageShell>
      <div className="flex items-center gap-3 px-4 pb-3 pt-4">
        <Link
          to="/chat"
          aria-label="Orqaga"
          className="grid h-11 w-11 flex-none place-items-center rounded-btn bg-surface text-ink shadow-card"
        >
          <ChevronLeft size={20} strokeWidth={2.2} />
        </Link>
        <Avatar src={thread?.photo_url} size="md" />
        <span className="min-w-0 flex-1">
          <b className="block truncate font-display text-[18px] font-semibold leading-tight text-ink">
            {teacherName || thread?.group_name || "Ustoz"}
          </b>
          {teacherName && thread?.group_name && (
            <span className="block truncate text-[13px] text-ink-faint">{thread.group_name}</span>
          )}
        </span>
      </div>

      <div className="flex flex-col gap-2.5 px-4 pb-[148px] pt-2">
        {messages.loading ? (
          <>
            <Skeleton className="h-14 w-3/4 self-start rounded-[20px]" />
            <Skeleton className="h-12 w-2/3 self-end rounded-[20px]" />
            <Skeleton className="h-16 w-4/5 self-start rounded-[20px]" />
          </>
        ) : messages.error ? (
          <PortalErrorState onRetry={messages.reload} />
        ) : rows.length === 0 ? (
          <EmptyState icon={MessageCircle} text="Hali xabar yo'q" />
        ) : (
          rows.map((message, index) => {
            const mine = message.sender_type === "parent";
            const previous = rows[index - 1];
            const dateKey = isoDayOf(message.created_at);
            const newDay = !previous || isoDayOf(previous.created_at) !== dateKey;
            const dayGrade = newDay ? gradeByDate[dateKey] : null;

            return (
              <div key={message.id} className="contents">
                {newDay && (
                  <span className="my-1 self-center text-[13px] font-medium text-ink-faint">
                    {formatDay(message.created_at)}
                  </span>
                )}
                {dayGrade && (
                  <Link
                    to="/grades"
                    className="flex max-w-[85%] items-center gap-3 self-start rounded-[20px] bg-tint-lilac p-3"
                  >
                    <span className="grid h-11 min-w-11 flex-none place-items-center rounded-xl bg-surface px-2 font-display text-[17px] font-semibold text-ink">
                      {dayGrade.score}
                    </span>
                    <b className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">
                      {dayGrade.exam_name}
                    </b>
                    <ChevronRight size={18} strokeWidth={2.2} className="flex-none text-ink-faint" />
                  </Link>
                )}
                <div
                  className={cn(
                    "max-w-[82%] whitespace-pre-line break-words rounded-[20px] px-4 py-2.5 text-[15px] leading-snug",
                    mine
                      ? "self-end rounded-br-md bg-brand text-white"
                      : "self-start rounded-bl-md bg-surface text-ink shadow-card",
                  )}
                >
                  {message.body}
                  <span
                    className={cn(
                      "mt-1 block text-right text-[11px] tnum",
                      mine ? "text-white/80" : "text-ink-faint",
                    )}
                  >
                    {formatClock(message.created_at)}
                  </span>
                </div>
              </div>
            );
          })
        )}
        {/* The margin stops it above the compose bar, not underneath. */}
        <span ref={endRef} className="scroll-mb-[148px]" />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-lg bg-bg/90 px-3 pb-3 pt-2 backdrop-blur-md">
        <div className="mb-2 flex gap-2 overflow-x-auto">
          {QUICK.map((text) => (
            <button
              key={text}
              type="button"
              onClick={() => sendQuick(text)}
              disabled={sending}
              className="h-9 flex-none rounded-xl bg-brand-soft px-3.5 text-[14px] font-semibold text-brand disabled:opacity-50"
            >
              {text}
            </button>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(draft);
          }}
          className="flex items-center gap-2 rounded-[20px] bg-surface p-1.5 pl-4 shadow-tabbar"
        >
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Xabar"
            aria-label="Xabar yozing"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-faint"
          />
          <button
            type="submit"
            disabled={!draft.trim() || sending}
            aria-label="Yuborish"
            className="grid h-11 w-11 flex-none place-items-center rounded-btn bg-brand text-white transition-opacity disabled:opacity-40"
          >
            <Send size={19} strokeWidth={2.1} />
          </button>
        </form>
      </div>
    </PageShell>
  );
}
