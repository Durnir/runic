import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "../../classes.js";
import { RuneCheck } from "./marks.js";

export type ChecklistState = "done" | "partial" | "missing";

/** The default words for each state, read before each item and shown in the legend. */
export const checklistStateLabels: Record<ChecklistState, string> = {
  done: "Done",
  partial: "Partial",
  missing: "Missing",
};

const order: ChecklistState[] = ["done", "partial", "missing"];

/** The mark for a state: Runic's angular check, a dashed box or a cross. Decorative. */
export function ChecklistMark({
  state,
  className,
  ...props
}: ComponentProps<"svg"> & {
  /** Which mark to draw: a check for `done`, a dashed box for `partial` or a cross for `missing`. */
  state: ChecklistState;
}) {
  if (state === "done") {
    return (
      <RuneCheck
        data-slot="checklist-mark"
        data-state={state}
        className={cn("runic-checklist-mark", className)}
        {...props}
      />
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="miter"
      strokeLinecap="butt"
      data-slot="checklist-mark"
      data-state={state}
      className={cn("runic-checklist-mark", className)}
      {...props}
    >
      {state === "partial" ? (
        <rect
          x="2.75"
          y="2.75"
          width="10.5"
          height="10.5"
          strokeWidth={1.5}
          strokeDasharray="2 2"
        />
      ) : (
        <path strokeWidth={2} d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
      )}
    </svg>
  );
}

export type ChecklistColumns = 1 | 2 | 3;

type ChecklistProps = ComponentProps<"div"> & {
  /**
   * Shows a legend of the three marks above the groups. Pass labels to
   * describe each state in your own words.
   */
  legend?: boolean | Partial<Record<ChecklistState, ReactNode>>;
  /** A name for the legend list. */
  legendLabel?: string;
  /** Classes for the legend list. Merged with its own. */
  legendClassName?: string;
  /**
   * The most groups to set side by side. The checklist queries its own width,
   * so groups share a row when there is room and stack when there is not.
   * The legend and the footer span every column. Defaults to 1, a single stack.
   */
  columns?: ChecklistColumns;
  /** A note after the groups, such as what is still needed. Spans every column. */
  footer?: ReactNode;
};

/** Groups of tri-state items: done, partial and missing. */
export function Checklist({
  className,
  legend = false,
  legendLabel = "Legend",
  legendClassName,
  columns = 1,
  footer,
  children,
  ...props
}: ChecklistProps) {
  const words = typeof legend === "object" ? legend : {};
  const parts = (
    <>
      {legend && (
        <ul
          aria-label={legendLabel}
          data-slot="checklist-legend"
          className={cn(
            "flex flex-wrap gap-x-3.5 gap-y-1 text-xs text-runic-secondary",
            legendClassName,
          )}
        >
          {order.map((state) => (
            <li key={state} data-state={state} className="inline-flex items-center gap-1.5">
              <ChecklistMark state={state} className="size-3" />
              {words[state] ?? checklistStateLabels[state]}
            </li>
          ))}
        </ul>
      )}
      {children}
      {footer != null && (
        <div data-slot="checklist-footer" className="min-w-0">
          {footer}
        </div>
      )}
    </>
  );
  const cols = Math.min(3, Math.max(1, Math.floor(columns))) as ChecklistColumns;
  if (cols === 1) {
    return (
      <div
        data-slot="checklist"
        className={cn("flex flex-col gap-5 font-runic text-sm text-runic-ink", className)}
        {...props}
      >
        {parts}
      </div>
    );
  }
  // A grid can only follow a container's width from inside it, so the
  // columns sit in an inner grid under the queried root.
  return (
    <div
      data-slot="checklist"
      data-columns={cols}
      className={cn("runic-checklist min-w-0 font-runic text-sm text-runic-ink", className)}
      {...props}
    >
      <div data-slot="checklist-columns" className="runic-checklist-columns">
        {parts}
      </div>
    </div>
  );
}

type ChecklistGroupProps = Omit<ComponentProps<"section">, "title"> & {
  /** The group’s heading, rendered at `level`. */
  title: ReactNode;
  /** A summary such as "6/8", shown opposite the title. */
  summary?: ReactNode;
  /** The heading level of the title. */
  level?: 2 | 3 | 4 | 5 | 6;
};

/** A titled list of checklist items. */
export function ChecklistGroup({
  className,
  title,
  summary,
  level = 3,
  children,
  ...props
}: ChecklistGroupProps) {
  const id = useId();
  const Heading = `h${level}` as const;
  return (
    <section
      data-slot="checklist-group"
      aria-labelledby={id}
      className={cn("min-w-0", className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3 border-b border-runic-border pb-1.5">
        <Heading id={id} className="text-sm font-semibold">
          {title}
        </Heading>
        {summary != null && (
          <span
            data-slot="checklist-summary"
            className="font-runic-mono text-xs font-medium text-runic-secondary tabular-nums"
          >
            {summary}
          </span>
        )}
      </div>
      <ul className="flex flex-col">{children}</ul>
    </section>
  );
}

type ChecklistItemProps = ComponentProps<"li"> & {
  /** Sets the mark, the words read before the item and, for `missing`, the strike-through. */
  state: ChecklistState;
  /** Trailing detail, such as a count or who can cover a missing item. */
  detail?: ReactNode;
  /** Screen-reader words for the state. Defaults to Done, Partial or Missing. */
  stateLabel?: string;
};

/** One item. Missing items are crossed out and struck through, never shown by colour alone. */
export function ChecklistItem({
  className,
  state,
  detail,
  stateLabel,
  children,
  ...props
}: ChecklistItemProps) {
  return (
    <li
      data-slot="checklist-item"
      data-state={state}
      className={cn(
        "runic-checklist-item grid min-h-[30px] grid-cols-[16px_minmax(0,1fr)_auto] items-center gap-2.5 border-b border-dashed border-runic-border py-[3px]",
        className,
      )}
      {...props}
    >
      <ChecklistMark state={state} />
      <span data-slot="checklist-label" className="min-w-0">
        <span className="sr-only">{stateLabel ?? checklistStateLabels[state]}: </span>
        {children}
      </span>
      {detail != null && (
        <span data-slot="checklist-detail" className="text-end text-xs text-runic-secondary">
          {detail}
        </span>
      )}
    </li>
  );
}
