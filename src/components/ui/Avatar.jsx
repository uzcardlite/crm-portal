import { cn } from "../../utils/cn";

// A photo on a pastel disc. Falls back to a neutral silhouette rather than
// initials — a child's face is the point, and a letter where a face should be
// reads as an error.
const SIZES = { xl: 84, lg: 58, md: 46, sm: 34, xs: 26 };

export default function Avatar({
  src,
  photoUrl,
  alt = "",
  name,
  size = "md",
  // A white ring, for avatars that sit on a dark or coloured card.
  ring = false,
  className,
}) {
  // `photoUrl`/`name` are the older prop names, still used by the screens that
  // have not been redesigned yet; they go away with the last one.
  const photo = src || photoUrl;
  const label = alt || name || "";
  const px = SIZES[size] || SIZES.md;

  return (
    <span
      className={cn(
        "inline-grid flex-none place-items-end overflow-hidden rounded-full bg-tint-sky",
        ring && "ring-[3px] ring-white",
        className,
      )}
      style={{ width: px, height: px }}
    >
      {photo ? (
        <img src={photo} alt={label} className="h-full w-full object-cover" />
      ) : (
        <svg width="100%" height="76%" viewBox="0 0 100 76" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="text-brand-light">
          <circle cx="50" cy="18" r="17" fill="currentColor" />
          <path d="M14 78c1-24 15-38 36-38s35 14 36 38" fill="currentColor" />
        </svg>
      )}
    </span>
  );
}
