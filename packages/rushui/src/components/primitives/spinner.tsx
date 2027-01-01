import type { ComponentProps } from "react";
import { cn } from "../../classes.js";

/**
 * Four square blocks, two by two. Three are faint, and the solid one slides
 * clockwise from place to place, resting briefly at each. Under reduced motion
 * it stays still.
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
      fill="currentColor"
      className={cn("size-4 shrink-0 forced-colors:text-inherit", className)}
      {...props}
    >
      {/* The solid block covers one of these wherever it rests. */}
      <path opacity={0.25} d="M0 0h7v7H0zM9 0h7v7H9zM9 9h7v7H9zM0 9h7v7H0z" />
      <rect className="rush-spinner-block" width="7" height="7" />
    </svg>
  );
}
