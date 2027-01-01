"use client";

import { Badge } from "@durnir/rushui";

const served = [
  ["Coffees", 124],
  ["Pastries", 38],
  ["Soups", 9],
] as const;

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2 text-sm">
      <span className="font-medium">Served so far today</span>
      <dl className="grid gap-(--rush-gap)">
        {served.map(([kind, count]) => (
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
