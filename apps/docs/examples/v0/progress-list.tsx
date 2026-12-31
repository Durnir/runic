"use client";

import { Progress, ProgressLabel, ProgressValue } from "@durnir/rushui";

const maps = [
  { island: "Vaxholm", value: 100 },
  { island: "Sandhamn", value: 45 },
  { island: "Utö", value: 0 },
];

/** Words for the ends of the range, so a finished or queued map isn’t read as a percentage. */
const describe = (formatted: string | null, value: number | null) =>
  value === 100 ? "Saved" : value === 0 ? "Waiting" : formatted;

export default function Example() {
  return (
    <ul aria-label="Offline maps" className="grid w-full max-w-xs gap-5">
      {maps.map(({ island, value }) => (
        <li key={island}>
          <Progress value={value} getAriaValueText={(text, v) => describe(text, v) ?? text}>
            <ProgressLabel>{island}</ProgressLabel>
            <ProgressValue>{describe}</ProgressValue>
          </Progress>
        </li>
      ))}
    </ul>
  );
}
