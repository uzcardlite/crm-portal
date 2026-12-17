import Card from "../ui/Card";
import SectionHeader from "../ui/SectionHeader";
import { cn } from "../../utils/cn";

// Six months as one line. A single month's 87% says nothing on its own — the
// direction is the whole point, so only the last point is named.
const W = 326;
const H = 132;
const PAD_X = 22;
const TOP = 46;
const BOTTOM = 112;

export default function TrendChart({ points = [] }) {
  const scored = points.filter((point) => point.value !== null);
  // One month is a dot, not a direction.
  if (scored.length < 2) return null;

  // The scale spans the data, not 0–100: a run of 88–94 would otherwise draw as
  // a flat line and hide exactly the movement this chart exists to show.
  const values = scored.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(6, max - min);
  const lo = Math.max(0, min - span * 0.25);
  const hi = Math.min(100, max + span * 0.25);

  const step = points.length > 1 ? (W - PAD_X * 2) / (points.length - 1) : 0;
  const coords = points.map((point, index) => ({
    ...point,
    x: PAD_X + index * step,
    y: point.value === null ? null : BOTTOM - ((point.value - lo) / (hi - lo)) * (BOTTOM - TOP),
  }));

  const drawn = coords.filter((point) => point.y !== null);
  const line = drawn.map((point) => `${point.x} ${point.y}`).join(" L ");
  const area = `M ${line} L ${drawn[drawn.length - 1].x} ${H} L ${drawn[0].x} ${H} Z`;
  const last = drawn[drawn.length - 1];

  return (
    <Card>
      <SectionHeader title="O'sish" />

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-1 block w-full text-brand"
        role="img"
        aria-label={`Oxirgi olti oy: ${drawn.map((point) => `${point.label} ${point.value}%`).join(", ")}`}
      >
        <defs>
          <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity=".26" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={area} fill="url(#trend-fill)" />
        <path
          d={`M ${line}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={last.x} cy={last.y} r="6" strokeWidth="3" stroke="currentColor" className="fill-surface" />

        <rect x={last.x - 22} y={last.y - 38} width="44" height="25" rx="9" className="fill-plate" />
        <text
          x={last.x}
          y={last.y - 21}
          textAnchor="middle"
          className="fill-white text-[13px] font-semibold"
        >
          {last.value}%
        </text>
      </svg>

      <div className="mt-1 flex justify-between">
        {points.map((point, index) => (
          <span
            key={point.key}
            className={cn(
              "w-11 text-center text-[12px]",
              index === points.length - 1 ? "font-bold text-ink" : "font-medium text-ink-faint",
            )}
          >
            {point.label}
          </span>
        ))}
      </div>
    </Card>
  );
}
