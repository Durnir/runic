"use client";

import { Badge } from "@durnir/rushui";
import { IconBell, IconClock } from "@tabler/icons-react";

// One place decides how each status looks, so every badge for it matches.
const statuses = {
  Ready: { variant: "success", lead: <IconBell stroke={2.5} /> },
  "Running late": { variant: "warning", lead: <IconClock stroke={2.5} /> },
  Cancelled: { variant: "destructive" },
} as const;

const orders = [
  { time: "09:12", table: "Table 4", status: "Ready" },
  { time: "09:14", table: "Table 2", status: "Running late" },
  { time: "09:15", table: "Takeaway", status: "Cancelled" },
] as const;

export default function Example() {
  return (
    <ul aria-label="Orders" className="grid w-full max-w-xs gap-(--rush-gap) text-sm">
      {orders.map(({ time, table, status }) => (
        <li
          key={time}
          className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 rounded-rush bg-rush-card px-3 py-2"
        >
          <span className="font-rush-mono text-xs tabular-nums">{time}</span>
          {table}
          <Badge {...statuses[status]} className="ms-auto">
            {status}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
