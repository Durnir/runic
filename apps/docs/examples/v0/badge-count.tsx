"use client";

import { Badge } from "@durnir/rushui";

const spaces = [
  ["Seats", 124],
  ["Bicycles", 8],
  ["Prams", 3],
] as const;

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2 text-sm">
      <span className="font-medium">Free spaces on the 08:15 to Vaxholm</span>
      <dl className="grid gap-(--rush-gap)">
        {spaces.map(([kind, count]) => (
          <div
            key={kind}
            className="flex min-h-11 items-center justify-between rounded-rush bg-rush-card px-3 py-2"
          >
            <dt>{kind}</dt>
            <dd>
              <Badge variant="secondary" className="min-w-10 justify-end">
                {count}
              </Badge>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
