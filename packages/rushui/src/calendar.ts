/** A day on the calendar, free of any clock time or time zone. */
export type CalendarDate = { year: number; month: number; day: number };

/** A date input: a `Date` (an instant) or an ISO calendar date such as "2026-12-28". */
export type DateInput = Date | string;

const isoDay = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * The calendar day an input falls on. A `Date` is an instant, so it is read in
 * `timeZone` (the runtime's own zone when omitted). An ISO date string such as
 * "2026-12-28" already names a day and is used as it is.
 */
export function toCalendarDate(input: DateInput, timeZone?: string): CalendarDate {
  if (typeof input === "string") {
    const match = isoDay.exec(input);
    if (match) return { year: +match[1], month: +match[2], day: +match[3] };
    return toCalendarDate(new Date(input), timeZone);
  }
  if (Number.isNaN(input.getTime())) throw new RangeError("Invalid date");
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(input);
  const part = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: part("year"), month: part("month"), day: part("day") };
}

/** Noon UTC on the day, so formatting in UTC can never cross into the next or previous day. */
export function calendarNoon({ year, month, day }: CalendarDate) {
  const date = new Date(Date.UTC(2000, month - 1, day, 12));
  date.setUTCFullYear(year);
  return date;
}

export function addCalendarDays(date: CalendarDate, days: number): CalendarDate {
  const next = calendarNoon(date);
  next.setUTCDate(next.getUTCDate() + days);
  return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1, day: next.getUTCDate() };
}

export function calendarISO({ year, month, day }: CalendarDate) {
  const pad = (value: number, size = 2) => String(value).padStart(size, "0");
  return `${pad(year, 4)}-${pad(month)}-${pad(day)}`;
}

/** 0 is Sunday, as in `Date.prototype.getDay`. */
export function calendarWeekday(date: CalendarDate) {
  return calendarNoon(date).getUTCDay();
}

/** Formats a calendar day with `Intl`, in any locale, without shifting it to another day. */
export function formatCalendarDate(
  date: CalendarDate,
  locale: Intl.LocalesArgument,
  options: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(
    calendarNoon(date),
  );
}

export function sameCalendarDate(a: CalendarDate, b: CalendarDate) {
  return a.year === b.year && a.month === b.month && a.day === b.day;
}
