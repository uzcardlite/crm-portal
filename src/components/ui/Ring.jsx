import { cn } from "../../utils/cn";

// A round gauge. The value drives the arc, so a ring can never disagree with
// the number printed inside it.
const HUES = {
  brand: "text-brand",
  teal: "text-teal",
  amber: "text-amber",
  rose: "text-rose",
};

export default function Ring({
  percent,
  hue = "brand",
  size = 112,
  stroke = 11,
  value,
  unit,
  className,
}) {
  const radius = (size - stroke) / 2;
  const around = 2 * Math.PI * radius;
  // Clamped so a stray 120% never wraps the arc back past the start.
  const sweep = Math.max(0, Math.min(100, Number(percent) || 0));

  return (
    <div
      className={cn("relative grid flex-none place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden="true">
        <g fill="none" strokeWidth={stroke} stroke="currentColor">
          <circle cx={size / 2} cy={size / 2} r={radius} className="text-brand-soft" />
          {sweep > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeLinecap="round"
              strokeDasharray={`${(sweep / 100) * around} ${around}`}
              className={HUES[hue] || HUES.brand}
            />
          )}
        </g>
      </svg>
      <b className="font-display text-[27px] font-semibold leading-none text-ink tnum">
        {value}
        {unit && <small className="text-[15px]">{unit}</small>}
      </b>
    </div>
  );
}
