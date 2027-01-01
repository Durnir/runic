import {
  Children,
  type ComponentProps,
  type CSSProperties,
  isValidElement,
  type ReactNode,
  useId,
} from "react";
import { cn } from "../../classes.js";
import { CheckMark } from "./marks.js";

export type SlotGridDensity = "default" | "compact";

/**
 * The narrowest a group column may get, and the gap between columns, in rem.
 * The stylesheet's container queries are written from these numbers.
 */
export const slotGridMetrics = {
  default: { column: 10, gap: 0.5 },
  compact: { column: 8.5, gap: 0.375 },
} as const satisfies Record<SlotGridDensity, { column: number; gap: number }>;

/** The most columns the stylesheet lays out. */
export const SLOT_GRID_MAX_COLUMNS = 12;

/**
 * The column counts a grid of `groups` may use as it narrows. Whole groups
 * wrap, and only counts that divide the groups evenly are used, so every row
 * is full: 8 groups use 8, 4, 2 or 1 columns, and 6 groups 6, 3, 2 or 1.
 */
export function slotGridColumns(groups: number, maxColumns = SLOT_GRID_MAX_COLUMNS) {
  const limit = Math.min(Math.floor(groups), Math.floor(maxColumns), SLOT_GRID_MAX_COLUMNS);
  const counts: number[] = [];
  for (let columns = 1; columns <= limit; columns++) {
    if (groups % columns === 0) counts.push(columns);
  }
  return counts.length ? counts : [1];
}

/** The container width, in rem, from which `columns` group columns fit. */
export function slotGridBreakpoint(columns: number, density: SlotGridDensity = "default") {
  const { column, gap } = slotGridMetrics[density];
  return columns * column + (columns - 1) * gap;
}

type SlotGridProps = ComponentProps<"div"> & {
  /** Slot height and spacing. Use `compact` for eight columns in a page-width column. */
  density?: SlotGridDensity;
  /** The number of groups. Counted from the children when omitted. */
  groups?: number;
  /** The most group columns to show side by side. */
  maxColumns?: number;
};

/**
 * Lays out `SlotGroup` columns. The grid queries its own width, so it wraps
 * whole groups to fit any column it is placed in, keeping every row full.
 */
export function SlotGrid({
  className,
  density = "default",
  groups,
  maxColumns,
  children,
  ...props
}: SlotGridProps) {
  const count = groups ?? Children.toArray(children).filter(isValidElement).length;
  return (
    <div
      data-slot="slot-grid"
      data-density={density}
      className={cn("rush-slot-grid min-w-0 font-rush text-rush-ink", className)}
      {...props}
    >
      <div
        data-slot="slot-grid-groups"
        data-columns={slotGridColumns(count, maxColumns).join(" ")}
        className="rush-slot-groups"
      >
        {children}
      </div>
    </div>
  );
}

type SlotGroupProps = Omit<ComponentProps<"div">, "children"> & {
  /** The group's name, set over the column. */
  label: ReactNode;
  /** A count such as "5/5", shown opposite the label. */
  count?: ReactNode;
  /** The group’s slots, filled or empty. */
  children?: ReactNode;
};

/** One column of slots, with a label and an optional count. */
export function SlotGroup({ className, label, count, children, ...props }: SlotGroupProps) {
  const id = useId();
  return (
    <div data-slot="slot-group" className={cn("min-w-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2 pb-1.5 text-[0.8125rem] font-semibold">
        <span id={id} className="min-w-0 truncate">
          {label}
        </span>
        {count != null && (
          <span
            data-slot="slot-group-count"
            className="flex-none font-rush-mono text-xs font-medium text-rush-secondary tabular-nums"
          >
            {count}
          </span>
        )}
      </div>
      <ol aria-labelledby={id} className="flex flex-col gap-(--rush-gap)">
        {children}
      </ol>
    </div>
  );
}

type SlotProps = Omit<ComponentProps<"li">, "title"> & {
  /** Fills the lead tile, such as with a team or class colour. Always paired with the title. */
  accent?: string;
  /**
   * An image or icon in the lead tile. An icon takes a colour that reads on
   * `accent`, so leave its own colour unset.
   */
  media?: ReactNode;
  /** The slot's name. Long titles truncate; the full text stays in the page and in the tooltip. */
  title: ReactNode;
  /** A second line, such as a role or a detail. */
  subtitle?: ReactNode;
  /** Classes for the title, such as a text colour. Merged with the slot's own. */
  titleClassName?: string;
  /** Classes for the subtitle. Merged with the slot's own. */
  subtitleClassName?: string;
  /**
   * A small icon before the subtitle, or after the title when there is no
   * subtitle. Give it an accessible name when it carries meaning.
   */
  glyph?: ReactNode;
  /** The native tooltip. Defaults to the title and subtitle when they are text. */
  tooltip?: string;
  /**
   * Makes the whole slot the label of a real checkbox, so it submits with a
   * plain form, and adds a tile that fills and draws a check when it is chosen.
   * Pass `name` and `value`.
   */
  selectable?: boolean;
  /** The checkbox’s form name, for a selectable slot. */
  name?: string;
  /** The value the checkbox submits. */
  value?: string;
  /** Whether a selectable slot is checked. Pair it with `onCheckedChange`. */
  checked?: boolean;
  /** Whether a selectable slot starts checked, when you don’t control it. */
  defaultChecked?: boolean;
  /** Turns off a selectable slot’s checkbox. */
  disabled?: boolean;
  /** Fires when a selectable slot's checkbox changes. */
  onCheckedChange?: (checked: boolean) => void;
  /** Extra props for the checkbox, such as `form` or `required`. */
  inputProps?: Omit<ComponentProps<"input">, "type">;
};

/** A filled slot: a lead tile for its colour and media, and a body tile for its title, subtitle and glyph. */
export function Slot({
  className,
  accent,
  media,
  title,
  subtitle,
  titleClassName,
  subtitleClassName,
  glyph,
  tooltip,
  selectable = false,
  name,
  value,
  checked,
  defaultChecked,
  disabled,
  onCheckedChange,
  inputProps,
  style,
  ...props
}: SlotProps) {
  const hint =
    tooltip ??
    (typeof title === "string"
      ? [title, typeof subtitle === "string" ? subtitle : null].filter(Boolean).join(", ")
      : undefined);
  const accentStyle = accent ? ({ "--rush-slot-accent": accent } as CSSProperties) : undefined;
  const body = (
    <>
      {(accent || media != null) && (
        <span
          data-slot="slot-media"
          data-empty={media == null ? "" : undefined}
          className="rush-slot-media"
        >
          {media}
        </span>
      )}
      <span data-slot="slot-body" className="rush-slot-body">
        <span
          data-slot="slot-title"
          className={cn("rush-slot-title truncate font-semibold", titleClassName)}
        >
          {title}
          {/* An unseen comma inside the title, and a space after it, keep the
              title and subtitle apart in the accessible name and textContent:
              "Bram Holt, Protection Warrior". A visually hidden span would be
              read as its own block, as "Bram Holt , Protection Warrior". */}
          {subtitle != null && <span className="rush-slot-separator">,</span>}
        </span>
        {subtitle != null && (
          <>
            {/* The grid leaves this space out of the layout. */}{" "}
            <span
              data-slot="slot-subtitle"
              className={cn(
                "rush-slot-subtitle truncate text-xs text-rush-secondary",
                subtitleClassName,
              )}
            >
              {subtitle}
            </span>
          </>
        )}
        {glyph != null && (
          <span data-slot="slot-glyph" className="rush-slot-glyph text-rush-secondary">
            {glyph}
          </span>
        )}
      </span>
    </>
  );
  if (!selectable) {
    return (
      <li
        data-slot="slot"
        data-accent={accent ? "" : undefined}
        title={hint}
        className={cn("rush-slot", className)}
        style={{ ...accentStyle, ...style }}
        {...props}
      >
        {body}
      </li>
    );
  }
  return (
    <li data-slot="slot-item" className={cn("min-w-0", className)} style={style} {...props}>
      <label
        data-slot="slot"
        data-selectable=""
        data-accent={accent ? "" : undefined}
        title={hint}
        className="rush-slot"
        style={accentStyle}
      >
        <input
          type="checkbox"
          name={name}
          value={value}
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={disabled}
          {...inputProps}
          // Server components cannot attach handlers, so one is only added
          // when a client consumer asks for it.
          onChange={
            onCheckedChange
              ? (event) => {
                  inputProps?.onChange?.(event);
                  onCheckedChange(event.currentTarget.checked);
                }
              : inputProps?.onChange
          }
          className={cn("rush-slot-input sr-only", inputProps?.className)}
        />
        {body}
        <span aria-hidden="true" data-slot="slot-check" className="rush-slot-check">
          <CheckMark etched strokeWidth={2.25} />
        </span>
      </label>
    </li>
  );
}

/** An empty slot: a lighter tile with no lead. */
export function OpenSlot({ className, children = "Open", ...props }: ComponentProps<"li">) {
  return (
    <li
      data-slot="open-slot"
      className={cn(
        "rush-open-slot flex min-w-0 items-center text-xs text-rush-secondary",
        className,
      )}
      {...props}
    >
      {children}
    </li>
  );
}
