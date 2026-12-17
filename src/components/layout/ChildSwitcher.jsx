import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import Avatar from "../ui/Avatar";
import { usePortalAuth } from "../../context/PortalAuthContext";
import { cn } from "../../utils/cn";

// Which child is being looked at, and one tap to change. With a single child
// it stops being a control and just names them — a dropdown that opens onto
// one option is a dead end.
export default function ChildSwitcher() {
  const { students, activeStudentId, activeStudent, selectStudent } = usePortalAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    function onClick(event) {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    }
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!activeStudent) return null;

  const firstName = activeStudent.full_name?.split(" ")[0] ?? "";
  const many = students.length > 1;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        disabled={!many}
        onClick={() => setOpen((value) => !value)}
        aria-haspopup={many ? "listbox" : undefined}
        aria-expanded={many ? open : undefined}
        className="flex h-12 min-w-0 items-center gap-2.5 rounded-2xl bg-surface pl-2 pr-3.5 shadow-card disabled:cursor-default"
      >
        <Avatar src={activeStudent.photo_url} size="sm" />
        <span className="truncate font-display text-[16px] font-semibold text-ink">{firstName}</span>
        {many && (
          <ChevronDown
            size={16}
            strokeWidth={2.4}
            className={cn("flex-none text-ink-faint transition-transform", open && "rotate-180")}
          />
        )}
      </button>

      {open && many && (
        <ul
          role="listbox"
          className="absolute left-1/2 top-[calc(100%+8px)] z-50 w-[240px] -translate-x-1/2 overflow-hidden rounded-card bg-surface p-2 shadow-float"
        >
          {students.map((student) => {
            const active = String(student.id) === activeStudentId;
            return (
              <li key={student.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    selectStudent(String(student.id));
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-btn px-2.5 py-2 text-left transition-colors",
                    active ? "bg-brand-soft" : "hover:bg-surface-sunken",
                  )}
                >
                  <Avatar src={student.photo_url} size="sm" />
                  <span className={cn("flex-1 truncate text-[14px] font-semibold", active ? "text-brand" : "text-ink")}>
                    {student.full_name}
                  </span>
                  {active && <Check size={16} strokeWidth={2.6} className="flex-none text-brand" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
