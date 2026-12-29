import {
  type ComponentProps,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useId,
} from "react";
import {
  addCalendarDays,
  type CalendarDate,
  calendarISO,
  calendarWeekday,
  type DateInput,
  formatCalendarDate,
  sameCalendarDate,
  toCalendarDate,
} from "../../calendar.js";
import { cn } from "../../classes.js";

export type DateStripDay = CalendarDate & {
  /** The ISO date, such as "2026-12-28". Useful as a key or an anchor. */
  iso: string;
  /** The position in the strip, from 0. */
  index: number;
  /** 0 is Sunday. */
  weekday: number;
  isToday: boolean;
};

/**
 * The days a strip shows: `days` calendar days from `start`. Each day is a
 * calendar date, so month and year boundaries and daylight-saving changes
 * never skip or repeat a day. A `Date` is read in `timeZone`.
 */
export function getDateStripDays({
  start,
  days = 14,
  today = new Date(),
  timeZone,
}: {
  start: DateInput;
  days?: number;
  today?: DateInput | null;
  timeZone?: string;
}): DateStripDay[] {
  const first = toCalendarDate(start, timeZone);
  const current = today == null ? null : toCalendarDate(today, timeZone);
  return Array.from({ length: Math.max(0, Math.floor(days)) }, (_, index) => {
    const date = addCalendarDays(first, index);
    return {
      ...date,
      iso: calendarISO(date),
      index,
      weekday: calendarWeekday(date),
      isToday: current != null && sameCalendarDate(date, current),
    };
  });
}

type DateStripProps = Omit<ComponentProps<"div">, "children"> & {
  /** The first day: a `Date`, read in `timeZone`, or an ISO date such as "2026-12-28". */
  start: DateInput;
  /** How many days to show. */
  days?: number;
  /** Marks this day as today. Defaults to now in `timeZone`; pass `null` to mark none. */
  today?: DateInput | null;
  /** Locale for weekday and month names. Defaults to the runtime's locale. */
  locale?: Intl.LocalesArgument;
  /** The time zone `Date` inputs are read in. Defaults to the runtime's zone. */
  timeZone?: string;
  /** Days per row when the strip has room. Defaults to every day on one row, up to 14. */
  perRow?: number;
  /** Days per row on a narrow container. */
  compactPerRow?: number;
  /** The narrowest a day may get before the strip switches to `compactPerRow`, as a CSS length. */
  minDayWidth?: string;
  /** The content of a day. A day with no content is drawn as empty. */
  renderDay?: (day: DateStripDay) => ReactNode;
  /** Makes a day a link. */
  hrefFor?: (day: DateStripDay) => string | undefined;
  /** The component for linked days, such as a router's link. Defaults to `a`. */
  linkComponent?: ElementType;
  /** Replaces the accessible name of a linked day. By default it reads the full date, "today" and the content. */
  labelFor?: (day: DateStripDay, date: string) => string | undefined;
  /** Shown beside the weekday on today's cell. */
  todayLabel?: string;
  /**
   * A note under the strip in small muted text, such as the time zone the
   * days follow. It also describes the list of days.
   */
  caption?: ReactNode;
  /**
   * A second note on the caption line, set at its end, such as a count. It
   * wraps under `caption` on a narrow strip.
   */
  captionEnd?: ReactNode;
};

const isEmpty = (content: ReactNode) =>
  content == null || content === false || content === "" || content === true;

/**
 * A strip of days from a start date. Today carries the accent stroke and
 * `aria-current="date"`, days with content get a surface and empty days stay
 * quiet. Weekday and month names come from `Intl` in the given locale.
 */
export function DateStrip({
  start,
  days = 14,
  today,
  locale,
  timeZone,
  perRow,
  compactPerRow = 7,
  minDayWidth = "3.75rem",
  renderDay,
  hrefFor,
  linkComponent: Link = "a",
  labelFor,
  todayLabel = "Today",
  caption,
  captionEnd,
  className,
  style,
  "aria-label": ariaLabel,
  ...props
}: DateStripProps) {
  const list = getDateStripDays({ start, days, today, timeZone });
  const wide = Math.max(1, perRow ?? Math.min(list.length, 14));
  const narrow = Math.max(1, Math.min(compactPerRow, wide));
  const first = list[0];
  const last = list[list.length - 1];
  const range =
    first && last
      ? `${formatCalendarDate(first, locale, { day: "numeric", month: "short" })} – ${formatCalendarDate(last, locale, { day: "numeric", month: "short" })}`
      : undefined;
  const captionId = useId();
  const hasCaption = caption != null || captionEnd != null;
  return (
    <div
      data-slot="date-strip"
      className={cn("runic-date-strip min-w-0 font-runic text-runic-ink", className)}
      style={
        {
          "--runic-strip-wide": wide,
          "--runic-strip-narrow": narrow,
          "--runic-day-min": minDayWidth,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <ol
        aria-label={ariaLabel ?? range}
        aria-describedby={hasCaption ? captionId : undefined}
        className="runic-date-strip-days"
      >
        {list.map((day) => {
          const content = renderDay?.(day);
          const empty = isEmpty(content);
          const full = formatCalendarDate(day, locale, {
            weekday: "long",
            day: "numeric",
            month: "long",
          });
          const href = hrefFor?.(day);
          const label = labelFor?.(day, full);
          const Cell: ElementType = href ? Link : "div";
          const showMonth = day.index === 0 || day.day === 1;
          return (
            <li key={day.iso} className="runic-date-strip-cell">
              <Cell
                data-slot="date-strip-day"
                data-empty={empty ? "" : undefined}
                data-today={day.isToday ? "" : undefined}
                aria-current={day.isToday ? "date" : undefined}
                aria-label={href ? label : undefined}
                href={href}
                className={cn("runic-date-strip-day", href && "runic-control")}
              >
                {/* The short forms are visual; the full date is read instead. */}
                <span className="runic-date-strip-head" aria-hidden="true">
                  <span>{formatCalendarDate(day, locale, { weekday: "short" })}</span>
                  {day.isToday && <span className="runic-date-strip-today">{todayLabel}</span>}
                </span>
                <time dateTime={day.iso} className="runic-date-strip-number" aria-hidden="true">
                  {formatCalendarDate(day, locale, { day: "numeric" })}
                  {showMonth && (
                    <span className="runic-date-strip-month">
                      {formatCalendarDate(day, locale, { month: "short" })}
                    </span>
                  )}
                </time>
                <span className="sr-only">
                  {day.isToday ? `${full}, ${todayLabel}` : full}
                  {empty ? "" : ": "}
                </span>
                {!empty && <span className="runic-date-strip-content">{content}</span>}
              </Cell>
            </li>
          );
        })}
      </ol>
      {hasCaption && (
        <div id={captionId} data-slot="date-strip-caption" className="runic-date-strip-caption">
          {caption != null && <span data-slot="date-strip-caption-start">{caption}</span>}
          {captionEnd != null && (
            <span
              data-slot="date-strip-caption-end"
              className={caption == null ? "ms-auto" : undefined}
            >
              {captionEnd}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
