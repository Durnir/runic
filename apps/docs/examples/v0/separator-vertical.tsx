"use client";

import { Button, Separator } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid justify-items-center gap-4 text-sm">
      <div className="flex items-center gap-3">
        <span className="font-rush-mono tabular-nums">06:30</span>
        <Separator orientation="vertical" aria-hidden="true" />
        <span>8 hours</span>
        <Separator orientation="vertical" aria-hidden="true" />
        <span>Bar</span>
      </div>
      <div className="flex items-center gap-1">
        <Button size="sm" variant="ghost">
          Swap shift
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
