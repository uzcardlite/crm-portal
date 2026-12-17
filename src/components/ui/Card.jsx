import { cn } from "../../utils/cn";

// The white surface every block sits on: soft shadow, no border.
//
// `padding` is the older prop, still passed by the screens that have not been
// redesigned yet; it goes away with the last one.
export default function Card({ padding, className, children, ...props }) {
  return (
    <div
      className={cn("rounded-card bg-surface shadow-card", padding || "p-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}
