import Card from "../ui/Card";
import Ring from "../ui/Ring";
import Skeleton from "../ui/Skeleton";
import { cn } from "../../utils/cn";

// One ring and the facts a parent would ask for next: the familiar five-point
// average, how many marks it was built from — an 87% off three marks is not
// the same claim as an 87% off twenty-four — and which way it moved.
function Fact({ label, value, tint }) {
  return (
    <div className={cn("flex h-10 items-center justify-between rounded-xl px-3.5", tint)}>
      <span className="text-[14px] font-medium text-ink-soft">{label}</span>
      <b className="font-display text-[18px] font-semibold text-ink">{value}</b>
    </div>
  );
}

export default function MasteryCard({ percent, average5, total, delta, loading }) {
  if (loading) return <Skeleton className="h-[168px] rounded-card" />;

  const moved = typeof delta === "number" && delta !== 0;

  return (
    <Card className="flex items-center gap-4">
      <Ring percent={percent ?? 0} value={percent ?? "—"} unit={percent === null ? null : "%"} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Fact label="O'rtacha" value={average5 ?? "—"} tint="bg-tint-lilac" />
        <Fact label="Baholar" value={total} tint="bg-tint-sky" />
        {moved && (
          <Fact
            label="O'zgarish"
            value={`${delta > 0 ? "+" : "−"}${Math.abs(delta)}%`}
            tint={delta > 0 ? "bg-tint-mint" : "bg-tint-rose"}
          />
        )}
      </div>
    </Card>
  );
}
