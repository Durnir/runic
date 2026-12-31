"use client";

import { DateStrip } from "@durnir/rushui";

// Sign-ups for each evening last week, out of 20 places.
const signups: Record<string, number> = {
  "2026-12-28": 18,
  "2026-12-29": 20,
  "2026-12-31": 12,
  "2027-01-02": 20,
  "2027-01-03": 16,
};

/** A past week: no day is today and nothing links, so the strip only reports. */
export default function Example() {
  return (
    <DateStrip
      className="w-full"
      start="2026-12-28"
      days={7}
      today={null}
      locale="en-GB"
      timeZone="Europe/Oslo"
      caption="Last week, out of 20 places each evening."
      renderDay={(day) =>
        day.iso in signups ? <span className="tabular-nums">{signups[day.iso]} of 20</span> : null
      }
    />
  );
}
