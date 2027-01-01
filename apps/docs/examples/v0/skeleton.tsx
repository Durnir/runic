"use client";

import { Skeleton } from "@durnir/rushui";

export default function Example() {
  return (
    <div role="status" className="flex w-full max-w-xs items-center gap-3">
      <span className="sr-only">Loading profile…</span>
      <Skeleton aria-hidden="true" className="size-11 rounded-rush-button" />
      <div className="grid flex-1 gap-2" aria-hidden="true">
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  );
}
