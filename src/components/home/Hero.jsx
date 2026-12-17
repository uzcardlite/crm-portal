import Avatar from "../ui/Avatar";
import Skeleton from "../ui/Skeleton";
import Snow from "../ui/Snow";

const SHOWN_REACTIONS = 3;

function Fact({ value, label }) {
  return (
    <span className="flex flex-none flex-col whitespace-nowrap rounded-2xl bg-white/[.09] px-3.5 py-2">
      <b className="font-display text-[22px] font-semibold leading-tight tnum">{value}</b>
      <span className="text-[12px] text-[#93B8F8]">{label}</span>
    </span>
  );
}

// The child, whether they are at the centre right now, and what they have
// earned. Everything measurable sits in the pastel cards underneath.
export default function Hero({ student, stars, rank, inCentre, monthReactions, loading }) {
  if (loading) return <Skeleton className="h-[176px] rounded-[26px]" />;

  const reactions = monthReactions ?? [];
  const more = reactions.length - SHOWN_REACTIONS;

  return (
    <section className="relative overflow-hidden rounded-[26px] bg-navy-grad p-[18px] text-white shadow-float">
      <Snow />
      <div className="relative flex items-center gap-4">
        <Avatar src={student?.photo_url} alt={student?.full_name ?? ""} size="xl" ring />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-[22px] font-semibold leading-tight">
            {student?.full_name}
          </h1>
          {inCentre && (
            <span className="mt-2 inline-flex items-center gap-2 rounded-[10px] bg-tint-mint px-2.5 py-1 text-[12px] font-semibold text-teal">
              <i className="h-2 w-2 animate-pulse rounded-full bg-teal" />
              Markazda
            </span>
          )}
        </div>
      </div>

      <div className="relative mt-4 flex items-center gap-2">
        <Fact value={stars ?? 0} label="yulduz" />
        {rank && <Fact value={`${rank}-o'rin`} label="guruhda" />}

        {reactions.length > 0 && (
          <span className="ml-auto flex flex-none">
            {reactions.slice(0, SHOWN_REACTIONS).map((reaction, index) => (
              <span
                key={reaction.id ?? index}
                title={[reaction.teacher_name, reaction.note].filter(Boolean).join(" · ")}
                className="-ml-1.5 grid h-8 w-8 place-items-center rounded-full border-2 border-[#13296A] bg-[#2A4187] text-[14px]"
              >
                {reaction.emoji}
              </span>
            ))}
            {more > 0 && (
              <span className="-ml-1.5 grid h-8 min-w-8 place-items-center rounded-full border-2 border-[#13296A] bg-brand px-1 text-[12px] font-semibold tnum">
                +{more}
              </span>
            )}
          </span>
        )}
      </div>
    </section>
  );
}
