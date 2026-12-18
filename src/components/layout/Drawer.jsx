import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  ChevronRight,
  CreditCard,
  DoorOpen,
  Headset,
  LogOut,
  Megaphone,
  Pencil,
  Smile,
  Star,
} from "lucide-react";
import Avatar from "../ui/Avatar";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";
import { APP_VERSION } from "../../constants/version";
import { usePortalAuth } from "../../context/PortalAuthContext";
import { cn } from "../../utils/cn";
import { useHiddenSections } from "../../hooks/useHiddenSections";
import { SUPPORT_URL, openSupport } from "../../utils/support";

// Everything the four tabs could not hold — and nothing more. Each entry is
// something a parent actually goes looking for; the rest was folded into the
// screens it belongs to (see DIZAYN.md).
const GROUPS = [
  {
    label: "Farzandim haqida",
    items: [
      { to: "/schedule", icon: CalendarDays, title: "Dars jadvali" },
      { to: "/homework", icon: BookOpen, title: "Uy vazifasi" },
      { to: "/payments", icon: CreditCard, title: "To'lovlar" },
      { to: "/stars", icon: Star, title: "Yulduzchalar" },
      { to: "/behaviour", icon: Smile, title: "Axloq" },
      { to: "/turnstile", icon: DoorOpen, title: "Kirdi-chiqdi" },
    ],
  },
  {
    label: "Ilova",
    items: [
      { to: "/news", icon: Megaphone, title: "Yangiliklar" },
      { to: "/notifications", icon: Bell, title: "Bildirishnomalar" },
      { to: "/about", icon: Building2, title: "Markaz haqida" },
      { href: SUPPORT_URL, external: true, icon: Headset, title: "Texnik yordam" },
    ],
  },
];

export default function Drawer({ open, onClose }) {
  const { students, activeStudentId, activeStudent, phone, selectStudent, logout } = usePortalAuth();
  const { isHidden } = useHiddenSections();
  // Any child's record names the same parent this phone belongs to — the
  // first one with a name wins, so a name set on child #2 still shows even
  // if it's missing on child #1.
  const parentName =
    activeStudent?.parent_name || students.find((student) => student.parent_name)?.parent_name;

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === "Escape") onClose?.();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Menyuni yopish"
        onClick={onClose}
        className="fixed inset-0 z-40 animate-fade-in bg-overlay/50"
      />

      <aside className="fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-[340px] animate-drawer-in flex-col overflow-hidden rounded-r-[28px] bg-surface shadow-drawer">
        {/* the parent themselves, not the child */}
        <div className="flex items-center gap-3 px-4 pb-4 pt-12">
          <Avatar size="lg" />
          <span className="min-w-0 flex-1">
            <b className="block truncate font-display text-[19px] font-semibold text-ink">
              {parentName || "Ota-ona"}
            </b>
            {phone && <span className="mt-0.5 block text-[13px] text-ink-faint tnum">{phone}</span>}
          </span>
          <Link
            to="/profile"
            aria-label="Profilni tahrirlash"
            className="grid h-10 w-10 flex-none place-items-center rounded-btn bg-surface-sunken text-ink-soft"
          >
            <Pencil size={17} strokeWidth={2.2} />
          </Link>
        </div>

        {students.length > 1 && (
          <div className="px-4 pb-4">
            <div className="flex gap-2">
              {students.map((student) => {
                const active = String(student.id) === activeStudentId;
                return (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => selectStudent(String(student.id))}
                    className={cn(
                      "flex flex-1 items-center gap-2 rounded-2xl border-2 px-2.5 py-2 transition-colors",
                      active ? "border-brand bg-brand-soft" : "border-transparent bg-surface-sunken",
                    )}
                  >
                    <Avatar src={student.photo_url} size="sm" />
                    <span className={cn("truncate text-[14px] font-semibold", active ? "text-brand" : "text-ink")}>
                      {student.full_name?.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto px-3">
          {GROUPS.map((group) => (
            <div key={group.label} className="border-t border-line py-2">
              {group.items.filter((item) => !item.to || !isHidden(item.to)).map(({ to, href, external, icon: Icon, title, soon }) => {
                const row = (
                  <>
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-btn bg-surface-sunken text-ink">
                      <Icon size={19} strokeWidth={2.1} />
                    </span>
                    <b className="min-w-0 flex-1 truncate text-[15px] font-semibold text-ink">{title}</b>
                    {soon ? (
                      <span className="flex-none rounded-full bg-surface-sunken px-2 py-0.5 text-[11px] font-semibold text-ink-faint">
                        tez orada
                      </span>
                    ) : (
                      <ChevronRight size={15} strokeWidth={2.4} className="flex-none text-ink-faint" />
                    )}
                  </>
                );

                // A screen that does not exist yet is shown but not linked —
                // tapping through to a redirect would read as a broken app.
                if (soon) {
                  return (
                    <div key={to || href} className="flex items-center gap-3 rounded-2xl px-2 py-1 opacity-55">
                      {row}
                    </div>
                  );
                }

                // Opens the support bot in Telegram (see utils/support.js).
                if (href && external) {
                  return (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={openSupport}
                      className="flex items-center gap-3 rounded-2xl px-2 py-1 transition-colors hover:bg-surface-sunken"
                    >
                      {row}
                    </a>
                  );
                }

                // The APK is a real file, not an in-app route — a plain
                // download link, not a router Link.
                if (href) {
                  return (
                    <a
                      key={href}
                      href={href}
                      download
                      className="flex items-center gap-3 rounded-2xl px-2 py-1 transition-colors hover:bg-surface-sunken"
                    >
                      {row}
                    </a>
                  );
                }

                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={onClose}
                    className="flex items-center gap-3 rounded-2xl px-2 py-1 transition-colors hover:bg-surface-sunken"
                  >
                    {row}
                  </Link>
                );
              })}
            </div>
          ))}
          <div className="border-t border-line py-2">
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center justify-between border-t border-line px-4 pb-5 pt-3">
          <button
            type="button"
            onClick={logout}
            className="flex h-10 items-center gap-2.5 text-[15px] font-semibold text-rose"
          >
            <LogOut size={17} strokeWidth={2.2} />
            Chiqish
          </button>
          <span className="flex items-center gap-2 text-[13px] text-ink-faint">
            {APP_VERSION}
            <Logo className="h-6 w-auto" />
          </span>
        </div>
      </aside>
    </>
  );
}
