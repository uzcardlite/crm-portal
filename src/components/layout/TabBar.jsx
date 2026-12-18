import { NavLink } from "react-router-dom";
import { CalendarCheck, GraduationCap, Home, MessageCircle } from "lucide-react";
import { cn } from "../../utils/cn";
import { useHiddenSections } from "../../hooks/useHiddenSections";

// Four destinations, floating clear of the content. Everything else lives in
// the drawer — a fifth tab would make none of them findable.
const TABS = [
  { to: "/", label: "Asosiy", icon: Home, end: true },
  { to: "/grades", label: "Baholar", icon: GraduationCap },
  { to: "/attendance", label: "Davomat", icon: CalendarCheck },
  { to: "/chat", label: "Chatlar", icon: MessageCircle, badge: true },
];

export default function TabBar({ unreadChats = 0 }) {
  const { isHidden } = useHiddenSections();
  return (
    <nav className="fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-lg items-center justify-around rounded-[26px] bg-surface px-2 py-2 shadow-tabbar">
      {TABS.filter((tab) => !isHidden(tab.to)).map(({ to, label, icon: Icon, end, badge }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              "relative flex min-w-[68px] flex-col items-center gap-0.5 transition-colors",
              isActive ? "text-brand" : "text-ink-faint",
            )
          }
        >
          {({ isActive }) => (
            <>
              {badge && unreadChats > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-1 z-10 h-2.5 w-2.5 rounded-full border-2 border-surface bg-rose"
                />
              )}
              <span
                className={cn(
                  "grid h-9 w-14 place-items-center rounded-btn transition-colors",
                  isActive && "bg-brand text-white shadow-brand",
                )}
              >
                <Icon size={21} strokeWidth={isActive ? 2.3 : 2.1} />
              </span>
              <span className="text-[12px] font-semibold">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
