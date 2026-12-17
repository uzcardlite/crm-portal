import { cn } from "../../utils/cn";

// A list line: coloured icon tile, one or two short texts, a value on the right.
export default function Row({ icon: Icon, tone = "bg-surface-sunken text-ink", title, note, children }) {
  return (
    <div className="flex items-center gap-3 border-t border-line py-2.5 first:border-t-0">
      <span className={cn("grid h-11 w-11 flex-none place-items-center rounded-xl", tone)}>
        <Icon size={19} strokeWidth={2.1} />
      </span>
      <span className="min-w-0 flex-1">
        {note && <span className="block truncate text-[13px] text-ink-faint">{note}</span>}
        <b className="block truncate text-[15px] font-medium text-ink">{title}</b>
      </span>
      {children}
    </div>
  );
}
