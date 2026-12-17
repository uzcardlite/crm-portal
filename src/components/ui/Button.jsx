import { cn } from "../../utils/cn";

const VARIANT_STYLES = {
  primary: "bg-brand text-white active:bg-brand-deep",
  secondary: "bg-surface-sunken text-ink active:bg-line",
  ghost: "bg-transparent text-ink-soft active:bg-surface-sunken",
  danger: "bg-rose text-white active:opacity-90",
};

const SIZE_STYLES = {
  sm: "h-10 px-4 text-[14px]",
  md: "h-11 px-4 text-[14px]",
  lg: "h-12 px-5 text-[15px]",
};

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-btn font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
