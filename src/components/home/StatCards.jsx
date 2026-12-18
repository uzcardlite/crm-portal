import { Link } from "react-router-dom";
import { Flame } from "lucide-react";
import Pill from "../ui/Pill";
import Skeleton from "../ui/Skeleton";
import booksImage from "../../assets/3d/oquvchilar.webp";
import debtImage from "../../assets/3d/qarz.webp";
import heartImage from "../../assets/3d/farzandim.webp";
import schoolImage from "../../assets/3d/markaz.webp";
import walletImage from "../../assets/3d/tushum.webp";
import { cn } from "../../utils/cn";
import { groupThousands } from "../../utils/format";

// The numbers a parent opens the app for: one pastel card each — a word, a big
// figure, at most one dark plate with the change. A card leads to its screen.
function StatCard({ to, tint, label, value, unit, pill, image }) {
  const Box = to ? Link : "div";
  return (
    <Box
      {...(to ? { to } : {})}
      className={cn(
        "relative flex min-h-[126px] flex-col overflow-hidden rounded-card p-4 last:odd:col-span-2",
        tint,
      )}
    >
      <span className="text-[14px] font-medium text-ink-soft">{label}</span>
      {image && (
        <img src={image} alt="" className="absolute right-2.5 top-2.5 h-[60px] w-[60px] object-contain" />
      )}
      <span className="mt-auto flex items-end justify-between gap-1">
        <b className="whitespace-nowrap font-display text-[28px] font-semibold leading-none text-ink tnum">
          {value}
          {unit && <small className="ml-0.5 text-[15px] font-medium text-ink-soft">{unit}</small>}
        </b>
        {pill && <Pill tone="navy">{pill}</Pill>}
      </span>
    </Box>
  );
}

export default function StatCards({ attendance, mastery, behaviour, payment, loading, hidden = new Set() }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((key) => (
          <Skeleton key={key} className="h-[126px] rounded-card" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {!hidden.has("grades") && <StatCard
        to="/grades"
        tint="bg-tint-lilac"
        label="Baholar"
        value={mastery ? `${mastery.percent}%` : "—"}
        pill={mastery?.delta ? `${mastery.delta > 0 ? "↑" : "↓"} ${Math.abs(mastery.delta)}%` : null}
        image={booksImage}
      />}
      {payment && !hidden.has("payments") && (
        <StatCard
          to="/payments"
          tint={payment.paid ? "bg-tint-mint" : "bg-tint-peach"}
          label={payment.paid ? payment.month : "Qarz"}
          value={payment.paid ? "To'langan" : groupThousands(payment.amount)}
          image={payment.paid ? walletImage : debtImage}
        />
      )}
      {!hidden.has("attendance") && <StatCard
        to="/attendance"
        tint={payment?.paid ? "bg-tint-butter" : "bg-tint-mint"}
        label="Davomat"
        value={attendance.total > 0 ? attendance.present : "—"}
        unit={attendance.total > 0 ? `/ ${attendance.total}` : null}
        pill={
          attendance.streak.count > 1 ? (
            <>
              <Flame size={13} className="fill-current text-[#FDBA4D]" aria-label="Ketma-ket" />
              {attendance.streak.count}
              {attendance.streak.open && "+"}
            </>
          ) : null
        }
        image={schoolImage}
      />}
      <StatCard
        to="/behaviour"
        tint="bg-tint-sky"
        label="Axloq"
        value={(behaviour?.score ?? 0).toFixed(1)}
        unit="/ 5"
        pill={behaviour?.delta ? `${behaviour.delta > 0 ? "↑" : "↓"} ${Math.abs(behaviour.delta).toFixed(1)}` : null}
        image={heartImage}
      />
    </div>
  );
}
