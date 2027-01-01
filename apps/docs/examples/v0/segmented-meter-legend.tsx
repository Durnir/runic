"use client";

import { SegmentedMeter } from "@durnir/rushui";

const total = 20;
const segments = [
  { value: 2, color: "light-dark(#845c2f, #c69b6d)", label: "tanks" },
  { value: 4, color: "light-dark(#a14170, #f48cba)", label: "healers" },
  { value: 6, color: "light-dark(#026e85, #3fc7eb)", label: "ranged" },
  { value: 3, color: "light-dark(#5a57b8, #8788ee)", label: "melee" },
];
const filled = segments.reduce((sum, segment) => sum + segment.value, 0);

/** A visible key names each colour; the meter's own label keeps to the total. */
export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-2 text-sm">
      <span>Thursday raid</span>
      <SegmentedMeter
        total={total}
        showCount
        label={`${filled} of ${total} places filled`}
        segments={segments}
      />
      <ul
        aria-label="Places by role"
        className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-rush-secondary"
      >
        {segments.map((segment) => (
          <li key={segment.label} className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="size-2.5 forced-color-adjust-none"
              style={{ background: segment.color }}
            />
            <span className="font-rush-mono font-medium text-rush-ink tabular-nums">
              {segment.value}
            </span>
            {segment.label}
          </li>
        ))}
        <li className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="size-2.5 bg-rush-ink/16 forced-colors:border" />
          <span className="font-rush-mono font-medium text-rush-ink tabular-nums">
            {total - filled}
          </span>
          open
        </li>
      </ul>
    </div>
  );
}
