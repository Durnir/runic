"use client";

import { Skeleton } from "@durnir/runic";

// Vary the widths a little so the rows read as text, not as a grid of bars.
const widths = ["w-3/5", "w-2/5", "w-1/2"];

export default function Example() {
  return (
    <div role="status" className="w-full max-w-sm">
      <span className="sr-only">Loading departures…</span>
      <ul aria-hidden="true">
        {widths.map((width) => (
          <li
            key={width}
            className="flex items-center gap-3 border-b border-dashed border-runic-border py-3 last:border-0"
          >
            <Skeleton className="h-4 w-11" />
            <Skeleton className={`h-4 ${width}`} />
            <Skeleton className="ms-auto h-5 w-16" />
          </li>
        ))}
      </ul>
    </div>
  );
}
