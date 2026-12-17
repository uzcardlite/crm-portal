import Avatar from "../ui/Avatar";
import Sheet from "../ui/Sheet";
import { cn } from "../../utils/cn";

// A friend's own record, so a parent can tell what sort of child their own is
// spending time with. Money and phone numbers stay out — those belong to the
// other family, and nothing here needs them.
function Stat({ label, value, unit, tint }) {
  return (
    <div className={cn("rounded-2xl px-4 py-3", tint)}>
      <span className="text-[13px] font-medium text-ink-soft">{label}</span>
      <b className="mt-1 block font-display text-[24px] font-semibold leading-none text-ink tnum">
        {value}
        {unit && <small className="ml-0.5 text-[14px] font-medium text-ink-soft">{unit}</small>}
      </b>
    </div>
  );
}

// No record yet is a dash — "0%" would read as a bad mark.
function percentOf(value) {
  return value === null || value === undefined ? "—" : `${value}%`;
}

export default function FriendSheet({ friend, onClose }) {
  return (
    <Sheet open={Boolean(friend)} onClose={onClose}>
      {friend && (
        <>
          <div className="flex items-center gap-4">
            <Avatar src={friend.photo_url} alt={friend.full_name} size="xl" />
            <span className="min-w-0">
              <h2 className="font-display text-[21px] font-semibold leading-tight text-ink">
                {friend.full_name}
              </h2>
              <p className="mt-1 text-[14px] text-ink-faint">
                {friend.group_name}
                {friend.rank ? ` · ${friend.rank}-o'rin` : ""}
              </p>
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Stat label="Baholar" value={percentOf(friend.mastery)} tint="bg-tint-lilac" />
            <Stat label="Axloq" value={friend.behaviour?.toFixed(1) ?? "—"} unit={friend.behaviour == null ? null : "/ 5"} tint="bg-tint-sky" />
            <Stat label="Davomat" value={percentOf(friend.attendance)} tint="bg-tint-mint" />
            <Stat label="Yulduz" value={friend.stars ?? 0} tint="bg-tint-butter" />
          </div>

          {friend.reactions?.length > 0 && (
            <div className="mt-3 flex items-center gap-1.5">
              {friend.reactions.slice(0, 5).map((emoji, index) => (
                <span
                  key={`${emoji}-${index}`}
                  className="grid h-9 w-9 place-items-center rounded-full bg-surface-sunken text-[16px]"
                >
                  {emoji}
                </span>
              ))}
              <span className="ml-auto text-[14px] font-semibold text-ink-soft tnum">
                {friend.reaction_count}
              </span>
            </div>
          )}

          {friend.note && (
            <p className="mt-3 rounded-2xl rounded-tl-md bg-brand-soft px-4 py-3 text-[15px] leading-relaxed text-ink">
              {friend.note.text}
              <span className="mt-1 block text-[13px] text-ink-faint">{friend.note.by}</span>
            </p>
          )}
        </>
      )}
    </Sheet>
  );
}
