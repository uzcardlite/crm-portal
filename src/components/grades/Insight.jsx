import { cn } from "../../utils/cn";

function Side({ label, subject, tint }) {
  return (
    <div className={cn("min-w-0 rounded-card p-4", tint)}>
      <span className="text-[14px] font-medium text-ink-soft">{label}</span>
      <b className="mt-2.5 block font-display text-[28px] font-semibold leading-none text-ink">
        {subject.percent}%
      </b>
      <span className="mt-2 block truncate text-[14px] font-medium text-ink">{subject.subject}</span>
    </div>
  );
}

// The comparison a parent would otherwise have to make themselves. Only shown
// when there are two subjects that actually differ.
export default function Insight({ insight }) {
  if (!insight || insight.best.percent === insight.worst.percent) return null;

  return (
    <div className="grid grid-cols-2 gap-3">
      <Side label="Kuchli" subject={insight.best} tint="bg-tint-mint" />
      <Side label="Yordam kerak" subject={insight.worst} tint="bg-tint-peach" />
    </div>
  );
}
