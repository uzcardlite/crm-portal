import Avatar from "../ui/Avatar";
import Card from "../ui/Card";

// A teacher's own words, never summarised — the sentence is the whole value.
export default function TeacherNote({ note }) {
  if (!note) return null;

  return (
    <Card>
      <div className="flex items-center gap-3">
        <Avatar src={note.teacher_photo_url} size="md" />
        <span className="min-w-0 flex-1">
          <b className="block truncate font-display text-[16px] font-semibold text-ink">
            {note.teacher_name}
          </b>
          {note.group_name && (
            <span className="block truncate text-[13px] text-ink-faint">{note.group_name}</span>
          )}
        </span>
        <span className="flex-none self-start text-[13px] text-ink-faint">{note.when}</span>
      </div>
      <p className="mt-3 rounded-2xl rounded-tl-md bg-brand-soft px-4 py-3 text-[15px] leading-relaxed text-ink">
        {note.text}
      </p>
    </Card>
  );
}
