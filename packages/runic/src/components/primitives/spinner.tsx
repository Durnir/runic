import type { ComponentProps } from "react";
import { cn } from "../../classes.js";

/**
 * A single stroke drawn around a faint ring. The stroke lengthens and retracts
 * as it turns, the way the check is etched, and stands still under reduced
 * motion.
 */
export function Spinner({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      className={cn("runic-spinner size-4 shrink-0", className)}
      {...props}
    >
      <circle cx="8" cy="8" r="6" opacity={0.2} />
      <circle className="runic-spinner-arc" cx="8" cy="8" r="6" pathLength={1} />
    </svg>
  );
}
