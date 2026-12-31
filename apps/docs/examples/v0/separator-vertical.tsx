"use client";

import { Button, Separator } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid justify-items-center gap-4 text-sm">
      <div className="flex items-center gap-3">
        <span className="font-rush-mono tabular-nums">08:15</span>
        <Separator orientation="vertical" aria-hidden="true" />
        <span>1 h 5 min</span>
        <Separator orientation="vertical" aria-hidden="true" />
        <span>Pier 16</span>
      </div>
      <div className="flex items-center gap-1">
        <Button size="sm" variant="ghost">
          Save route
        </Button>
        <Button size="sm" variant="ghost">
          Share
        </Button>
        <Separator orientation="vertical" aria-hidden="true" className="mx-1 my-1.5" />
        <Button size="sm" variant="ghost">
          Print
        </Button>
      </div>
    </div>
  );
}
