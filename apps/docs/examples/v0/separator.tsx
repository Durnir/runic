"use client";

import { Separator } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <div className="flex justify-between">
        <span>Departure</span>
        <strong>Bergen</strong>
      </div>
      <Separator />
      <div className="flex justify-between">
        <span>Arrival</span>
        <strong>Flåm</strong>
      </div>
    </div>
  );
}
