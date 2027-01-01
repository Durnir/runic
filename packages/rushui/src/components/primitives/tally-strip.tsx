import { Children, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { cn } from "../../classes.js";

/** `className` styles the strip's outer box; other props go to its list. */
type TallyStripProps = ComponentProps<"ul"> & {
  /** The narrowest a cell may get before the strip wraps, as a CSS length. */
  minCellWidth?: string;
  /** Shown in place of the cells when there are none. */
  empty?: ReactNode;
};

/**
 * N equal cells in one row. When the strip is too narrow for every cell to
 * keep `minCellWidth`, the cells wrap onto more rows.
 */
export function TallyStrip({
  className,
  minCellWidth = "6.5rem",
  empty = "Nothing to show yet.",
  style,
  children,
  ...props
}: TallyStripProps) {
  const count = Children.toArray(children).length;
  if (!count) {
    return (
      <p
        data-slot="tally-strip-empty"
        className={cn("rush-tally-none font-rush text-sm text-rush-secondary", className)}
      >
        {empty}
      </p>
    );
  }
  return (
    <div data-slot="tally-strip" className={cn("rush-tally-strip min-w-0", className)}>
      <ul
        className="rush-tally-cells font-rush text-rush-ink"
        style={
          {
            "--rush-tally-count": count,
            "--rush-tally-min": minCellWidth,
            ...style,
          } as CSSProperties
        }
        {...props}
      >
        {children}
      </ul>
    </div>
  );
}

export type TallyCount = {
  value: ReactNode;
  /** The words after the value, such as "on the roster". */
  label: ReactNode;
};

type TallyCellProps = Omit<ComponentProps<"li">, "title"> & {
  /** Fills the cap, the tile over the title. Always paired with the title. */
  accent?: string;
  /**
   * An image or icon in the cap. An icon takes a colour that reads on `accent`,
   * so leave its own colour unset.
   */
  media?: ReactNode;
  /** The cell’s name. Long names truncate. */
  title: ReactNode;
  /** Stacked counts. Counts of zero are left out. */
  counts?: readonly TallyCount[];
  /** Draws the empty state: lighter tiles with no colour. Defaults to no counts above zero. */
  empty?: boolean;
  /** Shown in place of the counts while the cell is empty, such as "Nobody signed up". */
  emptyLabel?: ReactNode;
};

const isZero = (value: ReactNode) => value === 0 || value === "0";

/** A cell: a coloured cap with media, over a tile with a title and stacked counts. */
export function TallyCell({
  className,
  accent,
  media,
  title,
  counts = [],
  empty,
  emptyLabel,
  style,
  children,
  ...props
}: TallyCellProps) {
  const shown = counts.filter((count) => !isZero(count.value));
  const none = empty ?? shown.length === 0;
  return (
    <li
      data-slot="tally-cell"
      data-empty={none ? "" : undefined}
      data-accent={accent ? "" : undefined}
      className={cn("rush-tally-cell", className)}
      style={{ ...(accent ? { "--rush-tally-accent": accent } : {}), ...style } as CSSProperties}
      {...props}
    >
      {(accent || media != null) && (
        <span
          data-slot="tally-cell-media"
          data-empty={media == null ? "" : undefined}
          className="rush-tally-media"
        >
          {media}
        </span>
      )}
      <div data-slot="tally-cell-body" className="rush-tally-body">
        <span className="truncate font-semibold">{title}</span>
        {shown.length > 0 && (
          <span className="flex flex-col text-xs leading-[1.45] text-rush-secondary">
            {shown.map((count, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: counts keep their order
              <span key={index}>
                <span className="me-1 font-rush-mono font-medium text-rush-ink tabular-nums">
                  {count.value}
                </span>
                {count.label}
              </span>
            ))}
          </span>
        )}
        {none && emptyLabel != null && (
          <span data-slot="tally-cell-empty" className="text-xs leading-[1.45]">
            {emptyLabel}
          </span>
        )}
        {children}
      </div>
    </li>
  );
}
