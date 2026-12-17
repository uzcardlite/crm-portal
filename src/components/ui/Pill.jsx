import { cn } from "../../utils/cn";

// State badge: the state's own colour on its pastel. `navy` is the small dark
// plate that sits under a big number on a pastel card.
const TONES = {
  teal: "bg-tint-mint text-teal",
  rose: "bg-tint-rose text-rose",
  amber: "bg-tint-butter text-amber",
  sky: "bg-brand-soft text-sky",
  neutral: "bg-surface-sunken text-ink-faint",
  navy: "bg-plate text-white",
};

export default function Pill({ tone = "neutral", className, children }) {
  return (
    <span
      className={cn(
        "inline-flex flex-none items-center gap-1.5 whitespace-nowrap rounded-[10px] px-2.5 py-1 text-[12px] font-semibold",
        TONES[tone] || TONES.neutral,
        className,
      )}
    >
      {children}
    </span>
  );
}
