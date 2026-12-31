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
      <dl className="grid">
        {spaces.map(([kind, count]) => (
          <div
            key={kind}
            className="flex items-center justify-between border-b border-dashed border-rush-border py-2 last:border-0"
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
