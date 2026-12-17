import Button from "./Button";
import { cn } from "../../utils/cn";

// A new student has nothing yet, so every block needs its own empty line. The
// wording never blames the reader (DIZAYN.md §10).
//
// `title`/`description`/`actionLabel` are the older shape, still used by the
// screens that have not been redesigned yet; they go away with the last one.
export default function EmptyState({
  icon: Icon,
  text,
  title,
  description,
  action,
  actionLabel,
  onAction,
  className,
}) {
  const heading = text || title;

  return (
    <div className={cn("flex flex-col items-center gap-2.5 py-6 text-center", className)}>
      {Icon && (
        <span className="grid h-11 w-11 place-items-center rounded-btn bg-surface-sunken text-ink-faint">
          <Icon size={20} />
        </span>
      )}
      {heading && (
        <p className="max-w-[26ch] text-[14px] font-medium leading-snug text-ink-soft">{heading}</p>
      )}
      {description && (
        <p className="max-w-[32ch] text-[13px] leading-snug text-ink-faint">{description}</p>
      )}
      {action}
      {actionLabel && onAction && (
        <Button variant="secondary" className="mt-1" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
