import { cn } from "../../utils/cn";

// The page frame. The tab bar is rendered by the router layout.
export default function PageShell({ children, className }) {
  return <div className={cn("relative min-h-full", className)}>{children}</div>;
}
