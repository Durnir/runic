import type { ComponentProps } from "react";

type CheckMarkProps = ComponentProps<"svg"> & {
  /** Draws a straight bar for the mixed state. */
  indeterminate?: boolean;
  /**
   * Adds the `rush-check-path` class so the stylesheet can draw the path in and
   * out. Only use it inside a control that sets the path's checked state, such
   * as a checkbox; elsewhere the hidden-by-default dash would hide the mark.
   */
  drawn?: boolean;
};

/**
 * RushUI's angular check: one path with mitred joins and butt caps, so its
 * ends read as cut rather than rounded. `pathLength` is normalised to 1 for the
 * drawing animation.
 */
export function CheckMark({ indeterminate, drawn, ...props }: CheckMarkProps) {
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
        className={drawn ? "rush-check-path" : undefined}
        pathLength={1}
        d={indeterminate ? "M3.5 8H12.5" : "M2.75 8.25 6.25 11.75 13.25 3.5"}
      />
    </svg>
  );
}

/** The lead fill of a tile that can be on, such as a toggle or the current page. */
export function TileMark() {
  return <span aria-hidden="true" data-slot="tile-mark" className="rush-tile-mark" />;
}

/** A small dot, used as the breadcrumb separator. Always decorative. */
export function DotMark(props: ComponentProps<"svg">) {
  return (
    <svg data-dot="" viewBox="0 0 8 8" aria-hidden="true" fill="currentColor" {...props}>
      <circle cx="4" cy="4" r="3" />
    </svg>
  );
}
