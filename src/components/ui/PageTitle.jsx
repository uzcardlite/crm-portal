// The name of the screen. `subtitle` is kept for the screens where the title
// alone would not say whose or which list this is.
export default function PageTitle({ title, subtitle }) {
  return (
    <div className="px-4 pt-5">
      <h1 className="font-display text-[28px] font-semibold leading-tight text-ink">{title}</h1>
      {subtitle && <p className="mt-0.5 text-[13px] text-ink-faint">{subtitle}</p>}
    </div>
  );
}
