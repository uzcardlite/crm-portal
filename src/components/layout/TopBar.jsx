import { Link } from "react-router-dom";
import { Bell, Menu } from "lucide-react";
import ChildSwitcher from "./ChildSwitcher";

const BUTTON =
  "relative grid h-12 w-12 flex-none place-items-center rounded-2xl bg-surface text-ink shadow-card transition-colors active:bg-surface-sunken";

// Menu · child switcher · bell. Present on every screen so the child being
// looked at is never ambiguous.
export default function TopBar({ onMenu, unreadCount = 0 }) {
  return (
    <div className="flex items-center justify-between gap-2 px-4 pt-3">
      <button type="button" onClick={onMenu} aria-label="Menyu" className={BUTTON}>
        <Menu size={21} strokeWidth={2} />
      </button>

      <ChildSwitcher />

      <Link
        to="/notifications"
        aria-label={
          unreadCount > 0
            ? `Bildirishnomalar, ${unreadCount} ta o'qilmagan`
            : "Bildirishnomalar"
        }
        className={BUTTON}
      >
        <Bell size={21} strokeWidth={2} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 grid h-[21px] min-w-[21px] place-items-center rounded-full border-2 border-bg bg-brand px-1 text-[11px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </Link>
    </div>
  );
}
