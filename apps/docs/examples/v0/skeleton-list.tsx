"use client";

import { Skeleton } from "@durnir/rushui";

export default function Example() {
  return (
    <div role="status" className="w-full max-w-xs">
      <span className="sr-only">Loading today’s shifts…</span>
      <ul aria-hidden="true" className="grid gap-(--rush-gap)">
        {["first", "second", "third"].map((row) => (
          <li key={row} className="flex gap-(--rush-gap)">
            <Skeleton className="size-12 rounded-rush-button" />
            <Skeleton className="h-12 flex-1" />
          </li>
        ))}
      </ul>
    </div>
  );
}
