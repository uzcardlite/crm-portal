import { Link } from "react-router-dom";
import Avatar from "../ui/Avatar";
import { cn } from "../../utils/cn";
import { formatWhen } from "../../utils/format";

// A row names the teacher, the subject, and the last thing said. Until the API
// carries the name, the group stands in for it.
export default function ThreadRow({ thread, teacherName }) {
  const title = teacherName || thread.group_name || "Ustoz";
  const unread = thread.unread_count > 0;

  return (
    <Link
      to={`/chat/${thread.id}`}
      className="flex items-center gap-3 border-t border-line py-3 first:border-t-0"
    >
      <Avatar src={thread.photo_url} alt={title} size="lg" />

      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <b className="truncate font-display text-[16px] font-semibold text-ink">{title}</b>
          <span className="flex-none text-[12px] text-ink-faint tnum">
            {thread.last_message_at ? formatWhen(thread.last_message_at) : ""}
          </span>
        </span>
        {teacherName && thread.group_name && (
          <span className="block truncate text-[13px] font-medium text-brand">{thread.group_name}</span>
        )}
        <span className="mt-0.5 flex items-center gap-2">
          <span
            className={cn(
              "min-w-0 flex-1 truncate text-[14px]",
              unread ? "font-semibold text-ink" : "text-ink-faint",
            )}
          >
            {thread.last_message_body || "Yozishni boshlang"}
          </span>
          {unread && (
            <span className="grid h-[22px] min-w-[22px] flex-none place-items-center rounded-full bg-brand px-1.5 text-[12px] font-semibold text-white">
              {thread.unread_count > 9 ? "9+" : thread.unread_count}
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}
