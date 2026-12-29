"use client";

import { Badge } from "@durnir/runic";
import { IconAlertTriangle, IconCircleCheck, IconCircleX } from "@tabler/icons-react";

// One place decides how each status looks, so every badge for it matches.
const statuses = {
  "On time": { variant: "success", Icon: IconCircleCheck },
  Delayed: { variant: "warning", Icon: IconAlertTriangle },
  Cancelled: { variant: "destructive", Icon: IconCircleX },
} as const;

const departures = [
  { time: "08:15", island: "Vaxholm", status: "On time" },
  { time: "09:40", island: "Sandhamn", status: "Delayed" },
  { time: "11:05", island: "Utö", status: "Cancelled" },
] as const;

export default function Example() {
  return (
    <ul aria-label="Departures" className="grid w-full max-w-xs text-sm">
      {departures.map(({ time, island, status }) => {
        const { variant, Icon } = statuses[status];
        return (
          <li
            key={time}
            className="flex items-center gap-3 border-b border-dashed border-runic-border py-2 last:border-0"
          >
            <span className="font-runic-mono text-xs tabular-nums">{time}</span>
            {island}
            <Badge variant={variant} className="ms-auto">
              <Icon aria-hidden="true" />
              {status}
            </Badge>
          </li>
        );
      })}
    </ul>
  );
}
