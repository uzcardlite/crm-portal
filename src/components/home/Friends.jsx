import { Users } from "lucide-react";
import Avatar from "../ui/Avatar";
import Card from "../ui/Card";
import EmptyState from "../ui/EmptyState";
import SectionHeader from "../ui/SectionHeader";

// Friends are assigned by the teacher, never by the parent — so this list is
// read-only.
export default function Friends({ friends = [], onOpen }) {
  return (
    <Card>
      <SectionHeader title="Do'stlari" />

      {friends.length === 0 ? (
        <EmptyState icon={Users} text="Hali do'st yo'q" />
      ) : (
        <div className="mt-3 flex gap-2">
          {friends.slice(0, 4).map((friend) => (
            <button
              key={friend.id}
              type="button"
              onClick={() => onOpen?.(friend)}
              className="flex min-w-0 flex-1 flex-col items-center gap-2"
            >
              <span className="relative">
                <Avatar src={friend.photo_url} alt={friend.full_name} size="lg" />
                {friend.in_centre && (
                  <span
                    aria-label="Hozir markazda"
                    className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-surface bg-teal"
                  />
                )}
              </span>
              <span className="w-full truncate text-center text-[14px] font-medium text-ink">
                {friend.full_name?.split(" ")[0]}
              </span>
            </button>
          ))}
        </div>
      )}
    </Card>
  );
}
