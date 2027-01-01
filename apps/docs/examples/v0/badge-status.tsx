"use client";

import { Badge } from "@durnir/rushui";
import { IconArrowRight, IconClock } from "@tabler/icons-react";

// One place decides how each status looks, so every badge for it matches.
const statuses = {
  Boarding: { variant: "success", lead: <IconArrowRight stroke={2.5} /> },
  Delayed: { variant: "warning", lead: <IconClock stroke={2.5} /> },
  Cancelled: { variant: "destructive" },
} as const;

const departures = [
  { time: "08:15", island: "Vaxholm", status: "Boarding" },
  { time: "09:40", island: "Sandhamn", status: "Delayed" },
  { time: "11:05", island: "Utö", status: "Cancelled" },
] as const;

export default function Example() {
  return (
    <ul aria-label="Departures" className="grid w-full max-w-xs gap-(--rush-gap) text-sm">
      {departures.map(({ time, island, status }) => (
        <li
          key={time}
          className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 rounded-rush bg-rush-card px-3 py-2"
        >
          <span className="font-rush-mono text-xs tabular-nums">{time}</span>
          {island}
          <Badge {...statuses[status]} className="ms-auto">
            {status}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
