import type { ComponentProps, ReactNode } from "react";
import {
  calendarISO,
  type DateInput,
  formatCalendarDate,
  sameCalendarDate,
  toCalendarDate,
} from "../../calendar.js";
import { cn } from "../../classes.js";

/** A dated list: each `DayGroup` sets its date in a tile beside its rows. */
export function DayLedger({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="day-ledger"
      className={cn("rush-day-ledger min-w-0 font-rush text-rush-ink", className)}
      {...props}
    />
  );
}

type DayGroupProps = Omit<ComponentProps<"section">, "children"> & {
  /** The day: a `Date`, read in `timeZone`, or an ISO date such as "2026-12-28". */
  date: DateInput;
  /** Marks the group as today when it falls on this day. Defaults to now; pass `null` to mark none. */
  today?: DateInput | null;
  /** Locale for the weekday and month. Defaults to the runtime's locale. */
  locale?: Intl.LocalesArgument;
  /** The time zone `Date` inputs are read in. Defaults to the runtime's zone. */
  timeZone?: string;
  /** Shown under the date on today's group. */
  todayLabel?: string;
  /** The heading level of the date. */
  level?: 2 | 3 | 4 | 5 | 6;
  /** The day’s rows. Each child becomes a tile with its own padding. */
  children?: ReactNode;
};

/**
 * A date tile (a large day number, the weekday and the month) beside a stack
 * of row tiles. On a narrow ledger the date becomes a heading line over them.
 */
export function DayGroup({
  className,
  date,
  today = new Date(),
  locale,
  timeZone,
  todayLabel = "Today",
  level = 3,
  children,
  ...props
}: DayGroupProps) {
  const day = toCalendarDate(date, timeZone);
  const isToday = today != null && sameCalendarDate(day, toCalendarDate(today, timeZone));
  const Heading = `h${level}` as const;
  return (
    <section
      data-slot="day-group"
      data-today={isToday ? "" : undefined}
      className={cn("rush-day-group", className)}
      {...props}
    >
      <Heading
        data-slot="day-group-date"
        aria-current={isToday ? "date" : undefined}
        className="rush-day-rail"
      >
        <time dateTime={calendarISO(day)} className="rush-day-rail-date">
          <span className="rush-day-rail-number">
            {formatCalendarDate(day, locale, { day: "numeric" })}
          </span>{" "}
          <span className="rush-day-rail-weekday">
            {formatCalendarDate(day, locale, { weekday: "long" })}
          </span>{" "}
          <span className="rush-day-rail-month">
            {formatCalendarDate(day, locale, { month: "long" })}
          </span>
        </time>
        {isToday && (
          <>
            <span className="sr-only">, </span>
            <span className="rush-day-rail-today">{todayLabel}</span>
          </>
        )}
      </Heading>
      <div data-slot="day-group-rows" className="rush-day-rows">
        {children}
      </div>
    </section>
  );
}
