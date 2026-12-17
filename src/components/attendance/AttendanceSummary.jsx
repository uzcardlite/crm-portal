import Card from "../ui/Card";
import Ring from "../ui/Ring";
import Skeleton from "../ui/Skeleton";
import { cn } from "../../utils/cn";

// Beside the ring, the three counts that add up to it.
function Count({ tint, label, value }) {
  return (
    <div className={cn("flex h-10 items-center justify-between rounded-xl px-3.5", tint)}>
      <span className="text-[14px] font-medium">{label}</span>
      <b className="font-display text-[18px] font-semibold">{value}</b>
    </div>
  );
}

export default function AttendanceSummary({ summary, loading }) {
  if (loading) return <Skeleton className="h-[168px] rounded-card" />;

  return (
    <Card className="flex items-center gap-4">
      <Ring
        percent={summary.percent ?? 0}
        value={summary.percent ?? "—"}
        unit={summary.percent === null ? null : "%"}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Count tint="bg-tint-mint text-teal" label="Keldi" value={summary.present} />
        <Count tint="bg-tint-butter text-amber" label="Kechikdi" value={summary.late} />
        <Count tint="bg-tint-rose text-rose" label="Kelmadi" value={summary.absent} />
      </div>
    </Card>
  );
}
