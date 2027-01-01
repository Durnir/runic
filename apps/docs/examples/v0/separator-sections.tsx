"use client";

import { Separator } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="grid gap-1">
        <h3 className="font-semibold">Weekdays</h3>
        <p className="tabular-nums">Open 07:00 to 18:00</p>
        <p className="tabular-nums text-rush-secondary">The kitchen closes at 15:00</p>
      </div>
      {/* The headings already mark the sections, so the line is only visual. */}
      <Separator aria-hidden="true" />
      <div className="grid gap-1">
        <h3 className="font-semibold">Weekends</h3>
        <p className="tabular-nums">Open 08:00 to 16:00</p>
        <p className="tabular-nums text-rush-secondary">Brunch is served until 13:00</p>
      </div>
    </div>
  );
}
