import { Moon } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { cn } from "../../utils/cn";

// A menu row with a switch: "Tungi rejim".
export default function ThemeToggle() {
  const { isDark, toggle } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggle}
      className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left"
    >
      <span className="grid h-10 w-10 flex-none place-items-center rounded-btn bg-surface-sunken text-ink">
        <Moon size={19} strokeWidth={2.1} />
      </span>
      <b className="min-w-0 flex-1 text-[15px] font-semibold text-ink">Tungi rejim</b>
      <span
        className={cn(
          "relative h-7 w-12 flex-none rounded-full transition-colors",
          isDark ? "bg-brand" : "bg-line",
        )}
      >
        <i
          className={cn(
            "absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-transform",
            isDark && "translate-x-5",
          )}
        />
      </span>
    </button>
  );
}
