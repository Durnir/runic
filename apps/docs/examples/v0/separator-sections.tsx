"use client";

import { Separator } from "@durnir/runic";

const label = "font-runic-mono text-[11px] tracking-wider text-runic-secondary uppercase";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="grid gap-1">
        <h3 className={label}>Outbound</h3>
        <p>Stockholm to Sandhamn</p>
        <p className="tabular-nums text-runic-secondary">Saturday, 09:40 to 12:10</p>
      </div>
      {/* The headings already mark the sections, so the line is only visual. */}
      <Separator aria-hidden="true" />
      <div className="grid gap-1">
        <h3 className={label}>Return</h3>
        <p>Sandhamn to Stockholm</p>
        <p className="tabular-nums text-runic-secondary">Sunday, 16:45 to 19:15</p>
      </div>
    </div>
  );
}
