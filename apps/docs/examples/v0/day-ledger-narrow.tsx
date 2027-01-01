"use client";

import { DayGroup, DayLedger } from "@durnir/rushui";

const days: { date: string; rows: { time: string; title: string }[] }[] = [
  { date: "2027-01-04", rows: [{ time: "21:00", title: "Monday Hyjal pug" }] },
  {
    date: "2027-01-05",
    rows: [
      { time: "18:00", title: "Scholomance for Dawnbringer bits" },
      { time: "19:30", title: "Barrow Deeps: Tuesday clear" },
    ],
  },
  { date: "2027-01-06", rows: [] },
];

/** In a phone-width column each date becomes a heading line over its rows. */
export default function Example() {
  return (
    <DayLedger className="w-full max-w-[22rem]">
      {days.map(({ date, rows }) => (
        <DayGroup key={date} date={date} today="2027-01-04" locale="en-GB" level={4}>
          {rows.length ? (
            rows.map((row) => (
              <div key={row.title} className="flex items-baseline gap-3 text-sm">
                <span className="font-rush-mono text-xs text-rush-secondary tabular-nums">
                  {row.time}
                </span>
                <span className="min-w-0 wrap-break-word">{row.title}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-rush-secondary">Nothing planned</p>
          )}
        </DayGroup>
      ))}
    </DayLedger>
  );
}
