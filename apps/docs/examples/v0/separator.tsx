"use client";

import { Separator } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <div className="flex justify-between">
        <span>Opens</span>
        <strong className="tabular-nums">07:00</strong>
      </div>
      <Separator />
      <div className="flex justify-between">
        <span>Closes</span>
        <strong className="tabular-nums">17:00</strong>
      </div>
    </div>
  );
}
