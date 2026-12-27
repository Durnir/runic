import type { ComponentProps } from "react";

type RuneCheckProps = ComponentProps<"svg"> & {
  /** Draws a straight bar for the mixed state. */
  indeterminate?: boolean;
  /**
   * Adds the `runic-stroke` hook so the stylesheet can etch the stroke in and
   * out. Only use it inside a control that sets the stroke's checked state
   * (the checkbox); elsewhere the hidden-by-default dash would hide the mark.
   */
  etched?: boolean;
};

/**
 * Runic's angular check: one stroke with mitred joins and butt caps, so its
 * ends read as cut rather than rounded. `pathLength` is normalised to 1 for the
 * etch animation.
 */
export function RuneCheck({ indeterminate, etched, ...props }: RuneCheckProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="miter"
      strokeLinecap="butt"
      {...props}
    >
      <path
        className={etched ? "runic-stroke" : undefined}
        pathLength={1}
        d={indeterminate ? "M3.5 8H12.5" : "M2.75 8.25 6.25 11.75 13.25 3.5"}
      />
    </svg>
  );
}

/** A small dot, used as the breadcrumb separator. Always decorative. */
export function RuneDot(props: ComponentProps<"svg">) {
  return (
    <svg data-rune="" viewBox="0 0 8 8" aria-hidden="true" fill="currentColor" {...props}>
      <circle cx="4" cy="4" r="3" />
    </svg>
  );
}
