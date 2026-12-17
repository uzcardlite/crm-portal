import { cn } from "../../utils/cn";

// A new student has nothing yet, so every block needs its own empty line. The
// wording never blames the reader (see DIZAYN.md).
export default function EmptyState({ icon: Icon, text, action, className }) {
  return (
    <div className={cn("flex flex-col items-center gap-3 py-6 text-center", className)}>
      {Icon && (
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-sunken text-ink-faint">
          <Icon size={22} />
        </span>
      )}
      <p className="max-w-[26ch] text-[15px] font-medium leading-snug text-ink-soft">{text}</p>
      {action}
    </div>
  );
}
