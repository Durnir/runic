import type { ReactNode } from "react";
import { CheckMark, TileMark } from "./marks.js";

/** The density of one list. Left out, a list follows `data-rush-density` on the root element. */
export type ListDensity = {
  /**
   * `comfortable` sets rows 40px tall and `compact` sets them 32px tall. Left
   * out, the list follows `data-rush-density` on the page’s root element. Touch
   * keeps 44px rows.
   */
  density?: "comfortable" | "compact";
};

/** The floating panel that holds a list. */
export const list =
  "max-h-(--available-height) rush-menu rush-panel rush-overlay rounded-rush-xl bg-rush-popover p-(--rush-gap) font-rush text-rush-ink shadow-(--rush-shadow) data-starting-style:opacity-0 data-ending-style:opacity-0";

/** A panel as wide as what opened it, which grows to fit its longest row. */
export const growing =
  "w-max max-w-(--available-width) min-w-[max(var(--anchor-width),9rem)] origin-(--transform-origin) overflow-x-hidden overflow-y-auto";

/**
 * One row of an open list: a menu item, or an option in a select or combobox.
 * Its children are a body tile and, if it can be on or opens a submenu, a lead tile.
 */
export const option =
  "rush-option w-full font-medium select-none data-disabled:pointer-events-none data-disabled:opacity-50";

/** The name of a group of rows. */
export const optionLabel = "rush-option-label font-semibold text-rush-secondary";

/** The lead tile of a row that can be on. It fills, and draws a check unless it is given another mark. */
export function OptionLead({ children = <CheckMark etched /> }: { children?: ReactNode }) {
  return (
    <span aria-hidden="true" className="rush-option-lead">
      <TileMark />
      {children}
    </span>
  );
}
