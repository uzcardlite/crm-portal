import { Flame } from "lucide-react";
import Pill from "../ui/Pill";

// A run worth naming, and the best one so far to reach for. Hidden below two
// in a row — "1 dars ketma-ket" is not an achievement.
export default function StreakCard({ current, best }) {
  if (!current || current < 2) return null;

  return (
    <section className="flex items-center gap-3 rounded-card bg-tint-butter px-4 py-3.5">
      <Flame size={26} className="flex-none fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
      <b className="flex-1 font-display text-[18px] font-semibold text-ink">{current} dars ketma-ket</b>
      {best > current && <Pill tone="navy">Rekord {best}</Pill>}
    </section>
  );
}
